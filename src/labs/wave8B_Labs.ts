import { GraphMarker, LabDefinition } from '../types/lab';

// ============================================================================
// PHYSICAL CONSTANTS & LOOKUP TABLES — WAVE 8B (LYCÉE TC & 1BAC)
// ============================================================================

export const AVOGADRO_23 = 6.02; // N_A = 6.02 × 10^23 mol^-1 (Programme Officiel TC Maroc)
export const R_GAS = 8.314; // J·mol^-1·K^-1

export interface MoleSpeciesInfo {
  id: number;
  nameFr: string;
  nameAr: string;
  formula: string;
  molarMass: number; // g/mol
  stateFr: string;
  stateAr: string;
  entityFr: string;
  entityAr: string;
  color: string;
  hex: number;
}

export const MOLE_SPECIES: MoleSpeciesInfo[] = [
  {
    id: 0,
    nameFr: 'Eau (H₂O)',
    nameAr: 'الماء (H₂O)',
    formula: 'H₂O',
    molarMass: 18.0,
    stateFr: 'Liquide',
    stateAr: 'سائل',
    entityFr: 'Molécules H₂O',
    entityAr: 'جزيئات H₂O',
    color: '#38bdf8',
    hex: 0x38bdf8,
  },
  {
    id: 1,
    nameFr: 'Fer (Fe)',
    nameAr: 'الحديد (Fe)',
    formula: 'Fe',
    molarMass: 56.0,
    stateFr: 'Solide métallique',
    stateAr: 'صلب فلزي',
    entityFr: 'Atomes Fe',
    entityAr: 'ذرات Fe',
    color: '#f59e0b',
    hex: 0xf59e0b,
  },
  {
    id: 2,
    nameFr: 'Sel de cuisine (NaCl)',
    nameAr: 'ملح الطعام (NaCl)',
    formula: 'NaCl',
    molarMass: 58.5,
    stateFr: 'Solide ionique',
    stateAr: 'صلب أيوني',
    entityFr: 'Motifs NaCl',
    entityAr: 'وحدات NaCl',
    color: '#34d399',
    hex: 0x34d399,
  },
  {
    id: 3,
    nameFr: 'Sucre — Saccharose (C₁₂H₂₂O₁₁)',
    nameAr: 'السكر — السكروز (C₁₂H₂₂O₁₁)',
    formula: 'C₁₂H₂₂O₁₁',
    molarMass: 342.0,
    stateFr: 'Solide moléculaire',
    stateAr: 'صلب جزيئي',
    entityFr: 'Molécules C₁₂H₂₂O₁₁',
    entityAr: 'جزيئات C₁₂H₂₂O₁₁',
    color: '#fb7185',
    hex: 0xfb7185,
  },
];

export interface ChemicalSampleInfo {
  id: number;
  nameFr: string;
  nameAr: string;
  shortFr: string;
  hasWater: boolean;
  hasGlucose: boolean;
  pH: number;
  isAqueous: boolean;
  waterPct: number;
  glucoseIdx: number;
  acidityIdx: number;
  originFr: string;
  originAr: string;
  acidNoteFr: string;
  acidNoteAr: string;
  hex: number;
}

export const CHEMICAL_SAMPLES: ChemicalSampleInfo[] = [
  {
    id: 0,
    nameFr: 'Jus d’orange',
    nameAr: 'عصير البرتقال',
    shortFr: 'Orange',
    hasWater: true,
    hasGlucose: true,
    pH: 3.5,
    isAqueous: true,
    waterPct: 88,
    glucoseIdx: 84,
    acidityIdx: 85,
    originFr: 'Naturel (espèces : eau, glucose, acide citrique — identiques aux espèces de synthèse)',
    originAr: 'طبيعي (أنواع كيميائية: ماء، غلوكوز، حمض الستريك — مطابقة لنظيراتها المصنعة)',
    acidNoteFr: 'Milieu acide (acide citrique, pH = 3,5)',
    acidNoteAr: 'وسط حمضي (حمض الستريك، pH = 3,5)',
    hex: 0xf97316,
  },
  {
    id: 1,
    nameFr: 'Pomme',
    nameAr: 'تفاحة',
    shortFr: 'Pomme',
    hasWater: true,
    hasGlucose: true,
    pH: 3.8,
    isAqueous: true,
    waterPct: 85,
    glucoseIdx: 76,
    acidityIdx: 72,
    originFr: 'Naturel (espèces : eau, glucose, acide malique — identiques aux espèces de synthèse)',
    originAr: 'طبيعي (أنواع كيميائية: ماء، غلوكوز، حمض الماليك — مطابقة لنظيراتها المصنعة)',
    acidNoteFr: 'Milieu acide (acide malique, pH = 3,8)',
    acidNoteAr: 'وسط حمضي (حمض الماليك، pH = 3,8)',
    hex: 0xef4444,
  },
  {
    id: 2,
    nameFr: 'Huile d’olive pure',
    nameAr: 'زيت الزيتون الخالص',
    shortFr: 'Huile',
    hasWater: false,
    hasGlucose: false,
    pH: 7.0,
    isAqueous: false,
    waterPct: 0,
    glucoseIdx: 0,
    acidityIdx: 8,
    originFr: 'Naturel (lipides/triglycérides anhydres, sans eau ni glucose)',
    originAr: 'طبيعي (دهنيات/ثلاثيات الغليسيريد خالية من الماء والغلوكوز)',
    acidNoteFr: 'Non aqueux (pas de variation du papier pH sec)',
    acidNoteAr: 'غير مائي (لا يغير لون ورق pH المائي)',
    hex: 0xca8a04,
  },
  {
    id: 3,
    nameFr: 'Eau sucrée (glucose)',
    nameAr: 'ماء محلى بالغلوكوز',
    shortFr: 'Eau sucrée',
    hasWater: true,
    hasGlucose: true,
    pH: 7.0,
    isAqueous: true,
    waterPct: 92,
    glucoseIdx: 95,
    acidityIdx: 5,
    originFr: 'Solution préparée (eau + glucose : même espèce chimique qu’en milieu naturel)',
    originAr: 'محلول محضّر (ماء + غلوكوز: نفس النوع الكيميائي الموجود في الطبيعة)',
    acidNoteFr: 'Milieu neutre (pH = 7,0)',
    acidNoteAr: 'وسط محايد (pH = 7,0)',
    hex: 0x7dd3fc,
  },
];

// ============================================================================
// WAVE 8B — 4 OFFICIAL MOROCCAN LYCÉE TC & 1BAC LABS
// ============================================================================

export const WAVE8_B_LABS: LabDefinition[] = [
  // ==========================================================================
  // 1. MOLE-AVOGADRO-COUNTER — TC S2 : La mole, unité de quantité de matière
  // ==========================================================================
  {
    id: 'mole-avogadro-counter',
    curriculumId: 'tc-chim-mole-quantite-matiere',
    batch: 4,
    cycle: 'Lycée',
    levels: ['TC'],
    streams: ['TCS', 'TCT'],
    semester: 'S2',
    domain: 'Chimie',
    priority: 'P1',
    mode: 'Hybride',
    status: 'verified',
    title: {
      fr: 'La mole & Compteur d’Avogadro (n = m / M)',
      ar: 'المول وعدّاد أفوكادرو (n = m / M)',
    },
    subtitle: {
      fr: 'Passer de la masse pesée m à la quantité de matière n et au nombre d’entités N = n · N_A',
      ar: 'الانتقال من الكتلة المقاسة m إلى كمية المادة n وعدد الدقائق N = n · N_A',
    },
    hypothesis: {
      fr: 'Pour une même masse pesée m, une espèce de masse molaire M plus faible contient une quantité de matière n = m / M et un nombre d’entités N = n · N_A beaucoup plus élevés.',
      ar: 'لنفس الكتلة المقاسة m، يحتوي النوع الكيميائي ذو الكتلة المولية M الأصغر على كمية مادة n = m / M وعدد دقائق N = n · N_A أكبر بكثير.',
    },
    equations: [
      'n = \\frac{m}{M} \\quad (\\text{mol})',
      'N = n \\cdot N_A \\quad \\text{avec } N_A = 6.02 \\times 10^{23}\\;\\text{mol}^{-1}',
      'm = n \\cdot M \\quad (M \\text{ en g}\\cdot\\text{mol}^{-1})',
    ],
    assumptions: {
      fr: 'Échantillons chimiquement purs pesés à la balance électronique de précision ; constante d’Avogadro officielle N_A = 6,02 × 10²³ mol⁻¹.',
      ar: 'عينات نقية كيميائياً مقاسة بميزان إلكتروني دقيق؛ ثابتة أفوكادرو الرسمية N_A = 6,02 × 10²³ mol⁻¹.',
    },
    params: [
      {
        key: 'species',
        label: { fr: 'Espèce chimique', ar: 'النوع الكيميائي' },
        symbol: 'Espèce',
        unit: '',
        min: 0,
        max: 3,
        step: 1,
        defaultValue: 0,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Eau H₂O (M = 18 g/mol)', ar: 'الماء H₂O (M = 18 g/mol)' } },
          { value: 1, label: { fr: 'Fer Fe (M = 56 g/mol)', ar: 'الحديد Fe (M = 56 g/mol)' } },
          { value: 2, label: { fr: 'Sel NaCl (M = 58,5 g/mol)', ar: 'الملح NaCl (M = 58,5 g/mol)' } },
          {
            value: 3,
            label: { fr: 'Sucre C₁₂H₂₂O₁₁ (M = 342 g/mol)', ar: 'السكر C₁₂H₂₂O₁₁ (M = 342 g/mol)' },
          },
        ],
      },
      {
        key: 'massG',
        label: { fr: 'Masse pesée sur la balance', ar: 'الكتلة المقاسة على الميزان' },
        symbol: 'm',
        unit: 'g',
        min: 1,
        max: 100,
        step: 0.5,
        defaultValue: 36,
      },
    ],
    scenarios: [
      {
        id: 'mac-two-moles-water',
        label: { fr: '2 moles d’eau (36 g)', ar: '2 مول من الماء (36 g)' },
        description: {
          fr: '36 g d’eau (M = 18 g/mol) correspondent exactement à n = 2,00 mol, soit 12,04 × 10²³ molécules H₂O.',
          ar: '36 g من الماء (M = 18 g/mol) توافق تماماً n = 2,00 mol أي 12,04 × 10²³ جزيئة ماء.',
        },
        params: { species: 0, massG: 36 },
      },
      {
        id: 'mac-one-mole-nacl',
        label: { fr: '1 mole de sel NaCl (58,5 g)', ar: '1 مول من الملح NaCl (58,5 g)' },
        description: {
          fr: 'En pesant exactement 58,5 g de chlorure de sodium, on obtient n = 1,00 mol (6,02 × 10²³ motifs NaCl).',
          ar: 'بوزن 58,5 g من كلورور الصوديوم بالضبط نحصل على n = 1,00 mol (6,02 × 10²³ وحدة NaCl).',
        },
        params: { species: 2, massG: 58.5 },
      },
      {
        id: 'mac-sugar-vs-water',
        label: { fr: 'Même masse (36 g) en sucre', ar: 'نفس الكتلة (36 g) من السكر' },
        description: {
          fr: 'Pour 36 g de saccharose (M = 342 g/mol), n chute à 0,105 mol : 19 fois moins de molécules que dans 36 g d’eau !',
          ar: 'في 36 g من السكروز (M = 342 g/mol) تنخفض n إلى 0,105 mol: أقل بـ 19 مرة من عدد جزيئات 36 g من الماء!',
        },
        params: { species: 3, massG: 36 },
      },
    ],
    compute: (params) => {
      const idx = Math.max(0, Math.min(3, Math.round(Number.isFinite(params.species) ? params.species : 0)));
      const sp = MOLE_SPECIES[idx];
      const massG = Math.max(1, Math.min(100, Number.isFinite(params.massG) ? params.massG : 36));

      const nMol = massG / sp.molarMass;
      const entities23 = nMol * AVOGADRO_23;

      const buildLine = (molarMass: number) => {
        const pts: { x: number; y: number }[] = [];
        for (let m = 0; m <= 100; m += 5) {
          pts.push({ x: m, y: Number((m / molarMass).toFixed(3)) });
        }
        return pts;
      };

      const markers: GraphMarker[] = [
        {
          x: massG,
          label: `m = ${massG.toFixed(1)} g → n = ${nMol.toFixed(2)} mol`,
          color: sp.color,
        },
      ];

      return {
        outputs: [
          {
            label: { fr: 'Quantité de matière', ar: 'كمية المادة' },
            symbol: 'n',
            value: nMol.toFixed(3),
            unit: 'mol',
            accent: 'sky',
          },
          {
            label: { fr: 'Nombre d’entités', ar: 'عدد الدقائق' },
            symbol: 'N',
            value: `${entities23.toFixed(2)} × 10²³`,
            unit: sp.entityFr,
            accent: 'emerald',
          },
          {
            label: { fr: 'Masse molaire', ar: 'الكتلة المولية' },
            symbol: 'M',
            value: sp.molarMass.toFixed(1),
            unit: 'g/mol',
            accent: 'amber',
          },
          {
            label: { fr: 'Pente de n(m)', ar: 'معامل التوجيه 1/M' },
            symbol: '1/M',
            value: (1 / sp.molarMass).toFixed(4),
            unit: 'mol/g',
            accent: 'rose',
          },
        ],
        graph: {
          title: {
            fr: 'Courbes n(m) = m / M : comparaison des pentes 1/M',
            ar: 'منحنيات n(m) = m / M : مقارنة الميول 1/M',
          },
          xLabel: 'm (g)',
          yLabel: 'n (mol)',
          xMin: 0,
          xMax: 100,
          yMin: 0,
          yMax: 5.8,
          series: [
            { label: 'H₂O (M=18)', color: '#38bdf8', data: buildLine(18.0) },
            { label: 'Fe (M=56)', color: '#f59e0b', data: buildLine(56.0) },
            { label: 'NaCl (M=58,5)', color: '#34d399', data: buildLine(58.5), dashed: true },
            { label: 'Sucre (M=342)', color: '#fb7185', data: buildLine(342.0) },
          ],
          markers,
        },
        statusNote: {
          fr: `${sp.nameFr} (${sp.stateFr}) : ${massG.toFixed(1)} g contiennent ${nMol.toFixed(3)} mol, soit ${entities23.toFixed(2)} × 10²³ ${sp.entityFr.toLowerCase()}.`,
          ar: `${sp.nameAr} (${sp.stateAr}): كتلة ${massG.toFixed(1)} g تحتوي على ${nMol.toFixed(3)} mol أي ${entities23.toFixed(2)} × 10²³ من ${sp.entityAr}.`,
        },
      };
    },
  },

  // ==========================================================================
  // 2. CHEMICAL-SPECIES-TESTS — TC S1 : Les espèces chimiques
  // ==========================================================================
  {
    id: 'chemical-species-tests',
    curriculumId: 'tc-chim-especes-chimiques',
    batch: 4,
    cycle: 'Lycée',
    levels: ['TC'],
    streams: ['TCS', 'TCT'],
    semester: 'S1',
    domain: 'Chimie',
    priority: 'P1',
    mode: '3D',
    status: 'verified',
    title: {
      fr: 'Tests d’identification des espèces chimiques',
      ar: 'روائز الكشف عن الأنواع الكيميائية',
    },
    subtitle: {
      fr: 'Détecter l’eau (CuSO₄ anhydre), le glucose (liqueur de Fehling à chaud) et l’acidité (papier pH)',
      ar: 'الكشف عن الماء (كبريتات النحاس اللامائي)، والغلوكوز (محلول فهلنغ بالتسخين)، والحمضية (ورق pH)',
    },
    hypothesis: {
      fr: 'Chaque espèce chimique présente dans un produit naturel ou préparé (eau, glucose, acides) est révélée par un réactif spécifique provoquant un changement de couleur ou un précipité caractéristique.',
      ar: 'يُكشف عن كل نوع كيميائي موجود في منتج طبيعي أو محضّر (ماء، غلوكوز، أحماض) بواسطة كاشف نوعي يُحدث تغيراً لونياً أو راسباً مميزاً.',
    },
    equations: [
      '\\text{CuSO}_4\\;(\\text{blanc}) + 5\\,\\text{H}_2\\text{O} \\longrightarrow \\text{CuSO}_4\\cdot 5\\text{H}_2\\text{O}\\;(\\text{bleu})',
      '\\text{Glucose} + \\text{Cu}^{2+}\\;(\\text{Fehling, } \\Delta) \\longrightarrow \\text{Cu}_2\\text{O}\\downarrow\\;(\\text{rouge brique})',
      '\\text{pH} < 7 : \\text{Acide} \\quad ; \\quad \\text{pH} = 7 : \\text{Neutre} \\quad ; \\quad \\text{pH} > 7 : \\text{Basique}',
    ],
    assumptions: {
      fr: 'Tests qualitatifs officiels du Tronc Commun réalisés à température ambiante (CuSO₄ anhydre, papier pH) et à chaud au bec Bunsen pour la liqueur de Fehling.',
      ar: 'روائز نوعية رسمية للجذع المشترك تُنجز في درجة الحرارة العادية (كبريتات النحاس اللامائي، ورق pH) وبالتسخين بموقد بنزن بالنسبة لمحلول فهلنغ.',
    },
    params: [
      {
        key: 'sample',
        label: { fr: 'Échantillon analysé', ar: 'العينة المدروسة' },
        symbol: 'Éch.',
        unit: '',
        min: 0,
        max: 3,
        step: 1,
        defaultValue: 0,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Jus d’orange', ar: 'عصير البرتقال' } },
          { value: 1, label: { fr: 'Pomme', ar: 'تفاحة' } },
          { value: 2, label: { fr: 'Huile d’olive pure', ar: 'زيت الزيتون الخالص' } },
          { value: 3, label: { fr: 'Eau sucrée (glucose)', ar: 'ماء محلى بالغلوكوز' } },
        ],
      },
      {
        key: 'testReagent',
        label: { fr: 'Réactif / Test chimique', ar: 'الكاشف / الرائز الكيميائي' },
        symbol: 'Test',
        unit: '',
        min: 0,
        max: 2,
        step: 1,
        defaultValue: 0,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'CuSO₄ anhydre — Eau', ar: 'كبريتات النحاس اللامائي — الماء' } },
          { value: 1, label: { fr: 'Liqueur de Fehling — Glucose', ar: 'محلول فهلنغ (تسخين) — الغلوكوز' } },
          { value: 2, label: { fr: 'Papier pH — Acidité', ar: 'ورق pH — الحمضية' } },
        ],
      },
    ],
    scenarios: [
      {
        id: 'cst-orange-water',
        label: { fr: 'Eau dans le jus d’orange', ar: 'الكشف عن الماء في عصير البرتقال' },
        description: {
          fr: 'Le sulfate de cuivre anhydre blanc vire instantanément au bleu au contact du jus d’orange.',
          ar: 'يتحول لون كبريتات النحاس اللامائي الأبيض فوراً إلى الأزرق عند ملامسة عصير البرتقال.',
        },
        params: { sample: 0, testReagent: 0 },
      },
      {
        id: 'cst-apple-glucose',
        label: { fr: 'Glucose dans la pomme (Fehling)', ar: 'الكشف عن الغلوكوز في التفاحة' },
        description: {
          fr: 'À chaud, la liqueur de Fehling bleue forme un précipité rouge brique prouvant la présence de glucose.',
          ar: 'بالتسخين يكوّن محلول فهلنغ الأزرق راسباً أحمر آجورياً يثبت وجود الغلوكوز.',
        },
        params: { sample: 1, testReagent: 1 },
      },
      {
        id: 'cst-olive-oil-anhydrous',
        label: { fr: 'Huile d’olive pure (anhydre)', ar: 'زيت الزيتون الخالص (خالٍ من الماء)' },
        description: {
          fr: 'Le CuSO₄ anhydre reste blanc : l’huile d’olive pure ne contient pas d’eau.',
          ar: 'يبقى مسحوق CuSO₄ اللامائي أبيض: زيت الزيتون الخالص لا يحتوي على الماء.',
        },
        params: { sample: 2, testReagent: 0 },
      },
      {
        id: 'cst-orange-ph',
        label: { fr: 'Acidité du jus d’orange (pH)', ar: 'حمضية عصير البرتقال (pH)' },
        description: {
          fr: 'Le papier pH vire à l’orange-rouge (pH = 3,5) : le jus d’orange est acide (acide citrique).',
          ar: 'يأخذ ورق pH لوناً برتقالياً محمراً (pH = 3,5): عصير البرتقال وسط حمضي.',
        },
        params: { sample: 0, testReagent: 2 },
      },
    ],
    compute: (params) => {
      const sIdx = Math.max(0, Math.min(3, Math.round(Number.isFinite(params.sample) ? params.sample : 0)));
      const rIdx = Math.max(0, Math.min(2, Math.round(Number.isFinite(params.testReagent) ? params.testReagent : 0)));
      const s = CHEMICAL_SAMPLES[sIdx];

      let resultFr = '';
      let resultAr = '';
      let obsFr = '';
      let obsAr = '';
      let accent: 'sky' | 'emerald' | 'amber' | 'rose' = 'sky';

      if (rIdx === 0) {
        if (s.hasWater) {
          resultFr = 'POSITIF — Présence d’eau (H₂O)';
          resultAr = 'إيجابي — وجود الماء (H₂O)';
          obsFr = 'Poudre blanche → Bleue';
          obsAr = 'مسحوق أبيض ← أزرق';
          accent = 'sky';
        } else {
          resultFr = 'NÉGATIF — Absence d’eau';
          resultAr = 'سلبي — غياب الماء';
          obsFr = 'Poudre reste blanche';
          obsAr = 'المسحوق يبقى أبيض';
          accent = 'amber';
        }
      } else if (rIdx === 1) {
        if (s.hasGlucose) {
          resultFr = 'POSITIF — Présence de glucose';
          resultAr = 'إيجابي — وجود الغلوكوز';
          obsFr = 'Précipité rouge brique (à chaud)';
          obsAr = 'راسب أحمر آجوري (بالتسخين)';
          accent = 'rose';
        } else {
          resultFr = 'NÉGATIF — Absence de glucose';
          resultAr = 'سلبي — غياب الغلوكوز';
          obsFr = 'Solution reste bleue';
          obsAr = 'المحلول يبقى أزرق';
          accent = 'amber';
        }
      } else {
        if (!s.isAqueous) {
          resultFr = 'NON AQUEUX — Pas d’ions H⁺ libres';
          resultAr = 'غير مائي — غياب أيونات H⁺ حرة';
          obsFr = 'Papier pH inchangé (≈ 7)';
          obsAr = 'ورق pH لا يتغير (≈ 7)';
          accent = 'amber';
        } else if (s.pH < 6.5) {
          resultFr = `ACIDE (pH = ${s.pH.toFixed(1)})`;
          resultAr = `حمضي (pH = ${s.pH.toFixed(1)})`;
          obsFr = s.pH <= 3.6 ? 'Papier orange-rouge' : 'Papier orange';
          obsAr = s.pH <= 3.6 ? 'ورق برتقالي محمر' : 'ورق برتقالي';
          accent = 'rose';
        } else {
          resultFr = `NEUTRE (pH = ${s.pH.toFixed(1)})`;
          resultAr = `محايد (pH = ${s.pH.toFixed(1)})`;
          obsFr = 'Papier vert-jaune (pH = 7)';
          obsAr = 'ورق أخضر مصفر (pH = 7)';
          accent = 'emerald';
        }
      }

      const waterSeries = CHEMICAL_SAMPLES.map((item, i) => ({ x: i + 1, y: item.waterPct }));
      const glucoseSeries = CHEMICAL_SAMPLES.map((item, i) => ({ x: i + 1, y: item.glucoseIdx }));
      const acidSeries = CHEMICAL_SAMPLES.map((item, i) => ({ x: i + 1, y: item.acidityIdx }));

      const markers: GraphMarker[] = [
        { x: sIdx + 1, label: `${sIdx + 1}: ${s.shortFr}`, color: '#facc15' },
      ];

      return {
        outputs: [
          {
            label: { fr: 'Verdict du test', ar: 'نتيجة الرائز' },
            symbol: 'Test',
            value: resultFr,
            unit: '',
            accent,
          },
          {
            label: { fr: 'Observation visuelle', ar: 'الملاحظة البصرية' },
            symbol: 'Obs.',
            value: obsFr,
            unit: '',
            accent: 'emerald',
          },
          {
            label: { fr: 'pH indicatif', ar: 'قيمة pH التقريبية' },
            symbol: 'pH',
            value: s.isAqueous ? s.pH.toFixed(1) : 'N/A',
            unit: s.isAqueous ? (s.pH < 7 ? 'Acide' : 'Neutre') : 'Anhydre',
            accent: s.pH < 6.5 ? 'rose' : 'sky',
          },
          {
            label: { fr: 'Origine (Naturel / Synthèse)', ar: 'الأصل (طبيعي / مصنّع)' },
            symbol: 'Orig.',
            value: sIdx === 3 ? 'Préparé (identique)' : 'Naturel',
            unit: '',
            accent: 'amber',
          },
        ],
        graph: {
          title: {
            fr: 'Profil chimique des 4 échantillons (1:Orange · 2:Pomme · 3:Huile · 4:Eau sucrée)',
            ar: 'البصمة الكيميائية للعينات الأربع (1:برتقال · 2:تفاحة · 3:زيت · 4:ماء محلى)',
          },
          xLabel: 'Échantillon (1–4)',
          yLabel: 'Indice (%)',
          xMin: 0.7,
          xMax: 4.3,
          yMin: 0,
          yMax: 105,
          series: [
            { label: 'Eau H₂O (%)', color: '#38bdf8', data: waterSeries },
            { label: 'Glucose (%)', color: '#f97316', data: glucoseSeries },
            { label: 'Acidité (%)', color: '#f43f5e', data: acidSeries, dashed: true },
          ],
          markers,
        },
        statusNote: {
          fr: `${s.nameFr} — ${resultFr} (${obsFr}). ${s.originFr}.`,
          ar: `${s.nameAr} — ${resultAr} (${obsAr}). ${s.originAr}.`,
        },
      };
    },
  },

  // ==========================================================================
  // 3. CIRCUIT-GLOBAL-BEHAVIOR — 1BAC S2 : Comportement global d'un circuit
  // ==========================================================================
  {
    id: 'circuit-global-behavior',
    curriculumId: '1bac-phys-comportement-global-circuit',
    batch: 1,
    cycle: 'Lycée',
    levels: ['1BAC'],
    streams: ['Sc. Ex', 'SM'],
    semester: 'S2',
    domain: 'Électricité',
    priority: 'P1',
    mode: 'Hybride',
    status: 'verified',
    title: {
      fr: 'Comportement global d’un circuit : Loi de Pouillet & Bilan de puissances',
      ar: 'التصرف العام لدارة كهربائية: قانون بويي وحصيلة القدرات',
    },
    subtitle: {
      fr: 'Générateur (E) + Récepteur actif (E’) + Résistance totale R_tot : I, P_g, P_u, P_J et rendement η',
      ar: 'مولد (E) + مستقبل نشيط (E’) + مقاومة كلية R_tot : الشدة I والقدرات P_g و P_u و P_J والمردود η',
    },
    hypothesis: {
      fr: 'Dans un circuit série fermé, la puissance électrique engendrée P_g = E·I se partage intégralement entre puissance utile P_u = E’·I et pertes thermiques par effet Joule P_J = R_tot·I², avec un rendement global η = E’/E.',
      ar: 'في دارة متوالية مغلقة تتوزع القدرة الكهربائية المولّدة P_g = E·I كلياً بين القدرة النافعة P_u = E’·I والقدرة المبددة بمفعول جول P_J = R_tot·I²، بمردود إجمالي η = E’/E.',
    },
    equations: [
      'I = \\max\\left(0,\\; \\frac{E - E\'}{R_{\\text{tot}}}\\right)',
      'P_g = E \\cdot I = P_u + P_J',
      'P_u = E\' \\cdot I \\quad ; \\quad P_J = R_{\\text{tot}} \\cdot I^2',
      '\\eta = \\frac{P_u}{P_g} \\times 100 = \\frac{E\'}{E} \\times 100\\;(\\%)',
    ],
    assumptions: {
      fr: 'Régime permanent continu (CC) ; R_tot = r + r’ + R regroupe toutes les résistances du circuit. Aucun courant ne circule si E ≤ E’ (seuil de fonctionnement du récepteur actif).',
      ar: 'نظام دائم للتيار المستمر؛ R_tot = r + r’ + R تمثل مجموع مقاومات الدارة. ينعدم التيار إذا كان E ≤ E’ (عتبة اشتغال المستقبل).',
    },
    params: [
      {
        key: 'emf',
        label: { fr: 'Force électromotrice du générateur', ar: 'القوة الكهرمحركة للمولد' },
        symbol: 'E',
        unit: 'V',
        min: 6,
        max: 24,
        step: 0.5,
        defaultValue: 12,
      },
      {
        key: 'backEmf',
        label: { fr: 'Force contre-électromotrice du moteur', ar: 'القوة الكهرمحركة المضادة للمحرك' },
        symbol: "E'",
        unit: 'V',
        min: 0,
        max: 12,
        step: 0.5,
        defaultValue: 6,
      },
      {
        key: 'rTotal',
        label: { fr: 'Résistance totale du circuit', ar: 'المقاومة الكلية للدارة' },
        symbol: 'R_tot',
        unit: 'Ω',
        min: 2,
        max: 20,
        step: 0.5,
        defaultValue: 6,
      },
    ],
    scenarios: [
      {
        id: 'cgb-balanced',
        label: { fr: 'Régime nominal (E = 12 V, E’ = 6 V)', ar: 'نظام اسمي (E = 12 V, E’ = 6 V)' },
        description: {
          fr: 'I = 1,00 A, P_g = 12 W partagée exactement moitié-moitié : P_u = 6 W et P_J = 6 W (η = 50 %).',
          ar: 'I = 1,00 A و P_g = 12 W موزعة بالتساوي: P_u = 6 W و P_J = 6 W (مردود η = 50 %).',
        },
        params: { emf: 12, backEmf: 6, rTotal: 6 },
      },
      {
        id: 'cgb-blocked-motor',
        label: { fr: 'Moteur bloqué (E’ = 0 V)', ar: 'محرك متوقف (E’ = 0 V)' },
        description: {
          fr: 'Si le rotor est bloqué (E’ = 0), le courant double (I = 2,0 A), le rendement tombe à 0 % et toute l’énergie part en chaleur (P_J = 24 W) !',
          ar: 'عند توقف المحرك (E’ = 0) تتضاعف الشدة (I = 2,0 A)، وينعدم المردود وتتحول كل القدرة إلى حرارة (P_J = 24 W)!',
        },
        params: { emf: 12, backEmf: 0, rTotal: 6 },
      },
      {
        id: 'cgb-high-efficiency',
        label: { fr: 'Haut rendement industriel (η = 75 %)', ar: 'مردود صناعي مرتفع (η = 75 %)' },
        description: {
          fr: 'Avec E = 16 V, E’ = 12 V et R_tot = 2,5 Ω : P_u = 19,2 W et rendement global η = 75 % !',
          ar: 'بضبط E = 16 V و E’ = 12 V و R_tot = 2,5 Ω نحصل على P_u = 19,2 W ومردود η = 75 %!',
        },
        params: { emf: 16, backEmf: 12, rTotal: 2.5 },
      },
    ],
    compute: (params) => {
      const emf = Math.max(6, Math.min(24, Number.isFinite(params.emf) ? params.emf : 12));
      const backEmf = Math.max(0, Math.min(12, Number.isFinite(params.backEmf) ? params.backEmf : 6));
      const rTotal = Math.max(2, Math.min(20, Number.isFinite(params.rTotal) ? params.rTotal : 6));

      const currentI = Math.max(0, (emf - backEmf) / rTotal);
      const pGen = emf * currentI;
      const pUseful = backEmf * currentI;
      const pJoule = rTotal * currentI * currentI;
      const efficiency = pGen > 1e-6 ? (pUseful / pGen) * 100 : 0;

      const pgPts: { x: number; y: number }[] = [];
      const puPts: { x: number; y: number }[] = [];
      const pjPts: { x: number; y: number }[] = [];
      let maxP = 10;

      for (let r = 2; r <= 20; r += 0.5) {
        const iVal = Math.max(0, (emf - backEmf) / r);
        const pg = emf * iVal;
        const pu = backEmf * iVal;
        const pj = r * iVal * iVal;
        if (pg > maxP) maxP = pg;
        pgPts.push({ x: r, y: Number(pg.toFixed(2)) });
        puPts.push({ x: r, y: Number(pu.toFixed(2)) });
        pjPts.push({ x: r, y: Number(pj.toFixed(2)) });
      }

      const markers: GraphMarker[] = [
        { x: rTotal, label: `R_tot = ${rTotal.toFixed(1)} Ω · I = ${currentI.toFixed(2)} A`, color: '#fbbf24' },
      ];

      return {
        outputs: [
          {
            label: { fr: 'Intensité (loi de Pouillet)', ar: 'شدة التيار (قانون بويي)' },
            symbol: 'I',
            value: currentI.toFixed(2),
            unit: 'A',
            accent: 'amber',
          },
          {
            label: { fr: 'Puissance engendrée', ar: 'القدرة المولّدة' },
            symbol: 'P_g',
            value: pGen.toFixed(2),
            unit: 'W',
            accent: 'sky',
          },
          {
            label: { fr: 'Puissance utile (moteur)', ar: 'القدرة النافعة' },
            symbol: 'P_u',
            value: pUseful.toFixed(2),
            unit: 'W',
            accent: 'emerald',
          },
          {
            label: { fr: 'Pertes Joule / Rendement', ar: 'مفعول جول / المردود' },
            symbol: 'P_J | η',
            value: `${pJoule.toFixed(2)} W | ${efficiency.toFixed(1)}`,
            unit: '%',
            accent: efficiency >= 60 ? 'emerald' : 'rose',
          },
        ],
        graph: {
          title: {
            fr: 'Bilan de puissances (P_g, P_u, P_J) en fonction de R_tot',
            ar: 'حصيلة القدرات (P_g, P_u, P_J) بدلالة المقاومة الكلية R_tot',
          },
          xLabel: 'R_tot (Ω)',
          yLabel: 'Puissance (W)',
          xMin: 2,
          xMax: 20,
          yMin: 0,
          yMax: Number((maxP * 1.12).toFixed(1)),
          series: [
            { label: 'P_g = E·I (W)', color: '#38bdf8', data: pgPts },
            { label: 'P_u = E’·I (W)', color: '#34d399', data: puPts },
            { label: 'P_J = R_tot·I² (W)', color: '#fb7185', data: pjPts, dashed: true },
          ],
          markers,
        },
        statusNote:
          currentI <= 1e-6
            ? {
                fr: `Circuit bloqué (E = ${emf.toFixed(1)} V ≤ E’ = ${backEmf.toFixed(1)} V) : I = 0 A, aucune puissance transférée.`,
                ar: `الدارة متوقفة (E = ${emf.toFixed(1)} V ≤ E’ = ${backEmf.toFixed(1)} V): الشدة منعدمة ولا توجد قدرة منقولة.`,
              }
            : {
                fr: `Conservation vérifiée : P_g (${pGen.toFixed(2)} W) = P_u (${pUseful.toFixed(2)} W) + P_J (${pJoule.toFixed(2)} W) · Rendement global η = ${efficiency.toFixed(1)} %.`,
                ar: `انحفاظ القدرة محقق: P_g (${pGen.toFixed(2)} W) = P_u (${pUseful.toFixed(2)} W) + P_J (${pJoule.toFixed(2)} W) · المردود الإجمالي η = ${efficiency.toFixed(1)} %.`,
              },
      };
    },
  },

  // ==========================================================================
  // 4. CHEMISTRY-GAS-PRESSURE-MEASURE — 1BAC S1 : Importance de la mesure en chimie
  // ==========================================================================
  {
    id: 'chemistry-gas-pressure-measure',
    curriculumId: '1bac-chim-importance-mesure',
    batch: 4,
    cycle: 'Lycée',
    levels: ['1BAC'],
    streams: ['Sc. Ex', 'SM'],
    semester: 'S1',
    domain: 'Chimie',
    priority: 'P1',
    mode: '3D',
    status: 'verified',
    title: {
      fr: 'Mesure de pression d’un gaz parfait (PV = nRT)',
      ar: 'قياس ضغط غاز كامل (PV = nRT)',
    },
    subtitle: {
      fr: 'Relier quantité de matière n, volume V, température absolue T et pression P sur une isotherme P(V)',
      ar: 'ربط كمية المادة n بالحجم V ودرجة الحرارة المطلقة T والضغط P على منحنى إيزوتيرم P(V)',
    },
    hypothesis: {
      fr: 'Pour une quantité de matière n donnée et à température absolue T = θ + 273,15 K constante, la pression P = nRT / V d’un gaz parfait est inversement proportionnelle au volume V (loi de Boyle-Mariotte).',
      ar: 'بالنسبة لكمية مادة n ثابتة وعند درجة حرارة مطلقة T = θ + 273,15 K ثابتة، يتناسب ضغط الغاز الكامل P = nRT / V عكسياً مع الحجم V (قانون بويل-ماريوط).',
    },
    equations: [
      'P \\cdot V = n \\cdot R \\cdot T \\quad (R = 8.314\\;\\text{J}\\cdot\\text{mol}^{-1}\\cdot\\text{K}^{-1})',
      'P = \\frac{n \\cdot R \\cdot T}{V} \\quad ; \\quad T(\\text{K}) = \\theta(^\\circ\\text{C}) + 273.15',
      'V_m = \\frac{V}{n} = \\frac{R \\cdot T}{P} \\quad (\\text{CNTP : } V_m \\approx 22.4\\;\\text{L}\\cdot\\text{mol}^{-1})',
    ],
    assumptions: {
      fr: 'Modèle du gaz parfait : molécules ponctuelles sans interactions à distance, chocs élastiques sur les parois ; 1 atm = 101,325 kPa ; 1 L = 10⁻³ m³.',
      ar: 'نموذج الغاز الكامل: جزيئات نقطية بدون تآثرات عن بعد وتصادمات مرنة مع الجدران؛ 1 atm = 101,325 kPa و 1 L = 10⁻³ m³.',
    },
    params: [
      {
        key: 'moles',
        label: { fr: 'Quantité de matière de gaz', ar: 'كمية مادة الغاز' },
        symbol: 'n',
        unit: 'mol',
        min: 0.05,
        max: 0.5,
        step: 0.01,
        defaultValue: 0.15,
      },
      {
        key: 'volL',
        label: { fr: 'Volume de l’enceinte (piston)', ar: 'حجم الأسطوانة (المكبس)' },
        symbol: 'V',
        unit: 'L',
        min: 1.0,
        max: 10.0,
        step: 0.2,
        defaultValue: 4.0,
      },
      {
        key: 'tempC',
        label: { fr: 'Température Celsius', ar: 'درجة الحرارة المئوية' },
        symbol: 'θ',
        unit: '°C',
        min: 0,
        max: 100,
        step: 1,
        defaultValue: 25,
      },
    ],
    scenarios: [
      {
        id: 'cgpm-ambient',
        label: { fr: 'Conditions ambiantes (25 °C)', ar: 'الشروط الاعتيادية (25 °C)' },
        description: {
          fr: '0,15 mol dans 4,0 L à 25 °C (298,15 K) : pression P = 92,95 kPa (0,92 atm), V_m = 26,7 L/mol.',
          ar: '0,15 mol في 4,0 L عند 25 °C (298,15 K): الضغط P = 92,95 kPa (0,92 atm) و V_m = 26,7 L/mol.',
        },
        params: { moles: 0.15, volL: 4.0, tempC: 25 },
      },
      {
        id: 'cgpm-cntp',
        label: { fr: 'CNTP : 0 °C & V_m = 22,4 L/mol', ar: 'الشروط النظامية CNTP (0 °C)' },
        description: {
          fr: 'Avec n = 0,25 mol dans V = 5,6 L à 0 °C (273,15 K), P = 101,4 kPa ≈ 1,00 atm et V_m = 22,4 L/mol !',
          ar: 'عند n = 0,25 mol و V = 5,6 L و 0 °C (273,15 K) نحصل على P = 101,4 kPa ≈ 1,00 atm و V_m = 22,4 L/mol!',
        },
        params: { moles: 0.25, volL: 5.6, tempC: 0 },
      },
      {
        id: 'cgpm-hot-compression',
        label: { fr: 'Compression à chaud (90 °C)', ar: 'انضغاط ساخن (90 °C)' },
        description: {
          fr: 'En comprimant 0,30 mol dans 2,0 L à 90 °C (363,15 K), la pression grimpe à 452,9 kPa (4,47 atm) !',
          ar: 'بضغط 0,30 mol في 2,0 L عند 90 °C (363,15 K) يقفز الضغط إلى 452,9 kPa (4,47 atm)!',
        },
        params: { moles: 0.3, volL: 2.0, tempC: 90 },
      },
    ],
    compute: (params) => {
      const moles = Math.max(0.05, Math.min(0.5, Number.isFinite(params.moles) ? params.moles : 0.15));
      const volL = Math.max(1.0, Math.min(10.0, Number.isFinite(params.volL) ? params.volL : 4.0));
      const tempC = Math.max(0, Math.min(100, Number.isFinite(params.tempC) ? params.tempC : 25));

      const tempK = tempC + 273.15;
      // P (Pa) = n*R*T / (volL * 1e-3), so P (kPa) = n*R*T / volL
      const pKpa = (moles * R_GAS * tempK) / volL;
      const pAtm = pKpa / 101.325;
      const molarVol = volL / moles;

      const isoPts: { x: number; y: number }[] = [];
      const ref0Pts: { x: number; y: number }[] = [];
      let yMax = 220;

      for (let v = 1.0; v <= 10.01; v += 0.25) {
        const pCur = (moles * R_GAS * tempK) / v;
        const pRef = (moles * R_GAS * 273.15) / v;
        if (v >= 1.5 && pCur > yMax) yMax = pCur;
        isoPts.push({ x: Number(v.toFixed(2)), y: Number(Math.min(1600, pCur).toFixed(1)) });
        ref0Pts.push({ x: Number(v.toFixed(2)), y: Number(Math.min(1600, pRef).toFixed(1)) });
      }
      yMax = Math.min(1650, Math.max(yMax * 1.15, pKpa * 1.25, 220));

      const markers: GraphMarker[] = [
        { x: volL, label: `V = ${volL.toFixed(1)} L → P = ${pKpa.toFixed(1)} kPa`, color: '#f59e0b' },
        { y: 101.3, label: '1 atm (101,3 kPa)', color: '#34d399' },
      ];

      return {
        outputs: [
          {
            label: { fr: 'Pression du gaz', ar: 'ضغط الغاز' },
            symbol: 'P',
            value: pKpa.toFixed(1),
            unit: 'kPa',
            accent: pKpa > 300 ? 'rose' : 'amber',
          },
          {
            label: { fr: 'Pression en atmosphères', ar: 'الضغط بوحدة atm' },
            symbol: 'P_atm',
            value: pAtm.toFixed(2),
            unit: 'atm',
            accent: 'sky',
          },
          {
            label: { fr: 'Température absolue', ar: 'درجة الحرارة المطلقة' },
            symbol: 'T',
            value: tempK.toFixed(2),
            unit: 'K',
            accent: tempC >= 60 ? 'rose' : 'emerald',
          },
          {
            label: { fr: 'Volume molaire V_m', ar: 'الحجم المولي V_m' },
            symbol: 'V_m',
            value: molarVol.toFixed(2),
            unit: 'L/mol',
            accent: 'emerald',
          },
        ],
        graph: {
          title: {
            fr: `Isotherme P(V) à T = ${tempK.toFixed(1)} K (n = ${moles.toFixed(2)} mol)`,
            ar: `منحنى إيزوتيرم P(V) عند T = ${tempK.toFixed(1)} K (n = ${moles.toFixed(2)} mol)`,
          },
          xLabel: 'V (L)',
          yLabel: 'P (kPa)',
          xMin: 1.0,
          xMax: 10.0,
          yMin: 0,
          yMax: Number(yMax.toFixed(0)),
          series: [
            { label: `Isotherme θ = ${tempC.toFixed(0)} °C`, color: '#f59e0b', data: isoPts },
            { label: 'Référence θ = 0 °C (273,15 K)', color: '#38bdf8', data: ref0Pts, dashed: true },
          ],
          markers,
        },
        statusNote: {
          fr: `PV / (nT) = ${((pKpa * volL) / (moles * tempK)).toFixed(3)} J·mol⁻¹·K⁻¹ (= R) · P = ${pKpa.toFixed(1)} kPa (${pAtm.toFixed(2)} atm), V_m = ${molarVol.toFixed(2)} L/mol.`,
          ar: `النسبة PV / (nT) = ${((pKpa * volL) / (moles * tempK)).toFixed(3)} J·mol⁻¹·K⁻¹ (= R) · الضغط ${pKpa.toFixed(1)} kPa (${pAtm.toFixed(2)} atm) والحجم المولي ${molarVol.toFixed(2)} L/mol.`,
        },
      };
    },
  },
];
