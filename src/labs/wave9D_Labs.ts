import { GraphSeries, LabDefinition } from '../types/lab';

// ============================================================================
// SHARED 1BAC CHEMISTRY COMPUTE HELPERS (exported for Pedagogy & 3D Scene)
// ============================================================================

export const MOLAR_VOLUME_STD = 24.0; // L/mol at 20-25 °C (1BAC standard)

/** 1. Suivi d'une transformation chimique — Tableau d'avancement : Zn(s) + 2 H+(aq) -> Zn2+(aq) + H2(g) */
export function computeReactionAdvancement(
  nZnVal: number,
  nHVal: number,
  advPctVal: number
) {
  const nZn0 = Math.min(0.10, Math.max(0.01, Number.isFinite(nZnVal) ? nZnVal : 0.05));
  const nH0 = Math.min(0.20, Math.max(0.02, Number.isFinite(nHVal) ? nHVal : 0.08));
  const advPct = Math.min(100, Math.max(0, Number.isFinite(advPctVal) ? advPctVal : 60));

  const xMaxZn = nZn0; // coeff 1
  const xMaxH = nH0 / 2; // coeff 2
  const xMax = Math.min(xMaxZn, xMaxH);

  const isStoich = Math.abs(xMaxZn - xMaxH) <= 1e-4;
  const limiting: 'stoich' | 'Zn' | 'H+' = isStoich
    ? 'stoich'
    : xMaxZn < xMaxH
      ? 'Zn'
      : 'H+';

  const x = (advPct / 100) * xMax;
  const nZnRem = Math.max(0, nZn0 - x);
  const nHRem = Math.max(0, nH0 - 2 * x);
  const nZn2 = x;
  const nH2 = x;

  const vH2L = nH2 * MOLAR_VOLUME_STD; // L
  const vH2mL = vH2L * 1000; // mL
  const vH2MaxL = xMax * MOLAR_VOLUME_STD;

  const limitingLabelFr =
    limiting === 'stoich'
      ? 'Mélange stœchiométrique'
      : limiting === 'Zn'
        ? 'Zinc Zn(s) limitant'
        : 'Ions H⁺(aq) limitants';
  const limitingLabelAr =
    limiting === 'stoich'
      ? 'خليط ستوكيومتري'
      : limiting === 'Zn'
        ? 'الزنك Zn(s) متفاعل محدّ'
        : 'أيونات H⁺(aq) متفاعل محدّ';

  return {
    nZn0,
    nH0,
    advPct,
    xMax,
    x,
    limiting,
    isStoich,
    limitingLabelFr,
    limitingLabelAr,
    nZnRem,
    nHRem,
    nZn2,
    nH2,
    vH2L,
    vH2mL,
    vH2MaxL,
  };
}

export interface AcidBasePairInfo {
  index: number;
  equation: string;
  donor: string;
  acceptor: string;
  conjBase: string;
  conjAcid: string;
  couple1: string;
  couple2: string;
  nameFr: string;
  nameAr: string;
  isAmpholyteWater: boolean;
  waterRoleFr: string;
  waterRoleAr: string;
}

export const ACID_BASE_BRONSTED_PAIRS: AcidBasePairInfo[] = [
  {
    index: 0,
    equation: 'HCl + H₂O → Cl⁻ + H₃O⁺',
    donor: 'HCl',
    acceptor: 'H₂O',
    conjBase: 'Cl⁻',
    conjAcid: 'H₃O⁺',
    couple1: 'HCl / Cl⁻',
    couple2: 'H₃O⁺ / H₂O',
    nameFr: 'Acide chlorhydrique dans l’eau (HCl + H₂O)',
    nameAr: 'حمض الكلوريدريك في الماء (HCl + H₂O)',
    isAmpholyteWater: true,
    waterRoleFr: 'Eau = Base (capte H⁺)',
    waterRoleAr: 'الماء = قاعدة (يكتسب H⁺)',
  },
  {
    index: 1,
    equation: 'NH₃ + H₂O ⇌ NH₄⁺ + HO⁻',
    donor: 'H₂O',
    acceptor: 'NH₃',
    conjBase: 'HO⁻',
    conjAcid: 'NH₄⁺',
    couple1: 'H₂O / HO⁻',
    couple2: 'NH₄⁺ / NH₃',
    nameFr: 'Ammoniac dans l’eau (NH₃ + H₂O)',
    nameAr: 'الأمونياك في الماء (NH₃ + H₂O)',
    isAmpholyteWater: true,
    waterRoleFr: 'Eau = Acide (cède H⁺)',
    waterRoleAr: 'الماء = حمض (يفقد H⁺)',
  },
  {
    index: 2,
    equation: 'CH₃COOH + HO⁻ → CH₃COO⁻ + H₂O',
    donor: 'CH₃COOH',
    acceptor: 'HO⁻',
    conjBase: 'CH₃COO⁻',
    conjAcid: 'H₂O',
    couple1: 'CH₃COOH / CH₃COO⁻',
    couple2: 'H₂O / HO⁻',
    nameFr: 'Acide éthanoïque + soude (CH₃COOH + HO⁻)',
    nameAr: 'حمض الإيثانويك + الصودا (CH₃COOH + HO⁻)',
    isAmpholyteWater: false,
    waterRoleFr: 'Eau = Produit neutre',
    waterRoleAr: 'الماء = ناتج محايد',
  },
  {
    index: 3,
    equation: 'H₃O⁺ + HO⁻ → 2 H₂O',
    donor: 'H₃O⁺',
    acceptor: 'HO⁻',
    conjBase: 'H₂O',
    conjAcid: 'H₂O',
    couple1: 'H₃O⁺ / H₂O',
    couple2: 'H₂O / HO⁻',
    nameFr: 'Neutralisation acide fort + base forte (H₃O⁺ + HO⁻)',
    nameAr: 'معادلة حمض قوي + قاعدة قوية (H₃O⁺ + HO⁻)',
    isAmpholyteWater: true,
    waterRoleFr: 'Couples de l’ampholyte H₂O',
    waterRoleAr: 'مزدوجتا الأمفوليت H₂O',
  },
];

/** 2. Les réactions acido-basiques (Brønsted, 1BAC) */
export function computeAcidBaseBronsted(
  pairVal: number,
  cAcidVal: number,
  cBaseVal: number
) {
  const idx = Math.round(Math.min(3, Math.max(0, Number.isFinite(pairVal) ? pairVal : 2)));
  const info = ACID_BASE_BRONSTED_PAIRS[idx] ?? ACID_BASE_BRONSTED_PAIRS[2];
  const cAcid = Math.min(0.50, Math.max(0.01, Number.isFinite(cAcidVal) ? cAcidVal : 0.10));
  const cBase = Math.min(0.50, Math.max(0.01, Number.isFinite(cBaseVal) ? cBaseVal : 0.10));

  let pH = 7.0;
  let transferRatePct = 100.0;

  if (idx === 0) {
    // HCl + H2O -> Cl- + H3O+ (strong acid dissociation)
    pH = Math.max(0.3, Math.min(6.8, -Math.log10(cAcid)));
    transferRatePct = 100.0;
  } else if (idx === 1) {
    // NH3 + H2O <=> NH4+ + HO- (pKa = 9.2 => Kb = 10^-4.8)
    const kb = Math.pow(10, -4.8);
    const oh = (-kb + Math.sqrt(kb * kb + 4 * kb * cBase)) / 2;
    pH = Math.min(13.2, Math.max(7.4, 14 + Math.log10(Math.max(1e-10, oh))));
    transferRatePct = Math.min(100, (oh / cBase) * 100);
  } else if (idx === 2) {
    // CH3COOH + HO- -> CH3COO- + H2O (equal volume mix: cA' = cAcid/2, cB' = cBase/2)
    const cAp = cAcid / 2;
    const cBp = cBase / 2;
    const pKa = 4.8;
    const kb = Math.pow(10, -(14 - pKa));
    if (cAp > cBp + 1e-5) {
      const remA = cAp - cBp;
      pH = pKa + Math.log10(Math.max(1e-6, cBp / remA));
      pH = Math.max(2.3, Math.min(7.8, pH));
    } else if (cBp > cAp + 1e-5) {
      const remB = cBp - cAp;
      pH = 14 + Math.log10(Math.max(1e-9, remB));
      pH = Math.min(13.7, Math.max(8.8, pH));
    } else {
      const oh = Math.sqrt(kb * Math.max(1e-6, cAp));
      pH = 14 + Math.log10(Math.max(1e-9, oh));
    }
    transferRatePct = 99.9;
  } else {
    // H3O+ + HO- -> 2 H2O (equal volume mix)
    const cAp = cAcid / 2;
    const cBp = cBase / 2;
    if (cAp > cBp + 1e-6) {
      pH = Math.max(0.4, -Math.log10(cAp - cBp));
    } else if (cBp > cAp + 1e-6) {
      pH = Math.min(13.6, 14 + Math.log10(cBp - cAp));
    } else {
      pH = 7.0;
    }
    transferRatePct = 100.0;
  }

  let bbtFr = 'Vert (neutre)';
  let bbtAr = 'أخضر (محايد)';
  let bbtHex = 0x22c55e;
  let bbtCss = '#22c55e';
  if (pH < 6.0) {
    bbtFr = 'Jaune (milieu acide)';
    bbtAr = 'أصفر (وسط حمضي)';
    bbtHex = 0xfacc15;
    bbtCss = '#facc15';
  } else if (pH > 7.6) {
    bbtFr = 'Bleu (milieu basique)';
    bbtAr = 'أزرق (وسط قاعدي)';
    bbtHex = 0x2563eb;
    bbtCss = '#38bdf8';
  }

  const h3oConc = Math.pow(10, -pH);

  return {
    pair: info,
    cAcid,
    cBase,
    pH,
    h3oConc,
    transferRatePct,
    bbtFr,
    bbtAr,
    bbtHex,
    bbtCss,
  };
}

export interface OrganicGeomInfo {
  index: number;
  geomFr: string;
  geomAr: string;
  bondTypeFr: string;
  bondTypeAr: string;
  angleDeg: number;
  hybridization: string;
}

export const ORGANIC_GEOM_MODES: OrganicGeomInfo[] = [
  {
    index: 0,
    geomFr: 'Tétraédrique (4 liaisons simples C−C / C−H)',
    geomAr: 'رباعي الأوجه (4 روابط بسيطة)',
    bondTypeFr: 'Simple (C−C)',
    bondTypeAr: 'بسيطة (C−C)',
    angleDeg: 109.5,
    hybridization: 'sp³',
  },
  {
    index: 1,
    geomFr: 'Trigonale plane (1 double liaison C=C)',
    geomAr: 'مثلثية مستوية (رابطة ثنائية C=C)',
    bondTypeFr: 'Double (C=C)',
    bondTypeAr: 'ثنائية (C=C)',
    angleDeg: 120.0,
    hybridization: 'sp²',
  },
  {
    index: 2,
    geomFr: 'Linéaire (1 triple liaison C≡C)',
    geomAr: 'خطية (رابطة ثلاثية C≡C)',
    bondTypeFr: 'Triple (C≡C)',
    bondTypeAr: 'ثلاثية (C≡C)',
    angleDeg: 180.0,
    hybridization: 'sp',
  },
  {
    index: 3,
    geomFr: 'Cycle aromatique plan (Benzène C₆H₆)',
    geomAr: 'حلقة عطرية مستوية (بنزين C₆H₆)',
    bondTypeFr: 'Aromatique (C₆H₆)',
    bondTypeAr: 'عطرية (C₆H₆)',
    angleDeg: 120.0,
    hybridization: 'sp² (cycle)',
  },
];

const SUB_DIGITS = ['₀', '₁', '₂', '₃', '₄', '₅', '₆', '₇', '₈', '₉'];
function toSubNum(n: number): string {
  if (n <= 1) return '';
  return String(n)
    .split('')
    .map((ch) => SUB_DIGITS[Number(ch)] ?? ch)
    .join('');
}

const ALKANE_NAMES_FR = ['', 'Méthane', 'Éthane', 'Propane', 'Butane', 'Pentane', 'Hexane'];
const ALKANE_NAMES_AR = ['', 'الميثان', 'الإيثان', 'البروبان', 'البوتان', 'البنتان', 'الهكسان'];
const ALKENE_NAMES_FR = ['', '', 'Éthène', 'Propène', 'But-1-ène', 'Pent-1-ène', 'Hex-1-ène'];
const ALKENE_NAMES_AR = ['', '', 'الإيثين', 'البروبين', 'بوت-1-ين', 'بنت-1-ين', 'هكس-1-ين'];
const ALKYNE_NAMES_FR = ['', '', 'Éthyne', 'Propyne', 'But-1-yne', 'Pent-1-yne', 'Hex-1-yne'];
const ALKYNE_NAMES_AR = ['', '', 'الإيثاين', 'البروباين', 'بوت-1-اين', 'بنت-1-اين', 'هكس-1-اين'];

/** 3. Expansion de la chimie organique — Tétravalence du carbone, géométrie & %C */
export function computeOrganicExpansion(
  geomVal: number,
  nCarbonVal: number,
  rotSpeedVal: number
) {
  const gIdx = Math.round(Math.min(3, Math.max(0, Number.isFinite(geomVal) ? geomVal : 0)));
  const info = ORGANIC_GEOM_MODES[gIdx] ?? ORGANIC_GEOM_MODES[0];
  const nRaw = Math.round(Math.min(6, Math.max(1, Number.isFinite(nCarbonVal) ? nCarbonVal : 2)));
  const rotSpeed = Math.min(100, Math.max(0, Number.isFinite(rotSpeedVal) ? rotSpeedVal : 40));

  let nC = nRaw;
  let nH = 2 * nC + 2;
  let nameFr = ALKANE_NAMES_FR[nC] ?? 'Alcane';
  let nameAr = ALKANE_NAMES_AR[nC] ?? 'ألكان';

  if (gIdx === 1) {
    nC = Math.max(2, nRaw);
    nH = 2 * nC;
    nameFr = ALKENE_NAMES_FR[nC] ?? 'Alcène';
    nameAr = ALKENE_NAMES_AR[nC] ?? 'ألكين';
  } else if (gIdx === 2) {
    nC = Math.max(2, nRaw);
    nH = 2 * nC - 2;
    nameFr = ALKYNE_NAMES_FR[nC] ?? 'Alcyne';
    nameAr = ALKYNE_NAMES_AR[nC] ?? 'ألكاين';
  } else if (gIdx === 3) {
    nC = 6;
    nH = 6;
    nameFr = 'Benzène';
    nameAr = 'البنزين';
  }

  const molarMass = 12 * nC + 1 * nH; // g/mol
  const pctCarbon = ((12 * nC) / molarMass) * 100;
  const pctHydrogen = 100 - pctCarbon;
  const formula = `C${toSubNum(nC)}H${toSubNum(nH)}`;

  return {
    geom: info,
    nC,
    nH,
    rotSpeed,
    nameFr,
    nameAr,
    formula,
    molarMass,
    pctCarbon,
    pctHydrogen,
    carbonValence: 4,
  };
}

export interface SkeletonIsomerData {
  nC: number;
  isomer: number;
  iupacFr: string;
  iupacAr: string;
  formula: string;
  nH: number;
  boilingC: number;
  octane: number;
  familyFr: string;
  familyAr: string;
  isomerismFr: string;
  isomerismAr: string;
}

const SKELETON_TABLE: Record<string, SkeletonIsomerData> = {
  '4-0': {
    nC: 4,
    isomer: 0,
    iupacFr: 'Butane',
    iupacAr: 'البوتان',
    formula: 'C₄H₁₀',
    nH: 10,
    boilingC: -0.5,
    octane: 94,
    familyFr: 'Alcane linéaire',
    familyAr: 'ألكان خطي',
    isomerismFr: 'Isomère de chaîne (linéaire)',
    isomerismAr: 'متماكب السلسلة (خطي)',
  },
  '4-1': {
    nC: 4,
    isomer: 1,
    iupacFr: '2-méthylpropane',
    iupacAr: '2-ميثيل بروبان',
    formula: 'C₄H₁₀',
    nH: 10,
    boilingC: -11.7,
    octane: 102,
    familyFr: 'Alcane ramifié',
    familyAr: 'ألكان متفرع',
    isomerismFr: 'Isomère de chaîne (ramifié)',
    isomerismAr: 'متماكب السلسلة (متفرع)',
  },
  '4-2': {
    nC: 4,
    isomer: 2,
    iupacFr: 'Cyclobutane',
    iupacAr: 'سيكلوبوتان',
    formula: 'C₄H₈',
    nH: 8,
    boilingC: 12.5,
    octane: 96,
    familyFr: 'Cycloalcane',
    familyAr: 'ألكان حلقي',
    isomerismFr: 'Squelette cyclique fermé',
    isomerismAr: 'هيكل حلقي مغلق',
  },
  '4-3': {
    nC: 4,
    isomer: 3,
    iupacFr: '(Z)-but-2-ène',
    iupacAr: '(Z)-بوت-2-ين',
    formula: 'C₄H₈',
    nH: 8,
    boilingC: 3.7,
    octane: 100,
    familyFr: 'Alcène — Stéréoisomère Z',
    familyAr: 'ألكين — متماكب فراغي Z',
    isomerismFr: 'Stéréoisomérie Z (groupes même côté)',
    isomerismAr: 'التماكب الفراغي Z (في نفس الجهة)',
  },
  '4-4': {
    nC: 4,
    isomer: 4,
    iupacFr: '(E)-but-2-ène',
    iupacAr: '(E)-بوت-2-ين',
    formula: 'C₄H₈',
    nH: 8,
    boilingC: 0.9,
    octane: 100,
    familyFr: 'Alcène — Stéréoisomère E',
    familyAr: 'ألكين — متماكب فراغي E',
    isomerismFr: 'Stéréoisomérie E (groupes opposés)',
    isomerismAr: 'التماكب الفراغي E (في جهتين متقابلتين)',
  },
  '5-0': {
    nC: 5,
    isomer: 0,
    iupacFr: 'Pentane',
    iupacAr: 'البنتان',
    formula: 'C₅H₁₂',
    nH: 12,
    boilingC: 36.1,
    octane: 62,
    familyFr: 'Alcane linéaire',
    familyAr: 'ألكان خطي',
    isomerismFr: 'Isomère de chaîne (linéaire)',
    isomerismAr: 'متماكب السلسلة (خطي)',
  },
  '5-1': {
    nC: 5,
    isomer: 1,
    iupacFr: '2-méthylbutane',
    iupacAr: '2-ميثيل بوتان',
    formula: 'C₅H₁₂',
    nH: 12,
    boilingC: 27.8,
    octane: 93,
    familyFr: 'Alcane ramifié',
    familyAr: 'ألكان متفرع',
    isomerismFr: 'Isomère de chaîne (ramifié)',
    isomerismAr: 'متماكب السلسلة (متفرع)',
  },
  '5-2': {
    nC: 5,
    isomer: 2,
    iupacFr: 'Cyclopentane',
    iupacAr: 'سيكلوبنتان',
    formula: 'C₅H₁₀',
    nH: 10,
    boilingC: 49.3,
    octane: 101,
    familyFr: 'Cycloalcane',
    familyAr: 'ألكان حلقي',
    isomerismFr: 'Squelette cyclique fermé',
    isomerismAr: 'هيكل حلقي مغلق',
  },
  '5-3': {
    nC: 5,
    isomer: 3,
    iupacFr: '(Z)-pent-2-ène',
    iupacAr: '(Z)-بنت-2-ين',
    formula: 'C₅H₁₀',
    nH: 10,
    boilingC: 36.9,
    octane: 98,
    familyFr: 'Alcène — Stéréoisomère Z',
    familyAr: 'ألكين — متماكب فراغي Z',
    isomerismFr: 'Stéréoisomérie Z (cis)',
    isomerismAr: 'التماكب الفراغي Z (في نفس الجهة)',
  },
  '5-4': {
    nC: 5,
    isomer: 4,
    iupacFr: '(E)-pent-2-ène',
    iupacAr: '(E)-بنت-2-ين',
    formula: 'C₅H₁₀',
    nH: 10,
    boilingC: 36.3,
    octane: 98,
    familyFr: 'Alcène — Stéréoisomère E',
    familyAr: 'ألكين — متماكب فراغي E',
    isomerismFr: 'Stéréoisomérie E (trans)',
    isomerismAr: 'التماكب الفراغي E (في جهتين متقابلتين)',
  },
  '6-0': {
    nC: 6,
    isomer: 0,
    iupacFr: 'Hexane',
    iupacAr: 'الهكسان',
    formula: 'C₆H₁₄',
    nH: 14,
    boilingC: 68.7,
    octane: 25,
    familyFr: 'Alcane linéaire',
    familyAr: 'ألكان خطي',
    isomerismFr: 'Isomère de chaîne (linéaire)',
    isomerismAr: 'متماكب السلسلة (خطي)',
  },
  '6-1': {
    nC: 6,
    isomer: 1,
    iupacFr: '2,2-diméthylbutane',
    iupacAr: '2,2-ثنائي ميثيل بوتان',
    formula: 'C₆H₁₄',
    nH: 14,
    boilingC: 49.7,
    octane: 94,
    familyFr: 'Alcane ramifié',
    familyAr: 'ألكان متفرع',
    isomerismFr: 'Isomère de chaîne (ramifié)',
    isomerismAr: 'متماكب السلسلة (متفرع)',
  },
  '6-2': {
    nC: 6,
    isomer: 2,
    iupacFr: 'Cyclohexane',
    iupacAr: 'سيكلوهكسان',
    formula: 'C₆H₁₂',
    nH: 12,
    boilingC: 80.7,
    octane: 83,
    familyFr: 'Cycloalcane',
    familyAr: 'ألكان حلقي',
    isomerismFr: 'Squelette cyclique fermé',
    isomerismAr: 'هيكل حلقي مغلق',
  },
  '6-3': {
    nC: 6,
    isomer: 3,
    iupacFr: '(Z)-hex-2-ène',
    iupacAr: '(Z)-هكس-2-ين',
    formula: 'C₆H₁₂',
    nH: 12,
    boilingC: 68.8,
    octane: 96,
    familyFr: 'Alcène — Stéréoisomère Z',
    familyAr: 'ألكين — متماكب فراغي Z',
    isomerismFr: 'Stéréoisomérie Z (cis)',
    isomerismAr: 'التماكب الفراغي Z (في نفس الجهة)',
  },
  '6-4': {
    nC: 6,
    isomer: 4,
    iupacFr: '(E)-hex-2-ène',
    iupacAr: '(E)-هكس-2-ين',
    formula: 'C₆H₁₂',
    nH: 12,
    boilingC: 67.9,
    octane: 96,
    familyFr: 'Alcène — Stéréoisomère E',
    familyAr: 'ألكين — متماكب فراغي E',
    isomerismFr: 'Stéréoisomérie E (trans)',
    isomerismAr: 'التماكب الفراغي E (في جهتين متقابلتين)',
  },
};

/** 4. Les molécules organiques et les squelettes carbonés (1BAC) */
export function computeCarbonSkeletons(
  nCVal: number,
  isomerVal: number,
  tempVal: number
) {
  const nC = Math.round(Math.min(6, Math.max(4, Number.isFinite(nCVal) ? nCVal : 4)));
  const isomer = Math.round(Math.min(4, Math.max(0, Number.isFinite(isomerVal) ? isomerVal : 0)));
  const temp = Math.min(90, Math.max(-20, Number.isFinite(tempVal) ? tempVal : 20));

  const data = SKELETON_TABLE[`${nC}-${isomer}`] ?? SKELETON_TABLE['4-0'];
  const molarMass = 12 * data.nC + data.nH;
  const isGas = temp >= data.boilingC;
  const stateFr = isGas ? 'Gaz (ébullition atteinte)' : 'Liquide';
  const stateAr = isGas ? 'غاز (بلغ الغليان)' : 'سائل';
  const deltaT = temp - data.boilingC;

  return {
    ...data,
    temp,
    molarMass,
    isGas,
    stateFr,
    stateAr,
    deltaT,
  };
}

export interface ModificationProcessInfo {
  index: number;
  nameFr: string;
  nameAr: string;
  shortFr: string;
  shortAr: string;
  actionFr: string;
  actionAr: string;
  equation: string;
  catalystFr: string;
  catalystAr: string;
  optTempC: number;
}

export const MODIFICATION_PROCESSES: ModificationProcessInfo[] = [
  {
    index: 0,
    nameFr: 'Craquage catalytique (raccourcissement)',
    nameAr: 'التكسير الحفزي (تقصير السلسلة)',
    shortFr: 'Craquage',
    shortAr: 'التكسير',
    actionFr: 'Coupure d’une longue chaîne en alcane + alcène plus courts',
    actionAr: 'تكسير سلسلة طويلة إلى ألكان وألكين أقصر',
    equation: 'C₁₀H₂₂ → C₆H₁₄ + C₄H₈',
    catalystFr: 'Zéolithe (aluminosilicate)',
    catalystAr: 'الزيوليت (حفاز)',
    optTempC: 530,
  },
  {
    index: 1,
    nameFr: 'Reformage catalytique (isomérisation / cyclisation)',
    nameAr: 'إعادة التشكل الحفزي (التفرع والتحلق)',
    shortFr: 'Reformage',
    shortAr: 'إعادة التشكل',
    actionFr: 'Modification de forme sans changer n(C) → hausse indice d’octane',
    actionAr: 'تغيير شكل الهيكل دون تغيير عدد ذرات الكربون لرفع مؤشر الأوكتان',
    equation: 'C₆H₁₄ → C₆H₆ + 4 H₂',
    catalystFr: 'Platine sur alumine (Pt/Al₂O₃)',
    catalystAr: 'البلاتين على الألومين (Pt/Al₂O₃)',
    optTempC: 495,
  },
  {
    index: 2,
    nameFr: 'Polymérisation (polyaddition — allongement)',
    nameAr: 'البلمرة بالإضافة (تطويل السلسلة)',
    shortFr: 'Polymérisation',
    shortAr: 'البلمرة',
    actionFr: 'Enchaînement de n monomères éthylène en polyéthylène (PE)',
    actionAr: 'ترابط n مونومير إيثيلين لتكوين متعدد الإيثيلين (PE)',
    equation: 'n CH₂=CH₂ → −(CH₂−CH₂)ₙ−',
    catalystFr: 'Ziegler-Natta (TiCl₄ / AlR₃)',
    catalystAr: 'حفاز زيغلر-ناتا (TiCl₄)',
    optTempC: 200,
  },
];

function computeProcessYieldAtTemp(procIdx: number, tempC: number, catLevel: number): number {
  if (procIdx === 0) {
    const tScore = Math.exp(-Math.pow((tempC - 530) / 145, 2));
    const catBonus = 0.55 + 0.045 * catLevel;
    return Math.min(97, Math.max(4, 96 * tScore * catBonus));
  }
  if (procIdx === 1) {
    const tScore = Math.exp(-Math.pow((tempC - 495) / 135, 2));
    const catBonus = 0.52 + 0.048 * catLevel;
    return Math.min(96, Math.max(5, 95 * tScore * catBonus));
  }
  const tScore = Math.exp(-Math.pow((tempC - 200) / 120, 2));
  const catBonus = 0.62 + 0.038 * catLevel;
  return Math.min(98, Math.max(4, 98 * tScore * catBonus));
}

/** 5. Modification du squelette carboné — Craquage, Reformage, Polymérisation (1BAC) */
export function computeSkeletonModification(
  processVal: number,
  tempVal: number,
  catLevelVal: number
) {
  const procIdx = Math.round(Math.min(2, Math.max(0, Number.isFinite(processVal) ? processVal : 0)));
  const proc = MODIFICATION_PROCESSES[procIdx] ?? MODIFICATION_PROCESSES[0];
  const temp = Math.min(650, Math.max(100, Number.isFinite(tempVal) ? tempVal : 500));
  const catLevel = Math.round(Math.min(10, Math.max(1, Number.isFinite(catLevelVal) ? catLevelVal : 6)));

  const yieldPct = computeProcessYieldAtTemp(procIdx, temp, catLevel);

  // Process-specific primary metric
  const degreeN = catLevel * 100; // polymerization index n = 100..1000
  const monomerMass = 28.0; // M(C2H4) = 28 g/mol
  const polymerMassKg = (degreeN * monomerMass) / 1000; // kg/mol
  const octaneIndex = Math.round(25 + 0.78 * yieldPct); // n-hexane (25) -> reformate (~100)
  const alkeneFractionPct = Math.round(yieldPct * 0.42); // light alkene C4H8 / C2H4 mass %

  return {
    proc,
    temp,
    catLevel,
    yieldPct,
    degreeN,
    monomerMass,
    polymerMassKg,
    octaneIndex,
    alkeneFractionPct,
    yieldAtTemp: (pIdx: number, tC: number) => computeProcessYieldAtTemp(pIdx, tC, catLevel),
  };
}

// ============================================================================
// WAVE 9D LAB DEFINITIONS — 5 FINAL 1BAC CHEMISTRY CHAPTERS
// ============================================================================

export const WAVE9_D_LABS: LabDefinition[] = [
  // --------------------------------------------------------------------------
  // 1. SUIVI D'UNE TRANSFORMATION CHIMIQUE — TABLEAU D'AVANCEMENT (1BAC S1)
  // --------------------------------------------------------------------------
  {
    id: 'reaction-advancement-1bac',
    curriculumId: '1bac-chim-suivi-transformation-chimique',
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
      fr: "Suivi de l'évolution d'une transformation chimique – Bilan de matière",
      ar: 'تتبع تحول كيميائي – حصيلة المادة',
    },
    subtitle: {
      fr: 'Tableau d’avancement (Zn + 2 H⁺ → Zn²⁺ + H₂), réactif limitant, x_max et volume de dihydrogène',
      ar: 'جدول التقدم (Zn + 2 H⁺ → Zn²⁺ + H₂)، المتفاعل المحدّ، التقدم الأقصى x_max وحجم ثنائي الهيدروجين',
    },
    hypothesis: {
      fr: 'Comment le tableau d’avancement et la mesure du volume de dihydrogène dégagé permettent-ils d’identifier le réactif limitant et l’avancement maximal x_max ?',
      ar: 'كيف يمكّن جدول التقدم وقياس حجم غاز ثنائي الهيدروجين المتصاعد من تحديد المتفاعل المحدّ والتقدم الأقصى x_max؟',
    },
    equations: [
      'Zn + 2 H⁺ -> Zn²⁺ + H₂',
      'x_max = min(n₀(Zn) ; n₀(H⁺) / 2)',
      'n(Zn) = n₀(Zn) − x ; n(H⁺) = n₀(H⁺) − 2·x',
      'V(H₂) = x · V_m  (V_m = 24 L/mol)',
    ],
    assumptions: {
      fr: 'Transformation totale et rapide à 20 °C sous 1 atm ; dihydrogène assimilé à un gaz parfait de volume molaire V_m = 24,0 L/mol.',
      ar: 'تحول كيميائي كلي وسريع عند 20 °C وتحت ضغط 1 atm؛ غاز ثنائي الهيدروجين مثالي بحجم مولي V_m = 24,0 L/mol.',
    },
    params: [
      {
        key: 'nZn',
        label: { fr: 'Quantité initiale de zinc n₀(Zn)', ar: 'كمية المادة البدئية للزنك n₀(Zn)' },
        symbol: 'n₀(Zn)',
        unit: 'mol',
        min: 0.01,
        max: 0.10,
        step: 0.01,
        defaultValue: 0.05,
      },
      {
        key: 'nH',
        label: { fr: 'Quantité initiale d’ions H⁺ n₀(H⁺)', ar: 'كمية المادة البدئية لأيونات H⁺' },
        symbol: 'n₀(H⁺)',
        unit: 'mol',
        min: 0.02,
        max: 0.20,
        step: 0.01,
        defaultValue: 0.08,
      },
      {
        key: 'advPct',
        label: { fr: 'Avancement relatif x / x_max', ar: 'نسبة التقدم x / x_max' },
        symbol: 'x/x_max',
        unit: '%',
        min: 0,
        max: 100,
        step: 5,
        defaultValue: 60,
      },
    ],
    scenarios: [
      {
        id: 'acid-limiting',
        label: { fr: 'Acide H⁺ limitant (Zn en excès)', ar: 'الحمض H⁺ محدّ (الزنك وفير)' },
        description: {
          fr: 'n₀(Zn) = 0,06 mol et n₀(H⁺) = 0,08 mol : x_max = 0,04 mol, il reste 0,02 mol de Zn.',
          ar: 'n₀(Zn) = 0,06 mol و n₀(H⁺) = 0,08 mol: التقدم الأقصى 0,04 mol ويبقى 0,02 mol من الزنك.',
        },
        params: { nZn: 0.06, nH: 0.08, advPct: 100 },
      },
      {
        id: 'zinc-limiting',
        label: { fr: 'Zinc Zn limitant (acide en excès)', ar: 'الزنك Zn محدّ (الحمض وفير)' },
        description: {
          fr: 'n₀(Zn) = 0,03 mol et n₀(H⁺) = 0,14 mol : tout le zinc est consommé à x_max = 0,03 mol.',
          ar: 'n₀(Zn) = 0,03 mol و n₀(H⁺) = 0,14 mol: يستهلك الزنك كليا عند x_max = 0,03 mol.',
        },
        params: { nZn: 0.03, nH: 0.14, advPct: 100 },
      },
      {
        id: 'stoichiometric-mix',
        label: { fr: 'Proportions stœchiométriques', ar: 'نسب ستوكيومترية' },
        description: {
          fr: 'n₀(Zn) = 0,05 mol et n₀(H⁺) = 0,10 mol : les deux réactifs disparaissent totalement à x_max = 0,05 mol.',
          ar: 'n₀(Zn) = 0,05 mol و n₀(H⁺) = 0,10 mol: يختفي المتفاعلان معا كليا عند x_max = 0,05 mol.',
        },
        params: { nZn: 0.05, nH: 0.10, advPct: 100 },
      },
    ],
    compute: (params) => {
      const r = computeReactionAdvancement(
        params.nZn ?? 0.05,
        params.nH ?? 0.08,
        params.advPct ?? 60
      );

      const nPts = 24;
      const znSeries: { x: number; y: number }[] = [];
      const hSeries: { x: number; y: number }[] = [];
      const prodSeries: { x: number; y: number }[] = [];
      for (let i = 0; i <= nPts; i++) {
        const xi = (i / nPts) * r.xMax;
        const xMmol = xi * 1000;
        znSeries.push({ x: xMmol, y: Math.max(0, (r.nZn0 - xi) * 1000) });
        hSeries.push({ x: xMmol, y: Math.max(0, (r.nH0 - 2 * xi) * 1000) });
        prodSeries.push({ x: xMmol, y: xi * 1000 });
      }

      const maxY = Math.max(r.nZn0, r.nH0, r.xMax) * 1000 * 1.12;
      const series: GraphSeries[] = [
        { label: 'n(Zn) [mmol]', color: '#94a3b8', data: znSeries },
        { label: 'n(H⁺) [mmol]', color: '#f43f5e', data: hSeries },
        { label: 'n(Zn²⁺) = n(H₂) [mmol]', color: '#38bdf8', data: prodSeries },
      ];

      return {
        outputs: [
          {
            label: { fr: 'Avancement actuel x', ar: 'التقدم الحالي x' },
            symbol: 'x',
            value: (r.x * 1000).toFixed(1),
            unit: 'mmol',
            accent: 'sky',
          },
          {
            label: { fr: 'Avancement maximal x_max', ar: 'التقدم الأقصى x_max' },
            symbol: 'x_max',
            value: (r.xMax * 1000).toFixed(1),
            unit: 'mmol',
            accent: 'emerald',
          },
          {
            label: { fr: 'Volume de H₂ dégagé', ar: 'حجم غاز H₂ المتصاعد' },
            symbol: 'V(H₂)',
            value: r.vH2L.toFixed(3),
            unit: 'L',
            accent: 'amber',
          },
          {
            label: { fr: 'Réactifs restants (Zn / H⁺)', ar: 'المتفاعلات المتبقية (Zn / H⁺)' },
            symbol: 'n_rest',
            value: `${(r.nZnRem * 1000).toFixed(0)} / ${(r.nHRem * 1000).toFixed(0)}`,
            unit: 'mmol',
            accent: r.isStoich ? 'emerald' : 'rose',
          },
        ],
        graph: {
          title: {
            fr: 'Bilan de matière n_i = f(x) — Tableau d’avancement',
            ar: 'حصيلة المادة n_i = f(x) — جدول التقدم',
          },
          xLabel: 'Avancement x (mmol)',
          yLabel: 'Quantité de matière n (mmol)',
          xMin: 0,
          xMax: Math.max(10, r.xMax * 1000),
          yMin: 0,
          yMax: Math.max(20, maxY),
          series,
          markers: [
            {
              x: r.x * 1000,
              label: `x = ${(r.x * 1000).toFixed(1)} mmol`,
              color: '#38bdf8',
            },
          ],
        },
        statusNote: {
          fr: `${r.limitingLabelFr} · V(H₂) = ${r.vH2mL.toFixed(0)} mL (max : ${(r.vH2MaxL * 1000).toFixed(0)} mL)`,
          ar: `${r.limitingLabelAr} · V(H₂) = ${r.vH2mL.toFixed(0)} mL (الأقصى: ${(r.vH2MaxL * 1000).toFixed(0)} mL)`,
        },
      };
    },
  },

  // --------------------------------------------------------------------------
  // 2. LES RÉACTIONS ACIDO-BASIQUES (BRØNSTED, 1BAC S1)
  // --------------------------------------------------------------------------
  {
    id: 'acid-base-bronsted-1bac',
    curriculumId: '1bac-chim-reactions-acido-basiques',
    batch: 4,
    cycle: 'Lycée',
    levels: ['1BAC'],
    streams: ['Sc. Ex', 'SM'],
    semester: 'S1',
    domain: 'Chimie',
    priority: 'P2',
    mode: '3D',
    status: 'verified',
    title: {
      fr: 'Les réactions acido-basiques',
      ar: 'التفاعلات حمض - قاعدة',
    },
    subtitle: {
      fr: 'Acide/base de Brønsted, transfert de proton H⁺ en 3D, ampholyte eau et indicateur coloré BBT',
      ar: 'حمض وقاعدة برونشتد، انتقال البروتون H⁺ ثلاثي الأبعاد، أمفوليت الماء وكاشف BBT',
    },
    hypothesis: {
      fr: 'Comment le transfert d’un proton H⁺ entre deux couples acide/base modifie-t-il le pH et la teinte d’un indicateur coloré ?',
      ar: 'كيف يؤدي انتقال بروتون H⁺ بين مزدوجتين حمض/قاعدة إلى تغير قيمة pH ولون الكاشف الملون؟',
    },
    equations: [
      'HA₁ = A₁⁻ + H⁺ ; B₂ + H⁺ = HB₂⁺',
      'HA₁ + B₂ -> A₁⁻ + HB₂⁺',
      'H₃O⁺ + HO⁻ -> 2 H₂O',
      'pH = −log([H₃O⁺])',
    ],
    assumptions: {
      fr: 'Solutions aqueuses diluées à 25 °C (Ke = 10⁻¹⁴) ; mélange à volumes égaux pour les réactions acide + base.',
      ar: 'محاليل مائية مخففة عند 25 °C (Ke = 10⁻¹⁴)؛ خلط بحجمين متساويين لتفاعلات حمض + قاعدة.',
    },
    params: [
      {
        key: 'pair',
        label: { fr: 'Réaction acido-basique', ar: 'التفاعل حمض - قاعدة' },
        symbol: 'Couple',
        unit: '',
        min: 0,
        max: 3,
        step: 1,
        defaultValue: 2,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'HCl + H₂O → Cl⁻ + H₃O⁺', ar: 'HCl + H₂O → Cl⁻ + H₃O⁺' } },
          { value: 1, label: { fr: 'NH₃ + H₂O ⇌ NH₄⁺ + HO⁻', ar: 'NH₃ + H₂O ⇌ NH₄⁺ + HO⁻' } },
          { value: 2, label: { fr: 'CH₃COOH + HO⁻ → CH₃COO⁻ + H₂O', ar: 'CH₃COOH + HO⁻ → CH₃COO⁻ + H₂O' } },
          { value: 3, label: { fr: 'H₃O⁺ + HO⁻ → 2 H₂O', ar: 'H₃O⁺ + HO⁻ → 2 H₂O' } },
        ],
      },
      {
        key: 'cAcid',
        label: { fr: 'Concentration acide C_A', ar: 'تركيز المحلول الحمضي C_A' },
        symbol: 'C_A',
        unit: 'mol/L',
        min: 0.01,
        max: 0.50,
        step: 0.01,
        defaultValue: 0.10,
      },
      {
        key: 'cBase',
        label: { fr: 'Concentration basique C_B', ar: 'تركيز المحلول القاعدي C_B' },
        symbol: 'C_B',
        unit: 'mol/L',
        min: 0.01,
        max: 0.50,
        step: 0.01,
        defaultValue: 0.10,
      },
    ],
    scenarios: [
      {
        id: 'water-as-base',
        label: { fr: 'Eau base : HCl + H₂O', ar: 'الماء كقاعدة: HCl + H₂O' },
        description: {
          fr: 'HCl cède H⁺ à H₂O (couple H₃O⁺/H₂O) : milieu fortement acide, BBT jaune.',
          ar: 'يفقد HCl بروتونا لصالح الماء (مزدوجة H₃O⁺/H₂O): وسط حمضي قوي ولون BBT أصفر.',
        },
        params: { pair: 0, cAcid: 0.10, cBase: 0.10 },
      },
      {
        id: 'water-as-acid',
        label: { fr: 'Eau acide : NH₃ + H₂O', ar: 'الماء كحمض: NH₃ + H₂O' },
        description: {
          fr: 'H₂O cède H⁺ à NH₃ (couple H₂O/HO⁻) : l’eau est un ampholyte, BBT bleu.',
          ar: 'يفقد الماء بروتونا لصالح NH₃ (مزدوجة H₂O/HO⁻): الماء أمفوليت ولون BBT أزرق.',
        },
        params: { pair: 1, cAcid: 0.10, cBase: 0.15 },
      },
      {
        id: 'neutralization-eq',
        label: { fr: 'Neutralisation exacte H₃O⁺ + HO⁻', ar: 'معادلة تامة H₃O⁺ + HO⁻' },
        description: {
          fr: 'C_A = C_B = 0,10 mol/L : pH = 7,00 exactement, BBT vert émeraude.',
          ar: 'C_A = C_B = 0,10 mol/L: نحصل على pH = 7,00 بالضبط ولون BBT أخضر.',
        },
        params: { pair: 3, cAcid: 0.10, cBase: 0.10 },
      },
    ],
    compute: (params) => {
      const ab = computeAcidBaseBronsted(
        params.pair ?? 2,
        params.cAcid ?? 0.10,
        params.cBase ?? 0.10
      );

      // Sweep curve: pH vs cBase (or vs cAcid for pair 0)
      const curvePts: { x: number; y: number }[] = [];
      const bbtLowPts: { x: number; y: number }[] = [
        { x: 0.01, y: 6.0 },
        { x: 0.50, y: 6.0 },
      ];
      const bbtHighPts: { x: number; y: number }[] = [
        { x: 0.01, y: 7.6 },
        { x: 0.50, y: 7.6 },
      ];

      const nPts = 50;
      for (let i = 0; i <= nPts; i++) {
        const c = 0.01 + (i / nPts) * 0.49;
        const sample =
          ab.pair.index === 0
            ? computeAcidBaseBronsted(0, c, ab.cBase)
            : computeAcidBaseBronsted(ab.pair.index, ab.cAcid, c);
        curvePts.push({ x: c, y: sample.pH });
      }

      const activeX = ab.pair.index === 0 ? ab.cAcid : ab.cBase;
      const xLabel =
        ab.pair.index === 0 ? 'Concentration acide C_A (mol/L)' : 'Concentration base C_B (mol/L)';

      return {
        outputs: [
          {
            label: { fr: 'pH du mélange', ar: 'قيمة pH للخليط' },
            symbol: 'pH',
            value: ab.pH.toFixed(2),
            unit: '',
            accent: ab.pH < 6.0 ? 'amber' : ab.pH > 7.6 ? 'sky' : 'emerald',
          },
          {
            label: { fr: 'Transfert de proton H⁺', ar: 'انتقال البروتون H⁺' },
            symbol: 'H⁺',
            value: `${ab.pair.donor} → ${ab.pair.acceptor}`,
            unit: '',
            accent: 'rose',
          },
          {
            label: { fr: 'Teinte indicateur BBT', ar: 'لون الكاشف BBT' },
            symbol: 'BBT',
            value: ab.bbtFr.split(' ')[0],
            unit: '',
            accent: ab.pH < 6.0 ? 'amber' : ab.pH > 7.6 ? 'sky' : 'emerald',
          },
          {
            label: { fr: 'Rôle de l’eau H₂O', ar: 'دور الماء H₂O' },
            symbol: 'H₂O',
            value: ab.pair.isAmpholyteWater ? 'Ampholyte' : 'Produit',
            unit: '',
            accent: 'sky',
          },
        ],
        graph: {
          title: {
            fr: `Évolution du pH (${ab.pair.equation})`,
            ar: `تطور pH (${ab.pair.equation})`,
          },
          xLabel,
          yLabel: 'pH',
          xMin: 0,
          xMax: 0.52,
          yMin: 0,
          yMax: 14,
          series: [
            { label: 'pH du mélange', color: ab.bbtCss, data: curvePts },
            { label: 'Zone BBT (6,0)', color: '#facc15', data: bbtLowPts, dashed: true },
            { label: 'Zone BBT (7,6)', color: '#38bdf8', data: bbtHighPts, dashed: true },
          ],
          markers: [
            {
              x: activeX,
              label: `pH = ${ab.pH.toFixed(2)}`,
              color: ab.bbtCss,
            },
          ],
        },
        statusNote: {
          fr: `Couples : ${ab.pair.couple1} & ${ab.pair.couple2} · ${ab.pair.waterRoleFr} · BBT : ${ab.bbtFr}`,
          ar: `المزدوجتان: ${ab.pair.couple1} و ${ab.pair.couple2} · ${ab.pair.waterRoleAr} · BBT: ${ab.bbtAr}`,
        },
      };
    },
  },

  // --------------------------------------------------------------------------
  // 3. EXPANSION DE LA CHIMIE ORGANIQUE (1BAC S2)
  // --------------------------------------------------------------------------
  {
    id: 'organic-chemistry-expansion',
    curriculumId: '1bac-chim-expansion-chimie-organique',
    batch: 4,
    cycle: 'Lycée',
    levels: ['1BAC'],
    streams: ['Sc. Ex', 'SM'],
    semester: 'S2',
    domain: 'Chimie',
    priority: 'P2',
    mode: '3D',
    status: 'verified',
    title: {
      fr: 'Expansion de la chimie organique',
      ar: 'توسع الكيمياء العضوية',
    },
    subtitle: {
      fr: 'Tétravalence du carbone (4 liaisons), géométries 3D (109,5° / 120° / 180°) et % massique de carbone',
      ar: 'رباعية تكافؤ الكربون (4 روابط)، الهندسة ثلاثية الأبعاد (109,5° / 120° / 180°) والنسبة الكتلية للكربون',
    },
    hypothesis: {
      fr: 'Comment la tétravalence de l’atome de carbone explique-t-elle la géométrie 3D et l’immense diversité des molécules organiques ?',
      ar: 'كيف تفسر رباعية تكافؤ ذرة الكربون الهندسة ثلاثية الأبعاد والتنوع الهائل للجزيئات العضوية؟',
    },
    equations: [
      'M(CₙHₘ) = 12·n + 1·m',
      '%C = (12·n / M) × 100 %',
      'Alcanes : CₙH₂ₙ₊₂ | Alcènes : CₙH₂ₙ | Alcynes : CₙH₂ₙ₋₂',
    ],
    assumptions: {
      fr: 'Masses molaires atomiques : M(C) = 12 g/mol, M(H) = 1 g/mol ; chaque atome de carbone établit exactement 4 liaisons covalentes.',
      ar: 'الكتل المولية الذرية: M(C) = 12 g/mol و M(H) = 1 g/mol؛ تكوّن كل ذرة كربون 4 روابط تساهمية بالضبط.',
    },
    params: [
      {
        key: 'geom',
        label: { fr: 'Géométrie & type de liaison', ar: 'الهندسة ونوع الرابطة' },
        symbol: 'Géom',
        unit: '',
        min: 0,
        max: 3,
        step: 1,
        defaultValue: 0,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Tétraédrique 109,5° (C−C)', ar: 'رباعية الأوجه 109,5° (C−C)' } },
          { value: 1, label: { fr: 'Trigonale plane 120° (C=C)', ar: 'مثلثية مستوية 120° (C=C)' } },
          { value: 2, label: { fr: 'Linéaire 180° (C≡C)', ar: 'خطية 180° (C≡C)' } },
          { value: 3, label: { fr: 'Aromatique cyclique 120° (C₆H₆)', ar: 'حلقية عطرية 120° (C₆H₆)' } },
        ],
      },
      {
        key: 'nCarbon',
        label: { fr: 'Nombre d’atomes de carbone n', ar: 'عدد ذرات الكربون n' },
        symbol: 'n(C)',
        unit: '',
        min: 1,
        max: 6,
        step: 1,
        defaultValue: 2,
      },
      {
        key: 'rotSpeed',
        label: { fr: 'Vitesse de rotation 3D', ar: 'سرعة الدوران ثلاثي الأبعاد' },
        symbol: 'ω',
        unit: '%',
        min: 0,
        max: 100,
        step: 10,
        defaultValue: 40,
      },
    ],
    scenarios: [
      {
        id: 'methane-tetrahedral',
        label: { fr: 'Méthane CH₄ (109,5°)', ar: 'الميثان CH₄ (109,5°)' },
        description: {
          fr: 'Carbone tétragonal : 4 liaisons simples formant un tétraèdre régulier (109,5°), %C = 75,0 %.',
          ar: 'كربون رباعي الأوجه: 4 روابط بسيطة بزاوية 109,5° ونسبة الكربون 75,0%.',
        },
        params: { geom: 0, nCarbon: 1, rotSpeed: 40 },
      },
      {
        id: 'ethene-planar',
        label: { fr: 'Éthène C₂H₄ (120° plan)', ar: 'الإيثين C₂H₄ (مستوٍ 120°)' },
        description: {
          fr: 'Double liaison C=C rigide : tous les atomes sont coplanaires, angles de 120°, %C = 85,7 %.',
          ar: 'رابطة ثنائية C=C صلبة: جميع الذرات في نفس المستوى بزوايا 120° ونسبة كربون 85,7%.',
        },
        params: { geom: 1, nCarbon: 2, rotSpeed: 40 },
      },
      {
        id: 'ethyne-linear',
        label: { fr: 'Éthyne C₂H₂ (180° linéaire)', ar: 'الإيثاين C₂H₂ (خطي 180°)' },
        description: {
          fr: 'Triple liaison C≡C : géométrie parfaitement linéaire (180°), %C = 92,3 %.',
          ar: 'رابطة ثلاثية C≡C: هندسة خطية تامة (180°) ونسبة كربون 92,3%.',
        },
        params: { geom: 2, nCarbon: 2, rotSpeed: 40 },
      },
    ],
    compute: (params) => {
      const o = computeOrganicExpansion(
        params.geom ?? 0,
        params.nCarbon ?? 2,
        params.rotSpeed ?? 40
      );

      const alkanePts: { x: number; y: number }[] = [];
      const alkenePts: { x: number; y: number }[] = [];
      const alkynePts: { x: number; y: number }[] = [];
      for (let n = 1; n <= 6; n++) {
        alkanePts.push({ x: n, y: ((12 * n) / (14 * n + 2)) * 100 });
        if (n >= 2) {
          alkenePts.push({ x: n, y: ((12 * n) / (14 * n)) * 100 });
          alkynePts.push({ x: n, y: ((12 * n) / (14 * n - 2)) * 100 });
        }
      }

      return {
        outputs: [
          {
            label: { fr: 'Formule & molécule', ar: 'الصيغة والجزيئة' },
            symbol: 'Mol',
            value: `${o.formula} (${o.nameFr})`,
            unit: '',
            accent: 'sky',
          },
          {
            label: { fr: 'Angle de liaison', ar: 'زاوية الرابطة' },
            symbol: 'α',
            value: o.geom.angleDeg.toFixed(1),
            unit: '°',
            accent: 'amber',
          },
          {
            label: { fr: 'Masse molaire M', ar: 'الكتلة المولية M' },
            symbol: 'M',
            value: o.molarMass.toFixed(0),
            unit: 'g/mol',
            accent: 'emerald',
          },
          {
            label: { fr: 'Pourcentage massique %C', ar: 'النسبة الكتلية للكربون %C' },
            symbol: '%C',
            value: o.pctCarbon.toFixed(1),
            unit: '%',
            accent: 'rose',
          },
        ],
        graph: {
          title: {
            fr: 'Teneur massique en carbone %C selon le degré d’insaturation',
            ar: 'النسبة الكتلية للكربون %C حسب درجة عدم التشبع',
          },
          xLabel: 'Nombre de carbones n',
          yLabel: '% massique de carbone (%)',
          xMin: 1,
          xMax: 6,
          yMin: 70,
          yMax: 96,
          series: [
            { label: 'Alcanes CₙH₂ₙ₊₂', color: '#38bdf8', data: alkanePts },
            { label: 'Alcènes CₙH₂ₙ (85,7%)', color: '#34d399', data: alkenePts },
            { label: 'Alcynes CₙH₂ₙ₋₂', color: '#f59e0b', data: alkynePts },
          ],
          markers: [
            {
              x: o.nC,
              label: `${o.formula} : ${o.pctCarbon.toFixed(1)} %`,
              color: '#f43f5e',
            },
          ],
        },
        statusNote: {
          fr: `${o.geom.geomFr} · Valence C = 4 · %C = ${o.pctCarbon.toFixed(1)} % · %H = ${o.pctHydrogen.toFixed(1)} %`,
          ar: `${o.geom.geomAr} · تكافؤ الكربون = 4 · %C = ${o.pctCarbon.toFixed(1)}% · %H = ${o.pctHydrogen.toFixed(1)}%`,
        },
      };
    },
  },

  // --------------------------------------------------------------------------
  // 4. LES MOLÉCULES ORGANIQUES ET LES SQUELETTES CARBONÉS (1BAC S2)
  // --------------------------------------------------------------------------
  {
    id: 'carbon-skeletons-isomers',
    curriculumId: '1bac-chim-molecules-squelettes-carbones',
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
      fr: 'Les molécules organiques et les squelettes carbonés',
      ar: 'الجزيئات العضوية والهياكل الكربونية',
    },
    subtitle: {
      fr: 'Chaînes linéaires, ramifiées, cycliques, isomérie de chaîne, stéréoisomérie (Z)/(E) et T_éb',
      ar: 'السلاسل الخطية والمتفرعة والحلقية، تماكب السلسلة، التماكب الفراغي (Z)/(E) ودرجة الغليان',
    },
    hypothesis: {
      fr: 'Comment la forme du squelette carboné (linéaire, ramifié, cyclique ou alcène Z/E) modifie-t-elle le nom IUPAC et la température d’ébullition d’un hydrocarbure ?',
      ar: 'كيف يؤثر شكل الهيكل الكربوني (خطي، متفرع، حلقي أو ألكين Z/E) في التسمية IUPAC ودرجة غليان الهيدروكربون؟',
    },
    equations: [
      'Alcanes : CₙH₂ₙ₊₂ | Alcènes & Cyclanes : CₙH₂ₙ',
      'T_éb(linéaire) > T_éb(ramifié)',
      'T < T_éb => Liquide ; T ≥ T_éb => Gaz',
    ],
    assumptions: {
      fr: 'Pression atmosphérique normale P = 1013 hPa ; les interactions de Van der Waals augmentent avec la surface de contact de la chaîne.',
      ar: 'الضغط الجوي العادي P = 1013 hPa؛ تزداد قوى فان دير فالس مع مساحة التماس بين السلاسل الكربونية.',
    },
    params: [
      {
        key: 'nC',
        label: { fr: 'Nombre de carbones n', ar: 'عدد ذرات الكربون n' },
        symbol: 'n(C)',
        unit: '',
        min: 4,
        max: 6,
        step: 1,
        defaultValue: 4,
      },
      {
        key: 'isomer',
        label: { fr: 'Type de squelette / isomère', ar: 'نوع الهيكل / المتماكب' },
        symbol: 'Isom',
        unit: '',
        min: 0,
        max: 4,
        step: 1,
        defaultValue: 0,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Linéaire (n-alcane)', ar: 'خطي (ألكان خطي)' } },
          { value: 1, label: { fr: 'Ramifié (iso-alcane)', ar: 'متفرع (ألكان متفرع)' } },
          { value: 2, label: { fr: 'Cyclique (cycloalcane)', ar: 'حلقي (ألكان حلقي)' } },
          { value: 3, label: { fr: 'Alcène (Z) — cis', ar: 'ألكين (Z) — نفس الجهة' } },
          { value: 4, label: { fr: 'Alcène (E) — trans', ar: 'ألكين (E) — جهتان متقابلتان' } },
        ],
      },
      {
        key: 'temp',
        label: { fr: 'Température du ballon T', ar: 'درجة حرارة الحوجلة T' },
        symbol: 'T',
        unit: '°C',
        min: -20,
        max: 90,
        step: 2,
        defaultValue: 20,
      },
    ],
    scenarios: [
      {
        id: 'butane-chain-isomers',
        label: { fr: 'Butane vs 2-méthylpropane (-6 °C)', ar: 'البوتان مقابل 2-ميثيل بروبان (-6 °C)' },
        description: {
          fr: 'À −6 °C, le butane (T_éb = −0,5 °C) est liquide alors que le 2-méthylpropane (T_éb = −11,7 °C) est déjà gazeux !',
          ar: 'عند −6 °C يكون البوتان سائلا بينما 2-ميثيل بروبان غازي لأن التفرع يخفض درجة الغليان!',
        },
        params: { nC: 4, isomer: 1, temp: -6 },
      },
      {
        id: 'but2ene-z',
        label: { fr: 'Stéréoisomère (Z)-but-2-ène', ar: 'المتماكب الفراغي (Z)-بوت-2-ين' },
        description: {
          fr: 'Les deux groupes méthyle −CH₃ sont du même côté de la double liaison rigide C=C (T_éb = 3,7 °C).',
          ar: 'مجموعتا الميثيل −CH₃ في نفس الجهة من الرابطة الثنائية الصلبة C=C.',
        },
        params: { nC: 4, isomer: 3, temp: 0 },
      },
      {
        id: 'but2ene-e',
        label: { fr: 'Stéréoisomère (E)-but-2-ène', ar: 'المتماكب الفراغي (E)-بوت-2-ين' },
        description: {
          fr: 'Les deux groupes méthyle −CH₃ sont de part et d’autre de l’axe C=C (T_éb = 0,9 °C).',
          ar: 'مجموعتا الميثيل −CH₃ في جهتين متقابلتين بالنسبة للرابطة الثنائية C=C.',
        },
        params: { nC: 4, isomer: 4, temp: 0 },
      },
    ],
    compute: (params) => {
      const sk = computeCarbonSkeletons(
        params.nC ?? 4,
        params.isomer ?? 0,
        params.temp ?? 20
      );

      const linPts = [4, 5, 6].map((n) => ({
        x: n,
        y: computeCarbonSkeletons(n, 0, sk.temp).boilingC,
      }));
      const brPts = [4, 5, 6].map((n) => ({
        x: n,
        y: computeCarbonSkeletons(n, 1, sk.temp).boilingC,
      }));
      const cycPts = [4, 5, 6].map((n) => ({
        x: n,
        y: computeCarbonSkeletons(n, 2, sk.temp).boilingC,
      }));

      return {
        outputs: [
          {
            label: { fr: 'Nom IUPAC & formule', ar: 'التسمية IUPAC والصيغة' },
            symbol: 'IUPAC',
            value: `${sk.iupacFr} (${sk.formula})`,
            unit: '',
            accent: 'sky',
          },
          {
            label: { fr: 'Température d’ébullition T_éb', ar: 'درجة الغليان T_éb' },
            symbol: 'T_éb',
            value: sk.boilingC.toFixed(1),
            unit: '°C',
            accent: 'amber',
          },
          {
            label: { fr: 'État physique à T', ar: 'الحالة الفيزيائية عند T' },
            symbol: 'État',
            value: sk.isGas ? 'Gaz' : 'Liquide',
            unit: '',
            accent: sk.isGas ? 'rose' : 'emerald',
          },
          {
            label: { fr: 'Indice d’octane (RON)', ar: 'مؤشر الأوكتان (RON)' },
            symbol: 'RON',
            value: String(sk.octane),
            unit: '',
            accent: sk.octane >= 90 ? 'emerald' : 'amber',
          },
        ],
        graph: {
          title: {
            fr: 'Température d’ébullition T_éb selon le squelette carboné',
            ar: 'درجة الغليان T_éb حسب بنية الهيكل الكربوني',
          },
          xLabel: 'Nombre de carbones n',
          yLabel: 'Température (°C)',
          xMin: 4,
          xMax: 6,
          yMin: -20,
          yMax: 92,
          series: [
            { label: 'Cycloalcane', color: '#a855f7', data: cycPts },
            { label: 'Alcane linéaire', color: '#38bdf8', data: linPts },
            { label: 'Alcane ramifié', color: '#34d399', data: brPts },
          ],
          markers: [
            {
              y: sk.temp,
              label: `T = ${sk.temp} °C (${sk.isGas ? 'Gaz' : 'Liquide'})`,
              color: sk.isGas ? '#f43f5e' : '#38bdf8',
            },
          ],
        },
        statusNote: {
          fr: `${sk.familyFr} · ${sk.isomerismFr} · M = ${sk.molarMass} g/mol · ${sk.stateFr}`,
          ar: `${sk.familyAr} · ${sk.isomerismAr} · M = ${sk.molarMass} g/mol · ${sk.stateAr}`,
        },
      };
    },
  },

  // --------------------------------------------------------------------------
  // 5. MODIFICATION DU SQUELETTE CARBONÉ (1BAC S2)
  // --------------------------------------------------------------------------
  {
    id: 'carbon-skeleton-cracking',
    curriculumId: '1bac-chim-modification-squelette-carbone',
    batch: 4,
    cycle: 'Lycée',
    levels: ['1BAC'],
    streams: ['Sc. Ex', 'SM'],
    semester: 'S2',
    domain: 'Chimie',
    priority: 'P3',
    mode: '3D',
    status: 'verified',
    title: {
      fr: 'Modification du squelette carboné',
      ar: 'تغيير الهيكل الكربوني',
    },
    subtitle: {
      fr: 'Pétrochimie industrielle : craquage, reformage catalytique (indice d’octane) et polymérisation (PE)',
      ar: 'البتروكيمياء الصناعية: التكسير الحفزي، إعادة التشكل (مؤشر الأوكتان) والبلمرة (PE)',
    },
    hypothesis: {
      fr: 'Comment la température et le catalyseur orientent-ils le craquage, le reformage ou la polymérisation des hydrocarbures issus du pétrole ?',
      ar: 'كيف توجّه درجة الحرارة والحفاز تفاعلات التكسير وإعادة التشكل والبلمرة للهيدروكربونات البترولية؟',
    },
    equations: [
      'C₁₀H₂₂ -> C₆H₁₄ + C₄H₈',
      'C₆H₁₄ -> C₆H₆ + 4 H₂',
      'n C₂H₄ -> −(C₂H₄)ₙ−',
      'M_p = n · M(C₂H₄)',
    ],
    assumptions: {
      fr: 'Réacteur tubulaire catalytique en régime permanent ; masse molaire du monomère éthylène M(C₂H₄) = 28 g/mol.',
      ar: 'مفاعل أنبوبي حفزي في نظام دائم؛ الكتلة المولية لمونومير الإيثيلين M(C₂H₄) = 28 g/mol.',
    },
    params: [
      {
        key: 'process',
        label: { fr: 'Procédé pétrochimique', ar: 'العملية البتروكيميائية' },
        symbol: 'Proc',
        unit: '',
        min: 0,
        max: 2,
        step: 1,
        defaultValue: 0,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Craquage (raccourcissement)', ar: 'التكسير (تقصير السلسلة)' } },
          { value: 1, label: { fr: 'Reformage (cyclisation / octane)', ar: 'إعادة التشكل (الأوكتان)' } },
          { value: 2, label: { fr: 'Polymérisation (allongement PE)', ar: 'البلمرة (تطويل السلسلة PE)' } },
        ],
      },
      {
        key: 'temp',
        label: { fr: 'Température du réacteur T', ar: 'درجة حرارة المفاعل T' },
        symbol: 'T',
        unit: '°C',
        min: 100,
        max: 650,
        step: 10,
        defaultValue: 500,
      },
      {
        key: 'catLevel',
        label: { fr: 'Activité catalyseur / Indice n (×100)', ar: 'فعالية الحفاز / درجة البلمرة n (×100)' },
        symbol: 'Cat/n',
        unit: '',
        min: 1,
        max: 10,
        step: 1,
        defaultValue: 6,
      },
    ],
    scenarios: [
      {
        id: 'catalytic-cracking',
        label: { fr: 'Craquage sur zéolithe (530 °C)', ar: 'تكسير حفزي على الزيوليت (530 °C)' },
        description: {
          fr: 'Coupure du décane C₁₀H₂₂ en hexane + butène pour produire essences et alcènes.',
          ar: 'تكسير الديكان C₁₀H₂₂ إلى هكسان وبوتين لإنتاج الوقود والألكينات.',
        },
        params: { process: 0, temp: 530, catLevel: 8 },
      },
      {
        id: 'catalytic-reforming',
        label: { fr: 'Reformage haute octane (500 °C)', ar: 'إعادة التشكل لأوكتان مرتفع (500 °C)' },
        description: {
          fr: 'Transformation du n-hexane (RON 25) en cycle aromatique + H₂ : indice d’octane > 95.',
          ar: 'تحويل الهكسان الخطي إلى بنزين حلقي + H₂ لرفع مؤشر الأوكتان فوق 95.',
        },
        params: { process: 1, temp: 500, catLevel: 9 },
      },
      {
        id: 'polyethylene-synthesis',
        label: { fr: 'Polymérisation du polyéthylène (200 °C)', ar: 'بلمرة متعدد الإيثيلين (200 °C)' },
        description: {
          fr: 'Polyaddition de n = 800 monomères d’éthylène (M_p = 22,4 kg/mol) à 200 °C.',
          ar: 'بلمرة بالإضافة لـ n = 800 مونومير إيثيلين عند 200 °C.',
        },
        params: { process: 2, temp: 200, catLevel: 8 },
      },
    ],
    compute: (params) => {
      const m = computeSkeletonModification(
        params.process ?? 0,
        params.temp ?? 500,
        params.catLevel ?? 6
      );

      const crackPts: { x: number; y: number }[] = [];
      const refPts: { x: number; y: number }[] = [];
      const polyPts: { x: number; y: number }[] = [];
      for (let t = 100; t <= 650; t += 15) {
        crackPts.push({ x: t, y: m.yieldAtTemp(0, t) });
        refPts.push({ x: t, y: m.yieldAtTemp(1, t) });
        polyPts.push({ x: t, y: m.yieldAtTemp(2, t) });
      }

      const thirdOutput =
        m.proc.index === 0
          ? {
              label: { fr: 'Fraction d’alcènes légers', ar: 'نسبة الألكينات الخفيفة' },
              symbol: '%Alc',
              value: String(m.alkeneFractionPct),
              unit: '%',
              accent: 'amber' as const,
            }
          : m.proc.index === 1
            ? {
                label: { fr: 'Indice d’octane obtenu', ar: 'مؤشر الأوكتان المحصل' },
                symbol: 'RON',
                value: String(m.octaneIndex),
                unit: '',
                accent: 'emerald' as const,
              }
            : {
                label: { fr: 'Masse molaire polymère M_p', ar: 'الكتلة المولية للبوليمير M_p' },
                symbol: 'M_p',
                value: m.polymerMassKg.toFixed(1),
                unit: 'kg/mol',
                accent: 'sky' as const,
              };

      const fourthOutput =
        m.proc.index === 2
          ? {
              label: { fr: 'Degré de polymérisation n', ar: 'درجة البلمرة n' },
              symbol: 'n',
              value: String(m.degreeN),
              unit: 'motifs',
              accent: 'amber' as const,
            }
          : {
              label: { fr: 'Température optimale T_opt', ar: 'الحرارة المثلى T_opt' },
              symbol: 'T_opt',
              value: String(m.proc.optTempC),
              unit: '°C',
              accent: 'sky' as const,
            };

      return {
        outputs: [
          {
            label: { fr: 'Procédé actif', ar: 'العملية النشطة' },
            symbol: 'Type',
            value: m.proc.shortFr,
            unit: '',
            accent: 'sky',
          },
          {
            label: { fr: 'Rendement de conversion η', ar: 'مردود التحويل η' },
            symbol: 'η',
            value: m.yieldPct.toFixed(1),
            unit: '%',
            accent: m.yieldPct >= 80 ? 'emerald' : m.yieldPct >= 50 ? 'amber' : 'rose',
          },
          thirdOutput,
          fourthOutput,
        ],
        graph: {
          title: {
            fr: 'Rendement de conversion η(T) selon le procédé pétrochimique',
            ar: 'مردود التحويل η(T) حسب العملية البتروكيميائية',
          },
          xLabel: 'Température du réacteur T (°C)',
          yLabel: 'Rendement η (%)',
          xMin: 100,
          xMax: 650,
          yMin: 0,
          yMax: 105,
          series: [
            { label: 'Craquage (C₁₀ → C₆ + C₄)', color: '#f97316', data: crackPts },
            { label: 'Reformage (octane ↑)', color: '#a855f7', data: refPts },
            { label: 'Polymérisation (PE)', color: '#38bdf8', data: polyPts },
          ],
          markers: [
            {
              x: m.temp,
              label: `${m.proc.shortFr} : ${m.yieldPct.toFixed(0)} %`,
              color: '#34d399',
            },
          ],
        },
        statusNote: {
          fr: `${m.proc.nameFr} · ${m.proc.equation} · Catalyseur : ${m.proc.catalystFr}`,
          ar: `${m.proc.nameAr} · ${m.proc.equation} · الحفاز: ${m.proc.catalystAr}`,
        },
      };
    },
  },
];
