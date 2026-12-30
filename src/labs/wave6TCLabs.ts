import { LabDefinition } from '../types/lab';

// ============================================================================
// PERIODIC TABLE DATA (Z = 1..18, Official TC Programme)
// ============================================================================
export interface PeriodicElementInfo {
  z: number;
  symbol: string;
  nameFr: string;
  nameAr: string;
  period: 1 | 2 | 3;
  group: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
  shells: [number, number, number];
  valence: number;
  familyFr: string;
  familyAr: string;
  ionFr: string;
  ionAr: string;
  color: string;
  hex: number;
}

export const PERIODIC_ELEMENTS_18: Record<number, PeriodicElementInfo> = {
  1: {
    z: 1,
    symbol: 'H',
    nameFr: 'Hydrogène',
    nameAr: 'الهيدروجين',
    period: 1,
    group: 1,
    shells: [1, 0, 0],
    valence: 1,
    familyFr: 'Non-métal (H)',
    familyAr: 'لافلز (الهيدروجين)',
    ionFr: 'H⁺',
    ionAr: 'H⁺',
    color: '#38bdf8',
    hex: 0x38bdf8,
  },
  2: {
    z: 2,
    symbol: 'He',
    nameFr: 'Hélium',
    nameAr: 'الهيليوم',
    period: 1,
    group: 8,
    shells: [2, 0, 0],
    valence: 2,
    familyFr: 'Gaz noble',
    familyAr: 'غاز نادر (نبيل)',
    ionFr: 'Aucun (stable, duet)',
    ionAr: 'لا يكوّن أيوناً (مستقر)',
    color: '#a855f7',
    hex: 0xa855f7,
  },
  3: {
    z: 3,
    symbol: 'Li',
    nameFr: 'Lithium',
    nameAr: 'الليثيوم',
    period: 2,
    group: 1,
    shells: [2, 1, 0],
    valence: 1,
    familyFr: 'Alcalin',
    familyAr: 'فلز قلوي',
    ionFr: 'Li⁺',
    ionAr: 'Li⁺',
    color: '#f43f5e',
    hex: 0xf43f5e,
  },
  4: {
    z: 4,
    symbol: 'Be',
    nameFr: 'Béryllium',
    nameAr: 'البيريليوم',
    period: 2,
    group: 2,
    shells: [2, 2, 0],
    valence: 2,
    familyFr: 'Alcalino-terreux',
    familyAr: 'فلز قلوي ترابي',
    ionFr: 'Be²⁺',
    ionAr: 'Be²⁺',
    color: '#fb923c',
    hex: 0xfb923c,
  },
  5: {
    z: 5,
    symbol: 'B',
    nameFr: 'Bore',
    nameAr: 'البور',
    period: 2,
    group: 3,
    shells: [2, 3, 0],
    valence: 3,
    familyFr: 'Métalloïde',
    familyAr: 'شبه فلز',
    ionFr: 'Liaisons covalentes',
    ionAr: 'روابط تساهمية',
    color: '#eab308',
    hex: 0xeab308,
  },
  6: {
    z: 6,
    symbol: 'C',
    nameFr: 'Carbone',
    nameAr: 'الكربون',
    period: 2,
    group: 4,
    shells: [2, 4, 0],
    valence: 4,
    familyFr: 'Non-métal',
    familyAr: 'لافلز',
    ionFr: '4 liaisons covalentes',
    ionAr: '4 روابط تساهمية',
    color: '#64748b',
    hex: 0x64748b,
  },
  7: {
    z: 7,
    symbol: 'N',
    nameFr: 'Azote',
    nameAr: 'الأزوت',
    period: 2,
    group: 5,
    shells: [2, 5, 0],
    valence: 5,
    familyFr: 'Non-métal',
    familyAr: 'لافلز',
    ionFr: 'N³⁻ (ou 3 liaisons)',
    ionAr: 'N³⁻ (أو 3 روابط)',
    color: '#3b82f6',
    hex: 0x3b82f6,
  },
  8: {
    z: 8,
    symbol: 'O',
    nameFr: 'Oxygène',
    nameAr: 'الأكسجين',
    period: 2,
    group: 6,
    shells: [2, 6, 0],
    valence: 6,
    familyFr: 'Chalcogène',
    familyAr: 'لافلز (أكسجين)',
    ionFr: 'O²⁻',
    ionAr: 'O²⁻',
    color: '#ef4444',
    hex: 0xef4444,
  },
  9: {
    z: 9,
    symbol: 'F',
    nameFr: 'Fluor',
    nameAr: 'الفلور',
    period: 2,
    group: 7,
    shells: [2, 7, 0],
    valence: 7,
    familyFr: 'Halogène',
    familyAr: 'هالوجين',
    ionFr: 'F⁻',
    ionAr: 'F⁻',
    color: '#22c55e',
    hex: 0x22c55e,
  },
  10: {
    z: 10,
    symbol: 'Ne',
    nameFr: 'Néon',
    nameAr: 'النيون',
    period: 2,
    group: 8,
    shells: [2, 8, 0],
    valence: 8,
    familyFr: 'Gaz noble',
    familyAr: 'غاز نادر (نبيل)',
    ionFr: 'Aucun (stable, octet)',
    ionAr: 'لا يكوّن أيوناً (مستقر)',
    color: '#a855f7',
    hex: 0xa855f7,
  },
  11: {
    z: 11,
    symbol: 'Na',
    nameFr: 'Sodium',
    nameAr: 'الصوديوم',
    period: 3,
    group: 1,
    shells: [2, 8, 1],
    valence: 1,
    familyFr: 'Alcalin',
    familyAr: 'فلز قلوي',
    ionFr: 'Na⁺',
    ionAr: 'Na⁺',
    color: '#f43f5e',
    hex: 0xf43f5e,
  },
  12: {
    z: 12,
    symbol: 'Mg',
    nameFr: 'Magnésium',
    nameAr: 'المغنيزيوم',
    period: 3,
    group: 2,
    shells: [2, 8, 2],
    valence: 2,
    familyFr: 'Alcalino-terreux',
    familyAr: 'فلز قلوي ترابي',
    ionFr: 'Mg²⁺',
    ionAr: 'Mg²⁺',
    color: '#fb923c',
    hex: 0xfb923c,
  },
  13: {
    z: 13,
    symbol: 'Al',
    nameFr: 'Aluminium',
    nameAr: 'الألومنيوم',
    period: 3,
    group: 3,
    shells: [2, 8, 3],
    valence: 3,
    familyFr: 'Métal pauvre',
    familyAr: 'فلز',
    ionFr: 'Al³⁺',
    ionAr: 'Al³⁺',
    color: '#94a3b8',
    hex: 0x94a3b8,
  },
  14: {
    z: 14,
    symbol: 'Si',
    nameFr: 'Silicium',
    nameAr: 'السيليسيوم',
    period: 3,
    group: 4,
    shells: [2, 8, 4],
    valence: 4,
    familyFr: 'Métalloïde',
    familyAr: 'شبه فلز',
    ionFr: '4 liaisons covalentes',
    ionAr: '4 روابط تساهمية',
    color: '#eab308',
    hex: 0xeab308,
  },
  15: {
    z: 15,
    symbol: 'P',
    nameFr: 'Phosphore',
    nameAr: 'الفوسفور',
    period: 3,
    group: 5,
    shells: [2, 8, 5],
    valence: 5,
    familyFr: 'Non-métal',
    familyAr: 'لافلز',
    ionFr: 'P³⁻ (ou 3 liaisons)',
    ionAr: 'P³⁻ (أو 3 روابط)',
    color: '#3b82f6',
    hex: 0x3b82f6,
  },
  16: {
    z: 16,
    symbol: 'S',
    nameFr: 'Soufre',
    nameAr: 'الكبريت',
    period: 3,
    group: 6,
    shells: [2, 8, 6],
    valence: 6,
    familyFr: 'Chalcogène',
    familyAr: 'لافلز',
    ionFr: 'S²⁻',
    ionAr: 'S²⁻',
    color: '#facc15',
    hex: 0xfacc15,
  },
  17: {
    z: 17,
    symbol: 'Cl',
    nameFr: 'Chlore',
    nameAr: 'الكلور',
    period: 3,
    group: 7,
    shells: [2, 8, 7],
    valence: 7,
    familyFr: 'Halogène',
    familyAr: 'هالوجين',
    ionFr: 'Cl⁻',
    ionAr: 'Cl⁻',
    color: '#22c55e',
    hex: 0x22c55e,
  },
  18: {
    z: 18,
    symbol: 'Ar',
    nameFr: 'Argon',
    nameAr: 'الأرغون',
    period: 3,
    group: 8,
    shells: [2, 8, 8],
    valence: 8,
    familyFr: 'Gaz noble',
    familyAr: 'غاز نادر (نبيل)',
    ionFr: 'Aucun (stable, octet)',
    ionAr: 'لا يكوّن أيوناً (مستقر)',
    color: '#a855f7',
    hex: 0xa855f7,
  },
};

export function formatShellStructure(shells: [number, number, number]): string {
  const parts: string[] = [];
  if (shells[0] > 0) parts.push(`(K)^${shells[0]}`);
  if (shells[1] > 0) parts.push(`(L)^${shells[1]}`);
  if (shells[2] > 0) parts.push(`(M)^${shells[2]}`);
  return parts.join(' ');
}

const IC_SAT_MA = 120; // mA
const VCC_TRANSISTOR = 12; // V
const UBE_THRESHOLD = 0.6; // V
const VSAT_OPAMP = 15; // V

const HYDRO_PLANTS: Record<
  number,
  {
    nameFr: string;
    nameAr: string;
    oilNameFr: string;
    oilNameAr: string;
    density: number; // g/mL (< 1 => floats on water)
    oilRatio: number; // mL essential oil per 100 mL distillate
    colorHex: number;
  }
> = {
  0: {
    nameFr: "Fleur d'oranger",
    nameAr: 'زهر البرتقال',
    oilNameFr: 'Essence de néroli',
    oilNameAr: 'زيت النيرولي العطري',
    density: 0.87,
    oilRatio: 5.5,
    colorHex: 0xf59e0b,
  },
  1: {
    nameFr: 'Lavande',
    nameAr: 'الخزامى',
    oilNameFr: 'Huile essentielle de lavande',
    oilNameAr: 'الزيت العطري للخزامى',
    density: 0.88,
    oilRatio: 8.2,
    colorHex: 0xa855f7,
  },
};

export const WAVE6_TC_LABS: LabDefinition[] = [
  // =========================================================================
  // 1. LE TRANSISTOR (COMMUTATION & AMPLIFICATION) — TC S2
  // =========================================================================
  {
    id: 'transistor-switch-amp',
    curriculumId: 'tc-phys-transistor',
    batch: 1,
    cycle: 'Lycée',
    levels: ['TC'],
    streams: ['TCS', 'TCT'],
    semester: 'S2',
    domain: 'Électricité',
    priority: 'P2',
    mode: 'Hybride',
    status: 'to-verify',
    title: {
      fr: 'Le transistor NPN : commutation et amplification',
      ar: 'الترانزستور NPN: التبديل وتضخيم التيار',
    },
    subtitle: {
      fr: 'Régimes bloqué, linéaire (I_C = β·I_B) et saturé (I_C,sat = 120 mA)',
      ar: 'أنظمة الاشتغال: المحجوز، الخطي (I_C = β·I_B) والمشبع (I_C,sat = 120 mA)',
    },
    hypothesis: {
      fr: 'Un faible courant de base I_B commande un courant collecteur I_C beaucoup plus intense dès que U_BE ≥ 0,6 V, jusqu’à la saturation I_C,sat = 120 mA.',
      ar: 'يتحكم تيار قاعدة ضعيف I_B في تيار مجمع I_C أكبر بكثير بمجرد بلوغ U_BE ≥ 0,6 V إلى غاية التشبع I_C,sat = 120 mA.',
    },
    equations: [
      'I_E = I_B + I_C',
      'Bloqué : U_BE < 0,6 V ⇒ I_B = 0, I_C = 0',
      'Linéaire : I_C = β · I_B  (0 < I_C < I_C,sat)',
      'Saturé : β · I_B ≥ I_C,sat ⇒ I_C = 120 mA, U_CE ≈ 0,2 V',
    ],
    assumptions: {
      fr: 'Transistor bipolaire NPN au silicium (tension de seuil U_BE,s = 0,6 V), alimenté sous V_CC = 12 V avec résistance de charge telle que I_C,sat = 120 mA.',
      ar: 'ترانزستور ثنائي القطب NPN من السيليسيوم (توتر العتبة U_BE,s = 0,6 V)، مغذى تحت V_CC = 12 V بتيار تشبع I_C,sat = 120 mA.',
    },
    params: [
      {
        key: 'uBE',
        label: { fr: 'Tension base-émetteur U_BE', ar: 'التوتر قاعدة-باعث U_BE' },
        symbol: 'U_BE',
        unit: 'V',
        min: 0,
        max: 1.2,
        step: 0.05,
        defaultValue: 0.7,
      },
      {
        key: 'iB',
        label: { fr: 'Courant de base I_B', ar: 'تيار القاعدة I_B' },
        symbol: 'I_B',
        unit: 'mA',
        min: 0,
        max: 2.0,
        step: 0.05,
        defaultValue: 0.4,
      },
      {
        key: 'beta',
        label: { fr: 'Gain en courant β', ar: 'معامل التضخيم β' },
        symbol: 'β',
        unit: '',
        min: 50,
        max: 200,
        step: 10,
        defaultValue: 100,
      },
    ],
    scenarios: [
      {
        id: 'blocked',
        label: { fr: 'Régime bloqué (Interrupteur ouvert)', ar: 'النظام المحجوز (قاطع مفتوح)' },
        description: {
          fr: 'Avec U_BE = 0,4 V < 0,6 V, la jonction base-émetteur est bloquée : I_C = 0 mA et la lampe reste éteinte.',
          ar: 'عند U_BE = 0,4 V < 0,6 V تكون الوصلة محجوزة: I_C = 0 mA والمصباح منطفئ.',
        },
        params: { uBE: 0.4, iB: 0.4, beta: 100 },
      },
      {
        id: 'linear-amp',
        label: { fr: 'Régime linéaire (Amplificateur)', ar: 'النظام الخطي (مضخم للتيار)' },
        description: {
          fr: 'Avec U_BE = 0,7 V, I_B = 0,4 mA et β = 100, on obtient I_C = 40 mA : le transistor amplifie linéairement.',
          ar: 'عند U_BE = 0,7 V و I_B = 0,4 mA و β = 100 نحصل على I_C = 40 mA (تضخيم خطي).',
        },
        params: { uBE: 0.7, iB: 0.4, beta: 100 },
      },
      {
        id: 'saturated',
        label: { fr: 'Régime saturé (Interrupteur fermé)', ar: 'النظام المشبع (قاطع مغلق)' },
        description: {
          fr: 'Avec U_BE = 0,85 V, I_B = 1,5 mA et β = 100, β·I_B = 150 mA > 120 mA : I_C sature à 120 mA et la lampe brille au maximum.',
          ar: 'عند U_BE = 0,85 V و I_B = 1,5 mA يتشبع المجمع عند I_C = 120 mA ويضيء المصباح بأقصى شدة.',
        },
        params: { uBE: 0.85, iB: 1.5, beta: 100 },
      },
    ],
    compute: (params) => {
      const uBE = params.uBE ?? 0.7;
      const iB = params.iB ?? 0.4;
      const beta = params.beta ?? 100;

      const blocked = uBE < UBE_THRESHOLD;
      const iBEff = blocked ? 0 : iB;
      const iCLin = beta * iBEff;
      const saturated = !blocked && iCLin >= IC_SAT_MA;
      const iC = blocked ? 0 : Math.min(IC_SAT_MA, iCLin);
      const iE = iBEff + iC;
      const uCE = blocked
        ? VCC_TRANSISTOR
        : saturated
        ? 0.2
        : Math.max(0.2, VCC_TRANSISTOR - (iC / IC_SAT_MA) * (VCC_TRANSISTOR - 0.2));

      const regimeFr = blocked ? 'Bloqué' : saturated ? 'Saturé' : 'Linéaire';
      const regimeAr = blocked ? 'محجوز' : saturated ? 'مشبع' : 'خطي';
      const lampFr = blocked
        ? 'Éteinte'
        : saturated
        ? 'Allumée (100 %)'
        : iC < 10
        ? 'Très faible'
        : `Allumée (${Math.round((iC / IC_SAT_MA) * 100)} %)`;
      const lampAr = blocked
        ? 'منطفئ'
        : saturated
        ? 'مضيء (100 %)'
        : iC < 10
        ? 'إضاءة ضعيفة'
        : `مضيء (${Math.round((iC / IC_SAT_MA) * 100)} %)`;

      // Characteristic curve I_C(I_B)
      const curvePts = [];
      const satLinePts = [];
      for (let i = 0; i <= 40; i++) {
        const ibVal = (i / 40) * 2.0;
        const icVal = blocked ? 0 : Math.min(IC_SAT_MA, beta * ibVal);
        curvePts.push({ x: Number(ibVal.toFixed(3)), y: Number(icVal.toFixed(2)) });
        satLinePts.push({ x: Number(ibVal.toFixed(3)), y: IC_SAT_MA });
      }

      return {
        outputs: [
          {
            label: { fr: 'Régime du transistor', ar: 'نظام اشتغال الترانزستور' },
            symbol: 'État',
            value: `${regimeFr} / ${regimeAr}`,
            unit: '',
            accent: blocked ? 'rose' : saturated ? 'emerald' : 'sky',
          },
          {
            label: { fr: 'Courant collecteur', ar: 'تيار المجمع' },
            symbol: 'I_C',
            value: iC.toFixed(1),
            unit: 'mA',
            accent: 'amber',
          },
          {
            label: { fr: 'Courant émetteur', ar: 'تيار الباعث' },
            symbol: 'I_E',
            value: iE.toFixed(2),
            unit: 'mA',
            accent: 'sky',
          },
          {
            label: { fr: 'Tension U_CE / Lampe', ar: 'التوتر U_CE / المصباح' },
            symbol: 'U_CE',
            value: `${uCE.toFixed(1)} V · ${lampFr}`,
            unit: '',
            accent: saturated ? 'emerald' : 'amber',
          },
        ],
        graph: {
          title: {
            fr: `Caractéristique de transfert I_C(I_B) — β = ${beta}`,
            ar: `منحنى التحويل I_C(I_B) — β = ${beta}`,
          },
          xLabel: 'I_B (mA)',
          yLabel: 'I_C (mA)',
          xMin: 0,
          xMax: 2.0,
          yMin: 0,
          yMax: 140,
          series: [
            { label: 'I_C(I_B)', color: '#38bdf8', data: curvePts },
            { label: 'I_C,sat = 120 mA', color: '#f43f5e', data: satLinePts, dashed: true },
          ],
          markers: [
            {
              x: iBEff,
              y: iC,
              label: `(${iBEff.toFixed(2)} mA, ${iC.toFixed(1)} mA)`,
              color: saturated ? '#34d399' : '#fbbf24',
            },
          ],
        },
        statusNote: {
          fr: blocked
            ? 'Jonction base-émetteur bloquée (U_BE < 0,6 V) : le transistor se comporte comme un interrupteur ouvert.'
            : saturated
            ? `Saturation atteinte (β·I_B = ${iCLin.toFixed(0)} mA ≥ 120 mA) : interrupteur fermé (${lampFr}).`
            : `Régime amplificateur linéaire : I_C = β·I_B = ${iC.toFixed(1)} mA (${lampFr}).`,
          ar: blocked
            ? 'الوصلة قاعدة-باعث محجوزة (U_BE < 0,6 V): يتصرف الترانزستور كقاطع مفتوح.'
            : saturated
            ? `بلوغ التشبع (I_C = 120 mA): يتصرف الترانزستور كقاطع مغلق (${lampAr}).`
            : `نظام تضخيم خطي: I_C = β·I_B = ${iC.toFixed(1)} mA (${lampAr}).`,
        },
      };
    },
  },

  // =========================================================================
  // 2. AMPLIFICATEUR OPÉRATIONNEL (NON-INVERSEUR) — TC S2
  // =========================================================================
  {
    id: 'op-amp-amplifier',
    curriculumId: 'tc-phys-amplificateur-operationnel',
    batch: 1,
    cycle: 'Lycée',
    levels: ['TC'],
    streams: ['TCS', 'TCT'],
    semester: 'S2',
    domain: 'Électricité',
    priority: 'P2',
    mode: 'Hybride',
    status: 'to-verify',
    title: {
      fr: 'Amplificateur opérationnel (montage non inverseur)',
      ar: 'المضخم العملياتي (التركيب غير العاكس)',
    },
    subtitle: {
      fr: 'Gain A_v = 1 + R₂/R₁, contre-réaction linéaire et saturation ±15 V',
      ar: 'الكسب A_v = 1 + R₂/R₁، النظام الخطي وحدود التشبع ±15 V',
    },
    hypothesis: {
      fr: 'Un AOP idéal monté avec contre-réaction sur l’entrée inverseuse E⁻ amplifie la tension d’entrée selon U_s = (1 + R₂/R₁)·U_e tant que |U_s| < 15 V.',
      ar: 'يضخم المضخم العملياتي المثالي ذو التغذية العكسية على المدخل العاكس E⁻ توتر الدخول وفق U_s = (1 + R₂/R₁)·U_e ما دام |U_s| < 15 V.',
    },
    equations: [
      'A_v = 1 + R₂ / R₁',
      'U_s = A_v · U_e   (si |A_v · U_e| < V_sat = 15 V)',
      'U_s = ±15 V   (régime de saturation)',
      'ε = V⁺ − V⁻ = 0 V   (en régime linéaire idéal)',
    ],
    assumptions: {
      fr: 'Amplificateur opérationnel idéal (i⁺ = i⁻ = 0) alimenté par deux sources symétriques ±V_CC = ±15 V (V_sat = 15 V).',
      ar: 'مضخم عملياتي مثالي (i⁺ = i⁻ = 0) مغذى بتغذية متماثلة ±V_CC = ±15 V (توتر التشبع V_sat = 15 V).',
    },
    params: [
      {
        key: 'uE',
        label: { fr: 'Tension d’entrée U_e', ar: 'توتر الدخول U_e' },
        symbol: 'U_e',
        unit: 'V',
        min: -5,
        max: 5,
        step: 0.25,
        defaultValue: 2,
      },
      {
        key: 'r1',
        label: { fr: 'Résistance R₁', ar: 'المقاومة R₁' },
        symbol: 'R₁',
        unit: 'kΩ',
        min: 1,
        max: 10,
        step: 0.5,
        defaultValue: 2,
      },
      {
        key: 'r2',
        label: { fr: 'Résistance R₂', ar: 'المقاومة R₂' },
        symbol: 'R₂',
        unit: 'kΩ',
        min: 1,
        max: 20,
        step: 1,
        defaultValue: 6,
      },
    ],
    scenarios: [
      {
        id: 'linear-x4',
        label: { fr: 'Gain A_v = 4 (Régime linéaire)', ar: 'كسب A_v = 4 (نظام خطي)' },
        description: {
          fr: 'Avec R₁ = 2 kΩ, R₂ = 6 kΩ et U_e = 2 V, le gain vaut 4 et U_s = +8,0 V sans saturation.',
          ar: 'مع R₁ = 2 kΩ و R₂ = 6 kΩ و U_e = 2 V يساوي الكسب 4 و U_s = +8,0 V دون تشبع.',
        },
        params: { uE: 2, r1: 2, r2: 6 },
      },
      {
        id: 'sat-pos',
        label: { fr: 'Saturation positive (+15 V)', ar: 'تشبع موجب (+15 V)' },
        description: {
          fr: 'Avec U_e = 4 V et A_v = 6 (R₁ = 2 kΩ, R₂ = 10 kΩ), A_v·U_e = 24 V dépasse +15 V : la sortie écrête à +15 V.',
          ar: 'عند U_e = 4 V و A_v = 6 يتجاوز التوتر النظري +15 V فيتوقف التوتر عند +15 V.',
        },
        params: { uE: 4, r1: 2, r2: 10 },
      },
      {
        id: 'sat-neg',
        label: { fr: 'Saturation négative (−15 V)', ar: 'تشبع سالب (−15 V)' },
        description: {
          fr: 'Avec U_e = −3,5 V et A_v = 6, la sortie sature au rail négatif −15 V.',
          ar: 'عند U_e = −3,5 V و A_v = 6 يتشبع الخروج عند القيمة السالبة −15 V.',
        },
        params: { uE: -3.5, r1: 2, r2: 10 },
      },
    ],
    compute: (params) => {
      const uE = params.uE ?? 2;
      const r1 = Math.max(0.5, params.r1 ?? 2);
      const r2 = Math.max(0.5, params.r2 ?? 6);

      const av = 1 + r2 / r1;
      const uSLin = av * uE;
      const uS = Math.max(-VSAT_OPAMP, Math.min(VSAT_OPAMP, uSLin));
      const satPos = uSLin >= VSAT_OPAMP;
      const satNeg = uSLin <= -VSAT_OPAMP;
      const isSat = satPos || satNeg;
      const vMinus = uS * (r1 / (r1 + r2));
      const epsilon = isSat ? uE - vMinus : 0;

      const transferPts = [];
      const railPosPts = [];
      const railNegPts = [];
      for (let i = 0; i <= 50; i++) {
        const ueVal = -5 + (i / 50) * 10;
        const usVal = Math.max(-VSAT_OPAMP, Math.min(VSAT_OPAMP, av * ueVal));
        transferPts.push({ x: Number(ueVal.toFixed(2)), y: Number(usVal.toFixed(2)) });
        railPosPts.push({ x: Number(ueVal.toFixed(2)), y: VSAT_OPAMP });
        railNegPts.push({ x: Number(ueVal.toFixed(2)), y: -VSAT_OPAMP });
      }

      return {
        outputs: [
          {
            label: { fr: 'Gain non inverseur', ar: 'الكسب غير العاكس' },
            symbol: 'A_v',
            value: av.toFixed(2),
            unit: '',
            accent: 'sky',
          },
          {
            label: { fr: 'Tension de sortie', ar: 'توتر الخروج' },
            symbol: 'U_s',
            value: (uS >= 0 ? '+' : '') + uS.toFixed(2),
            unit: 'V',
            accent: isSat ? 'rose' : 'emerald',
          },
          {
            label: { fr: 'État / Régime AOP', ar: 'نظام اشتغال المضخم' },
            symbol: 'Régime',
            value: satPos ? 'Saturé (+V_sat)' : satNeg ? 'Saturé (−V_sat)' : 'Linéaire',
            unit: '',
            accent: isSat ? 'rose' : 'emerald',
          },
          {
            label: { fr: 'Tension différentielle', ar: 'التوتر التفاضلي' },
            symbol: 'ε',
            value: epsilon.toFixed(2),
            unit: 'V',
            accent: 'amber',
          },
        ],
        graph: {
          title: {
            fr: `Caractéristique de transfert U_s(U_e) — A_v = ${av.toFixed(2)}`,
            ar: `منحنى التحويل U_s(U_e) — A_v = ${av.toFixed(2)}`,
          },
          xLabel: 'U_e (V)',
          yLabel: 'U_s (V)',
          xMin: -5,
          xMax: 5,
          yMin: -18,
          yMax: 18,
          series: [
            { label: 'U_s(U_e)', color: '#38bdf8', data: transferPts },
            { label: '+V_sat (+15 V)', color: '#f43f5e', data: railPosPts, dashed: true },
            { label: '−V_sat (−15 V)', color: '#fb923c', data: railNegPts, dashed: true },
          ],
          markers: [
            {
              x: uE,
              y: uS,
              label: `(${uE.toFixed(2)} V, ${uS.toFixed(1)} V)`,
              color: isSat ? '#f43f5e' : '#34d399',
            },
          ],
        },
        statusNote: {
          fr: isSat
            ? `Écrêtage ! A_v·U_e = ${uSLin.toFixed(1)} V dépasse ±15 V : l’AOP sature à ${uS > 0 ? '+15' : '−15'} V.`
            : `Régime linéaire (ε = 0 V) : U_s = (1 + ${r2}/${r1}) × ${uE.toFixed(2)} = ${uS.toFixed(2)} V.`,
          ar: isSat
            ? `تشبع! القيمة النظرية ${uSLin.toFixed(1)} V تتجاوز ±15 V فيستقر الخروج عند ${uS > 0 ? '+15' : '−15'} V.`
            : `نظام خطي (ε = 0 V): توتر الخروج U_s = ${uS.toFixed(2)} V بكسب A_v = ${av.toFixed(2)}.`,
        },
      };
    },
  },

  // =========================================================================
  // 3. EXTRACTION PAR HYDRODISTILLATION & DÉCANTATION — TC S1
  // =========================================================================
  {
    id: 'extraction-hydrodistillation',
    curriculumId: 'tc-chim-extraction-separation-identification',
    batch: 4,
    cycle: 'Lycée',
    levels: ['TC'],
    streams: ['TCS', 'TCT'],
    semester: 'S1',
    domain: 'Chimie',
    priority: 'P1',
    mode: 'Hybride',
    status: 'verified',
    title: {
      fr: 'Extraction par hydrodistillation et décantation',
      ar: 'الاستخراج بالتقطير المائي والتصفيق',
    },
    subtitle: {
      fr: 'Entraînement à la vapeur, réfrigérant à eau et séparation des phases à l’ampoule à décanter',
      ar: 'الجرف بالبخار، المبرد المائي وفصل الطورين في حباب التصفيق',
    },
    hypothesis: {
      fr: 'À ébullition (≈ 100 °C) avec une circulation d’eau froide active dans le réfrigérant, la vapeur entraîne l’huile essentielle qui se condense et surnage au-dessus de l’eau florale.',
      ar: 'عند الغليان (≈ 100 °C) مع تشغيل ماء التبريد في المبرد، يجرف بخار الماء الزيت العطري الذي يتكاثف ويطفو فوق الماء العطري.',
    },
    equations: [
      'Entraînement à la vapeur : Eau + Plante —(Δ, ~100 °C)→ Vapeur(H₂O + HE)',
      'Condensation (réfrigérant) : Vapeur → Distillat biphasique',
      'Décantation : ρ(HE) ≈ 0,87 g/mL < ρ(eau) = 1,00 g/mL ⇒ Phase organique au-dessus',
    ],
    assumptions: {
      fr: 'Distillation à pression atmosphérique (1 atm) sur une durée nominale de 30 min ; l’huile essentielle est non miscible à l’eau et moins dense que l’eau.',
      ar: 'تقطير تحت الضغط الجوي العادي خلال 30 دقيقة؛ الزيت العطري غير قابل للامتزاج بالماء وأقل كثافة منه.',
    },
    params: [
      {
        key: 'heaterTemp',
        label: { fr: 'Température chauffe-ballon', ar: 'درجة حرارة المسخن' },
        symbol: 'T',
        unit: '°C',
        min: 40,
        max: 110,
        step: 5,
        defaultValue: 100,
      },
      {
        key: 'coolingWater',
        label: { fr: 'Circulation eau froide', ar: 'دوران ماء التبريد' },
        symbol: 'Eau',
        unit: '',
        min: 0,
        max: 1,
        step: 1,
        defaultValue: 1,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Coupée (OFF)', ar: 'مقطوع (OFF)' } },
          { value: 1, label: { fr: 'Active (ON)', ar: 'مفعّل (ON)' } },
        ],
      },
      {
        key: 'plant',
        label: { fr: 'Plante aromatique', ar: 'النبتة العطرية' },
        symbol: 'Plante',
        unit: '',
        min: 0,
        max: 1,
        step: 1,
        defaultValue: 0,
        type: 'select',
        options: [
          { value: 0, label: { fr: "Fleur d'oranger (Néroli)", ar: 'زهر البرتقال (النيرولي)' } },
          { value: 1, label: { fr: 'Lavande (Linalol)', ar: 'الخزامى (اللينالول)' } },
        ],
      },
    ],
    scenarios: [
      {
        id: 'neroli-optimal',
        label: { fr: "Hydrodistillation fleur d'oranger (100 °C)", ar: 'تقطير زهر البرتقال (100 °C)' },
        description: {
          fr: 'Chauffage à 100 °C avec eau de refroidissement active : condensation efficace et séparation nette du néroli.',
          ar: 'تسخين عند 100 °C مع تشغيل ماء التبريد: تكاثف فعال وفصل واضح لزيت النيرولي.',
        },
        params: { heaterTemp: 100, coolingWater: 1, plant: 0 },
      },
      {
        id: 'lavender-high',
        label: { fr: 'Lavande à rendement optimal', ar: 'الخزامى بأفضل مردود' },
        description: {
          fr: 'La lavande riche en essence fournit un volume d’huile essentielle plus important flottant sur l’hydrolat.',
          ar: 'توفر الخزامى حجماً أكبر من الزيت العطري الطافي فوق الماء المقطر.',
        },
        params: { heaterTemp: 100, coolingWater: 1, plant: 1 },
      },
      {
        id: 'no-cooling',
        label: { fr: 'Erreur : eau froide coupée', ar: 'خطأ تجريبي: قطع ماء التبريد' },
        description: {
          fr: 'Sans eau froide dans le réfrigérant, la vapeur s’échappe et le rendement de condensation chute fortement.',
          ar: 'بدون ماء بارد في المبرد يتسرب البخار وتنخفض فعالية التكاثف بشكل حاد.',
        },
        params: { heaterTemp: 100, coolingWater: 0, plant: 0 },
      },
    ],
    compute: (params) => {
      const temp = params.heaterTemp ?? 100;
      const cooling = Math.round(params.coolingWater ?? 1) === 1;
      const plantIdx = Math.round(params.plant ?? 0);
      const plant = HYDRO_PLANTS[plantIdx] ?? HYDRO_PLANTS[0];

      // Vapor generation factor (0 below 80°C, ramps 80..100°C, saturates near 105°C)
      const boilFactor =
        temp < 80 ? 0 : Math.min(1.08, Math.pow((temp - 80) / 20, 1.35));
      const condEff = temp < 80 ? 0 : cooling ? (temp > 105 ? 0.88 : 0.94) : 0.14;
      const totalDistillateMl = Number((46 * boilFactor * condEff).toFixed(1));
      const oilYieldMl = Number(((totalDistillateMl * plant.oilRatio) / 100).toFixed(2));

      // Graph V(t) from t = 0 to 30 min (S-shaped induction then steady flow)
      const distPts = [];
      const oilScaledPts = [];
      for (let i = 0; i <= 30; i++) {
        const frac = i < 4 ? 0 : Math.min(1, (i - 4) / 26);
        const vDist = totalDistillateMl * frac;
        const vOil10 = oilYieldMl * 10 * frac;
        distPts.push({ x: i, y: Number(vDist.toFixed(2)) });
        oilScaledPts.push({ x: i, y: Number(vOil10.toFixed(2)) });
      }

      const phaseFr =
        totalDistillateMl < 2
          ? 'Aucune collecte (T < 85 °C)'
          : `Phase sup. : ${plant.oilNameFr} (ρ=${plant.density})`;
      const phaseAr =
        totalDistillateMl < 2
          ? 'لا يوجد تقطير بعد'
          : `الطور العلوي: ${plant.oilNameAr}`;

      return {
        outputs: [
          {
            label: { fr: 'Efficacité de condensation', ar: 'مردود التكاثف' },
            symbol: 'η_cond',
            value: Math.round(condEff * 100).toString(),
            unit: '%',
            accent: cooling && temp >= 90 ? 'emerald' : 'rose',
          },
          {
            label: { fr: 'Volume distillat (30 min)', ar: 'حجم المقطر (30 min)' },
            symbol: 'V_dist',
            value: totalDistillateMl.toFixed(1),
            unit: 'mL',
            accent: 'sky',
          },
          {
            label: { fr: 'Huile essentielle extraite', ar: 'الزيت العطري المستخرج' },
            symbol: 'V_HE',
            value: oilYieldMl.toFixed(2),
            unit: 'mL',
            accent: 'amber',
          },
          {
            label: { fr: 'Décantation (Ampoule)', ar: 'التصفيق (حباب التصفيق)' },
            symbol: 'Phases',
            value: phaseFr,
            unit: '',
            accent: totalDistillateMl >= 2 ? 'emerald' : 'rose',
          },
        ],
        graph: {
          title: {
            fr: `Volume de distillat collecté V(t) — ${plant.nameFr}`,
            ar: `حجم المقطر المجمّع V(t) — ${plant.nameAr}`,
          },
          xLabel: 't (min)',
          yLabel: 'V (mL)',
          xMin: 0,
          xMax: 30,
          yMin: 0,
          yMax: 55,
          series: [
            { label: 'Distillat total (mL)', color: '#38bdf8', data: distPts },
            { label: 'Huile ess. ×10 (mL)', color: '#f59e0b', data: oilScaledPts },
          ],
        },
        statusNote: {
          fr:
            temp < 85
              ? 'Température insuffisante : porte le chauffe-ballon vers 95–100 °C pour vaporiser l’eau.'
              : !cooling
              ? 'Attention ! Eau froide coupée : la vapeur s’échappe sans se condenser dans le réfrigérant.'
              : `Hydrodistillation optimale (${plant.nameFr}) : ${oilYieldMl.toFixed(2)} mL d’huile essentielle flottent sur l’hydrolat.`,
          ar:
            temp < 85
              ? 'درجة الحرارة غير كافية للغليان: ارفع الحرارة نحو 95–100 °C.'
              : !cooling
              ? 'تنبيه! ماء التبريد مقطوع مما يؤدي إلى ضياع البخار وانخفاض المردود.'
              : `${phaseAr} — تم استخراج ${oilYieldMl.toFixed(2)} mL من الزيت العطري.`,
        },
      };
    },
  },

  // =========================================================================
  // 4. CLASSIFICATION PÉRIODIQUE DES ÉLÉMENTS (Z = 1..18) — TC S1
  // =========================================================================
  {
    id: 'periodic-table-3d',
    curriculumId: 'tc-chim-classification-periodique',
    batch: 4,
    cycle: 'Lycée',
    levels: ['TC'],
    streams: ['TCS', 'TCT'],
    semester: 'S1',
    domain: 'Chimie',
    priority: 'P2',
    mode: 'Hybride',
    status: 'verified',
    title: {
      fr: 'Classification périodique des éléments (Z = 1 à 18)',
      ar: 'الترتيب الدوري للعناصر الكيميائية (Z = 1 إلى 18)',
    },
    subtitle: {
      fr: 'Couches K, L, M, périodes, groupes, électrons de valence et formation des ions',
      ar: 'الطبقات K و L و M، الدورات والمجموعات، إلكترونات التكافؤ وتكوّن الأيونات',
    },
    hypothesis: {
      fr: 'La position d’un élément (ligne = nombre de couches occupées, colonne = électrons de valence) détermine sa famille chimique et l’ion monoatomique stable qu’il forme.',
      ar: 'يحدد موقع العنصر (الدورة = عدد الطبقات المملوءة، المجموعة = عدد إلكترونات التكافؤ) عائلته الكيميائية والأيون المستقر الذي يكوّنه.',
    },
    equations: [
      'Couches : K (max 2 e⁻), L (max 8 e⁻), M (max 8 e⁻)',
      'Période (ligne) = nombre de couches électroniques occupées',
      'Groupe (colonne 1..8) = nombre d’électrons de valence (sauf He en col. 8)',
      'Règle du duet (K²) et de l’octet (L⁸ ou M⁸) ⇒ prédiction de l’ion stable',
    ],
    assumptions: {
      fr: 'Classification périodique simplifiée officielle du Tronc Commun couvrant les 18 premiers éléments (de l’hydrogène Z = 1 à l’argon Z = 18).',
      ar: 'الجدول الدوري المبسط الرسمي للجذع المشترك للعناصر الثمانية عشر الأولى (من الهيدروجين Z = 1 إلى الأرغون Z = 18).',
    },
    params: [
      {
        key: 'atomicZ',
        label: { fr: 'Numéro atomique Z', ar: 'العدد الذري Z' },
        symbol: 'Z',
        unit: '',
        min: 1,
        max: 18,
        step: 1,
        defaultValue: 11,
      },
    ],
    scenarios: [
      {
        id: 'sodium',
        label: { fr: 'Sodium Na (Z = 11, Alcalin)', ar: 'الصوديوم Na (Z = 11، قلوي)' },
        description: {
          fr: 'Na : (K)² (L)⁸ (M)¹, période 3, groupe 1 (1 électron de valence) → perd 1 e⁻ pour former Na⁺.',
          ar: 'الصوديوم (K)² (L)⁸ (M)¹: الدورة 3، المجموعة 1 → يفقد إلكتروناً واحداً ليعطي Na⁺.',
        },
        params: { atomicZ: 11 },
      },
      {
        id: 'chlorine',
        label: { fr: 'Chlore Cl (Z = 17, Halogène)', ar: 'الكلور Cl (Z = 17، هالوجين)' },
        description: {
          fr: 'Cl : (K)² (L)⁸ (M)⁷, période 3, groupe 7 (7 électrons de valence) → gagne 1 e⁻ pour former Cl⁻.',
          ar: 'الكلور (K)² (L)⁸ (M)⁷: الدورة 3، المجموعة 7 → يكتسب إلكتروناً ليعطي Cl⁻.',
        },
        params: { atomicZ: 17 },
      },
      {
        id: 'neon',
        label: { fr: 'Néon Ne (Z = 10, Gaz noble)', ar: 'النيون Ne (Z = 10، غاز نادر)' },
        description: {
          fr: 'Ne : (K)² (L)⁸, couche externe saturée (octet) : chimiquement inerte, ne forme pas d’ion.',
          ar: 'النيون (K)² (L)⁸: طبقة خارجية مشبعة بثمانية إلكترونات، مستقر كيميائياً.',
        },
        params: { atomicZ: 10 },
      },
    ],
    compute: (params) => {
      const z = Math.max(1, Math.min(18, Math.round(params.atomicZ ?? 11)));
      const el = PERIODIC_ELEMENTS_18[z];
      const struct = formatShellStructure(el.shells);

      // Periodic sawtooth: valence electrons vs Z (1..18)
      const sawtoothPts = [];
      for (let zi = 1; zi <= 18; zi++) {
        sawtoothPts.push({ x: zi, y: PERIODIC_ELEMENTS_18[zi].valence });
      }

      return {
        outputs: [
          {
            label: { fr: 'Élément & Famille', ar: 'العنصر والعائلة' },
            symbol: el.symbol,
            value: `${el.nameFr} (${el.familyFr})`,
            unit: '',
            accent: 'sky',
          },
          {
            label: { fr: 'Structure électronique', ar: 'البنية الإلكترونية' },
            symbol: 'KLM',
            value: struct,
            unit: '',
            accent: 'amber',
          },
          {
            label: { fr: 'Période / Groupe', ar: 'الدورة / المجموعة' },
            symbol: 'P / G',
            value: `Période ${el.period} · Groupe ${el.group}`,
            unit: `(${el.valence} e⁻ val.)`,
            accent: 'emerald',
          },
          {
            label: { fr: 'Ion stable formé', ar: 'الأيون المستقر' },
            symbol: 'Ion',
            value: el.ionFr,
            unit: '',
            accent: el.group === 8 ? 'sky' : 'rose',
          },
        ],
        graph: {
          title: {
            fr: 'Périodicité des électrons de valence en fonction de Z',
            ar: 'دورية إلكترونات التكافؤ بدلالة العدد الذري Z',
          },
          xLabel: 'Z',
          yLabel: 'Électrons de valence',
          xMin: 1,
          xMax: 18,
          yMin: 0,
          yMax: 9,
          series: [{ label: 'n_val(Z)', color: '#38bdf8', data: sawtoothPts }],
          markers: [
            {
              x: z,
              y: el.valence,
              label: `${el.symbol} (Z=${z}, ${el.valence} e⁻)`,
              color: el.color,
            },
          ],
        },
        statusNote: {
          fr: `${el.symbol} (Z = ${z}) : ${struct} → Période ${el.period}, Groupe ${el.group} (${el.familyFr}), ion : ${el.ionFr}.`,
          ar: `${el.symbol} (Z = ${z}): البنية ${struct} ← الدورة ${el.period}، المجموعة ${el.group} (${el.familyAr})، الأيون: ${el.ionAr}.`,
        },
      };
    },
  },

  // =========================================================================
  // 5. BILAN DE MATIÈRE & TABLEAU D'AVANCEMENT — TC S2
  // =========================================================================
  {
    id: 'chemical-stoichiometry-bilan',
    curriculumId: 'tc-chim-transformation-bilan-matiere',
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
      fr: 'Transformation chimique et bilan de matière',
      ar: 'نمذجة التحول الكيميائي وحصيلة المادة',
    },
    subtitle: {
      fr: 'Combustion du méthane CH₄ + 2 O₂ → CO₂ + 2 H₂O : avancement x_max et réactif limitant',
      ar: 'احتراق الميثان CH₄ + 2 O₂ → CO₂ + 2 H₂O: التقدم الأقصى x_max والمتفاعل المحد',
    },
    hypothesis: {
      fr: 'L’avancement maximal x_max = min(n₀(CH₄), n₀(O₂)/2) fixe le réactif limitant et les quantités finales de toutes les espèces.',
      ar: 'يحدد التقدم الأقصى x_max = min(n₀(CH₄), n₀(O₂)/2) المتفاعل المحد وكميات المادة النهائية لجميع الأنواع الكيميائية.',
    },
    equations: [
      'CH₄(g) + 2 O₂(g) → CO₂(g) + 2 H₂O(g)',
      'x_max = min( n₀(CH₄) , n₀(O₂) / 2 )',
      'n(CH₄) = n₀(CH₄) − x   ;   n(O₂) = n₀(O₂) − 2x',
      'n(CO₂) = x   ;   n(H₂O) = 2x',
    ],
    assumptions: {
      fr: 'Transformation chimique supposée totale ; absence initiale de produits (n₀(CO₂) = n₀(H₂O) = 0 mol).',
      ar: 'التحول الكيميائي كلي، مع غياب النواتج في الحالة البدئية (n₀(CO₂) = n₀(H₂O) = 0 mol).',
    },
    params: [
      {
        key: 'nA',
        label: { fr: 'Quantité initiale n₀(CH₄)', ar: 'الكمية البدئية n₀(CH₄)' },
        symbol: 'n₀(CH₄)',
        unit: 'mol',
        min: 0.5,
        max: 5.0,
        step: 0.25,
        defaultValue: 2.0,
      },
      {
        key: 'nB',
        label: { fr: 'Quantité initiale n₀(O₂)', ar: 'الكمية البدئية n₀(O₂)' },
        symbol: 'n₀(O₂)',
        unit: 'mol',
        min: 0.5,
        max: 8.0,
        step: 0.25,
        defaultValue: 3.0,
      },
    ],
    scenarios: [
      {
        id: 'o2-limiting',
        label: { fr: 'O₂ limitant (2 mol CH₄, 3 mol O₂)', ar: 'O₂ متفاعل محد (2 mol CH₄ و 3 mol O₂)' },
        description: {
          fr: 'x_max = 1,5 mol : tout O₂ disparaît, il reste 0,5 mol de CH₄ et il se forme 1,5 mol de CO₂ et 3,0 mol de H₂O.',
          ar: 'x_max = 1,5 mol: يختفي O₂ كلياً ويبقى 0,5 mol من CH₄ ويتكون 1,5 mol من CO₂ و 3,0 mol من H₂O.',
        },
        params: { nA: 2.0, nB: 3.0 },
      },
      {
        id: 'stoich-mix',
        label: { fr: 'Mélange stœchiométrique (2 mol CH₄, 4 mol O₂)', ar: 'خليط ستوكيومتري (2 mol CH₄ و 4 mol O₂)' },
        description: {
          fr: 'n₀(CH₄)/1 = n₀(O₂)/2 = 2,0 mol : les deux réactifs sont entièrement consommés simultanément.',
          ar: 'n₀(CH₄)/1 = n₀(O₂)/2 = 2,0 mol: يستهلك المتفاعلان معاً بالكامل عند الحالة النهائية.',
        },
        params: { nA: 2.0, nB: 4.0 },
      },
      {
        id: 'ch4-limiting',
        label: { fr: 'CH₄ limitant (1,5 mol CH₄, 6 mol O₂)', ar: 'CH₄ متفاعل محد (1,5 mol CH₄ و 6 mol O₂)' },
        description: {
          fr: 'x_max = 1,5 mol : CH₄ est épuisé en premier, il reste 3,0 mol de O₂ en excès.',
          ar: 'x_max = 1,5 mol: ينفد CH₄ أولاً ويبقى 3,0 mol من O₂ بوفرة.',
        },
        params: { nA: 1.5, nB: 6.0 },
      },
    ],
    compute: (params) => {
      const nA = params.nA ?? 2.0;
      const nB = params.nB ?? 3.0;
      const xMax = Math.min(nA, nB / 2);

      const isStoich = Math.abs(nA - nB / 2) < 1e-6;
      const limFr = isStoich
        ? 'Mélange stœchiométrique'
        : nA < nB / 2
        ? 'CH₄ (Méthane)'
        : 'O₂ (Dioxygène)';
      const limAr = isStoich
        ? 'خليط ستوكيومتري'
        : nA < nB / 2
        ? 'CH₄ (الميثان)'
        : 'O₂ (ثنائي الأكسجين)';

      const nfCH4 = Math.max(0, nA - xMax);
      const nfO2 = Math.max(0, nB - 2 * xMax);
      const nfCO2 = xMax;
      const nfH2O = 2 * xMax;

      const ch4Pts = [];
      const o2Pts = [];
      const co2Pts = [];
      const h2oPts = [];
      const steps = 25;
      for (let i = 0; i <= steps; i++) {
        const x = (i / steps) * xMax;
        ch4Pts.push({ x: Number(x.toFixed(3)), y: Number(Math.max(0, nA - x).toFixed(3)) });
        o2Pts.push({ x: Number(x.toFixed(3)), y: Number(Math.max(0, nB - 2 * x).toFixed(3)) });
        co2Pts.push({ x: Number(x.toFixed(3)), y: Number(x.toFixed(3)) });
        h2oPts.push({ x: Number(x.toFixed(3)), y: Number((2 * x).toFixed(3)) });
      }

      const yMax = Math.max(nA, nB, nfH2O, 2) * 1.12;

      return {
        outputs: [
          {
            label: { fr: 'Avancement maximal', ar: 'التقدم الأقصى' },
            symbol: 'x_max',
            value: xMax.toFixed(2),
            unit: 'mol',
            accent: 'emerald',
          },
          {
            label: { fr: 'Réactif limitant', ar: 'المتفاعل المحد' },
            symbol: 'Lim.',
            value: limFr,
            unit: '',
            accent: isStoich ? 'emerald' : 'rose',
          },
          {
            label: { fr: 'Réactifs finaux (CH₄ / O₂)', ar: 'المتفاعلات النهائية' },
            symbol: 'n_f(R)',
            value: `${nfCH4.toFixed(2)} / ${nfO2.toFixed(2)}`,
            unit: 'mol',
            accent: 'amber',
          },
          {
            label: { fr: 'Produits finaux (CO₂ / H₂O)', ar: 'النواتج النهائية' },
            symbol: 'n_f(P)',
            value: `${nfCO2.toFixed(2)} / ${nfH2O.toFixed(2)}`,
            unit: 'mol',
            accent: 'sky',
          },
        ],
        graph: {
          title: {
            fr: 'Évolution des quantités de matière n(x) jusqu’à x_max',
            ar: 'تطور كميات المادة n(x) إلى غاية x_max',
          },
          xLabel: 'x (mol)',
          yLabel: 'n (mol)',
          xMin: 0,
          xMax: Number(Math.max(0.5, xMax * 1.05).toFixed(2)),
          yMin: 0,
          yMax: Number(yMax.toFixed(2)),
          series: [
            { label: 'CH₄', color: '#f59e0b', data: ch4Pts },
            { label: 'O₂', color: '#f43f5e', data: o2Pts },
            { label: 'CO₂', color: '#38bdf8', data: co2Pts },
            { label: 'H₂O', color: '#34d399', data: h2oPts },
          ],
          markers: [
            {
              x: xMax,
              label: `x_max = ${xMax.toFixed(2)} mol`,
              color: '#34d399',
            },
          ],
        },
        statusNote: {
          fr: `Bilan final (x_max = ${xMax.toFixed(2)} mol) : ${limFr} — CH₄ : ${nfCH4.toFixed(2)}, O₂ : ${nfO2.toFixed(2)}, CO₂ : ${nfCO2.toFixed(2)}, H₂O : ${nfH2O.toFixed(2)} mol.`,
          ar: `الحصيلة النهائية (x_max = ${xMax.toFixed(2)} mol): ${limAr} — CH₄: ${nfCH4.toFixed(2)}، O₂: ${nfO2.toFixed(2)}، CO₂: ${nfCO2.toFixed(2)}، H₂O: ${nfH2O.toFixed(2)} mol.`,
        },
      };
    },
  },
];
