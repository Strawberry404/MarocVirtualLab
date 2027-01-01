import {
  AssemblyBlueprint,
  AssemblyConnection,
  AssemblyPart,
  AssemblySlot,
} from '../types/assembly';
import { BilingualText, Domain } from '../types/lab';

// ---------------------------------------------------------------------------
// Reusable Topology & Component Helpers
// ---------------------------------------------------------------------------

interface BlueprintSeed {
  labId: string;
  domain: Domain;
  title: BilingualText;
  instruction: BilingualText;
  safetyTip: BilingualText;
  parts: AssemblyPart[];
  slots: AssemblySlot[];
  connections: AssemblyConnection[];
  successMessage: BilingualText;
}

const bp = (seed: BlueprintSeed): AssemblyBlueprint => seed;

const slot = (
  id: string,
  acceptedPartId: string,
  x: number,
  y: number,
  position3D: [number, number, number],
  label: BilingualText,
  role: BilingualText,
): AssemblySlot => ({
  id,
  acceptedPartId,
  x,
  y,
  position3D,
  label,
  role,
});

const conn = (
  id: string,
  fromSlotId: string,
  toSlotId: string,
  kind: AssemblyConnection['kind'],
  label?: BilingualText,
): AssemblyConnection => ({
  id,
  fromSlotId,
  toSlotId,
  kind,
  ...(label ? { label } : {}),
});

/** Standard 4-node series loop (Top-Left → Top-Right → Bottom-Right → Bottom-Left) */
const seriesLoop4 = (
  s1: string,
  s2: string,
  s3: string,
  s4: string,
): AssemblyConnection[] => [
  conn('c1', s1, s2, 'wire-red', { fr: 'Borne (+) → dipôle 1', ar: 'القطب (+) ← ثنائي القطب 1' }),
  conn('c2', s2, s3, 'wire-red', { fr: 'Liaison série', ar: 'ربط على التوالي' }),
  conn('c3', s3, s4, 'wire-blue', { fr: 'Liaison série', ar: 'ربط على التوالي' }),
  conn('c4', s4, s1, 'wire-black', { fr: 'Retour masse (-)', ar: 'العودة إلى القطب (-)' }),
];

/** Standard 4-node optical bench (Left → Right optical rays) */
const opticalBench4 = (
  s1: string,
  s2: string,
  s3: string,
  s4: string,
): AssemblyConnection[] => [
  conn('r1', s1, s2, 'optical-ray', { fr: 'Faisceau incident', ar: 'حزمة ضوئية واردة' }),
  conn('r2', s2, s3, 'optical-ray', { fr: 'Rayons vers le système', ar: 'أشعة نحو الجهاز البصري' }),
  conn('r3', s3, s4, 'optical-ray', { fr: 'Faisceau émergent', ar: 'حزمة ضوئية منبثقة' }),
];

/** Standard 3-node optical bench (Left → Center → Right) */
const opticalBench3 = (s1: string, s2: string, s3: string): AssemblyConnection[] => [
  conn('r1', s1, s2, 'optical-ray', { fr: 'Rayon incident', ar: 'شعاع وارد' }),
  conn('r2', s2, s3, 'optical-ray', { fr: 'Rayon émergent', ar: 'شعاع منبثق' }),
];

// ---------------------------------------------------------------------------
// ÉLECTRICITÉ (31 labs) + OPTIQUE (11 labs) = 42 Assembly Blueprints
// ---------------------------------------------------------------------------

export const ASSEMBLY_BLUEPRINTS_ELEC_OPT: Record<string, AssemblyBlueprint> = {
  // =========================================================================
  // ÉLECTRICITÉ (31)
  // =========================================================================

  'ohm-law': bp({
    labId: 'ohm-law',
    domain: 'Électricité',
    title: {
      fr: 'Montage de vérification de la loi d’Ohm (U = R·I)',
      ar: 'تركيب التحقق من قانون أوم (U = R·I)',
    },
    instruction: {
      fr: 'Assemblez le générateur réglable, le conducteur ohmique R, l’ampèremètre en série et le voltmètre en dérivation aux bornes de R.',
      ar: 'ركّب المولد القابل للضبط والموصل الأومي R والأمبيرمتر على التوالي والفولطمتر على التوازي بين مربطي R.',
    },
    safetyTip: {
      fr: 'Ne branchez jamais l’ampèremètre en dérivation : sa très faible résistance provoquerait un court-circuit.',
      ar: 'لا تركّب الأمبيرمتر أبداً على التوازي لأن مقاومته الضعيفة جداً تسبب دارة قصيرة.',
    },
    parts: [
      { id: 'gen', kind: 'generator', label: { fr: 'Générateur DC réglable', ar: 'مولد مستمر قابل للضبط' }, symbol: 'G', spec: '0–12 V' },
      { id: 'res', kind: 'resistor', label: { fr: 'Conducteur ohmique R', ar: 'موصل أومي R' }, symbol: 'R', spec: '100 Ω' },
      { id: 'amm', kind: 'ammeter', label: { fr: 'Ampèremètre (en série)', ar: 'أمبيرمتر (على التوالي)' }, symbol: 'A', spec: 'mA / A' },
      { id: 'volt', kind: 'voltmeter', label: { fr: 'Voltmètre (en dérivation)', ar: 'فولطمتر (على التوازي)' }, symbol: 'V', spec: '0–20 V' },
      {
        id: 'dist-cap',
        kind: 'capacitor',
        label: { fr: 'Condensateur polarisé', ar: 'مكثف مستقطب' },
        symbol: 'C',
        spec: '100 µF',
        isDistractor: true,
        distractorHint: {
          fr: 'Un condensateur bloque le courant continu en régime permanent : il ne sert pas à vérifier la loi d’Ohm.',
          ar: 'المكثف يمنع مرور التيار المستمر في النظام الدائم، لذا لا يُستعمل للتحقق من قانون أوم.',
        },
      },
    ],
    slots: [
      slot('s-gen', 'gen', 18, 52, [-2.6, 0, 0.2], { fr: 'Alimentation', ar: 'التغذية' }, { fr: 'Impose la tension U', ar: 'يفرض التوتر U' }),
      slot('s-amm', 'amm', 48, 22, [-0.2, 0, -1.2], { fr: 'Branche série (A)', ar: 'فرع التوالي (A)' }, { fr: 'Mesure l’intensité I', ar: 'يقيس شدة التيار I' }),
      slot('s-res', 'res', 78, 52, [2.4, 0, 0.2], { fr: 'Dipôle étudié (R)', ar: 'ثنائي القطب المدروس (R)' }, { fr: 'Conducteur ohmique', ar: 'الموصل الأومي' }),
      slot('s-volt', 'volt', 78, 80, [2.4, 0, 1.4], { fr: 'Dérivation aux bornes de R', ar: 'توازي بين مربطي R' }, { fr: 'Mesure la tension U_R', ar: 'يقيس التوتر U_R' }),
    ],
    connections: [
      conn('c1', 's-gen', 's-amm', 'wire-red', { fr: 'Borne (+) → A', ar: 'القطب (+) ← A' }),
      conn('c2', 's-amm', 's-res', 'wire-red', { fr: 'A → R', ar: 'A ← R' }),
      conn('c3', 's-res', 's-gen', 'wire-black', { fr: 'R → Borne (-)', ar: 'R ← القطب (-)' }),
      conn('c4', 's-res', 's-volt', 'wire-blue', { fr: 'Voltmètre en dérivation', ar: 'فولطمتر على التوازي' }),
    ],
    successMessage: {
      fr: 'Circuit d’Ohm prêt ! Vous pouvez tracer la caractéristique U = f(I) et vérifier la proportionnalité.',
      ar: 'دارة قانون أوم جاهزة! يمكنك رسم المميزة U = f(I) والتحقق من التناسبية.',
    },
  }),

  'dipole-rc': bp({
    labId: 'dipole-rc',
    domain: 'Électricité',
    title: {
      fr: 'Montage du dipôle RC (Charge & Décharge)',
      ar: 'تركيب ثنائي القطب RC (الشحن والتفريغ)',
    },
    instruction: {
      fr: 'Câblez le générateur E, l’interrupteur K, la résistance R, le condensateur C en série, puis reliez l’oscilloscope (VOIE 1) aux bornes de C.',
      ar: 'ركّب المولد E وقاطع التيار K والمقاومة R والمكثف C على التوالي، ثم صل راسم التذبذب (المدخل 1) بين مربطي C.',
    },
    safetyTip: {
      fr: 'Respectez la polarité du condensateur électrolytique et vérifiez la masse commune de l’oscilloscope.',
      ar: 'احترم قطبية المكثف المستقطب وتأكد من ربط هيكل راسم التذبذب بالقطب السالب.',
    },
    parts: [
      { id: 'gen', kind: 'generator', label: { fr: 'Générateur de tension E', ar: 'مولد التوتر E' }, symbol: 'E', spec: '6 V DC' },
      { id: 'sw', kind: 'switch', label: { fr: 'Interrupteur K (2 positions)', ar: 'قاطع التيار K (موضعان)' }, symbol: 'K', spec: 'Charge/Décharge' },
      { id: 'res', kind: 'resistor', label: { fr: 'Conducteur ohmique R', ar: 'موصل أومي R' }, symbol: 'R', spec: '10 kΩ' },
      { id: 'cap', kind: 'capacitor', label: { fr: 'Condensateur C', ar: 'مكثف C' }, symbol: 'C', spec: '100 µF' },
      { id: 'osc', kind: 'oscilloscope', label: { fr: 'Oscilloscope (VOIE 1)', ar: 'راسم التذبذب (المدخل 1)' }, symbol: 'Y1', spec: 'u_C(t)' },
      {
        id: 'dist-amm-par',
        kind: 'ammeter',
        label: { fr: 'Ampèremètre en dérivation', ar: 'أمبيرمتر على التوازي' },
        symbol: 'A',
        spec: 'Court-circuit !',
        isDistractor: true,
        distractorHint: {
          fr: 'Danger ! Un ampèremètre branché en dérivation court-circuite le condensateur et risque de détruire l’appareil.',
          ar: 'خطر! تركيب الأمبيرمتر على التوازي يسبب دارة قصيرة للمكثف وقد يتلف الجهاز.',
        },
      },
    ],
    slots: [
      slot('s-gen', 'gen', 16, 52, [-2.8, 0, 0.2], { fr: 'Source E', ar: 'المولد E' }, { fr: 'Échelon de tension', ar: 'رتبة توتر' }),
      slot('s-sw', 'sw', 38, 22, [-1.0, 0, -1.3], { fr: 'Commutateur K', ar: 'القاطع K' }, { fr: 'Bascule charge / décharge', ar: 'تبديل الشحن والتفريغ' }),
      slot('s-res', 'res', 64, 22, [1.0, 0, -1.3], { fr: 'Résistance R', ar: 'المقاومة R' }, { fr: 'Fixe τ = R·C', ar: 'تحدد ثابتة الزمن τ = R·C' }),
      slot('s-cap', 'cap', 82, 52, [2.6, 0, 0.2], { fr: 'Condensateur C', ar: 'المكثف C' }, { fr: 'Stocke l’énergie électrique', ar: 'يخزن الطاقة الكهربائية' }),
      slot('s-osc', 'osc', 56, 80, [0.8, 0, 1.4], { fr: 'Visualisation u_C(t)', ar: 'معاينة u_C(t)' }, { fr: 'Oscilloscope en dérivation', ar: 'راسم التذبذب على التوازي' }),
    ],
    connections: [
      conn('c1', 's-gen', 's-sw', 'wire-red', { fr: 'E(+) → K', ar: 'E(+) ← K' }),
      conn('c2', 's-sw', 's-res', 'wire-red', { fr: 'K → R', ar: 'K ← R' }),
      conn('c3', 's-res', 's-cap', 'wire-red', { fr: 'R → C', ar: 'R ← C' }),
      conn('c4', 's-cap', 's-gen', 'wire-black', { fr: 'C → Masse E(-)', ar: 'C ← الهيكل E(-)' }),
      conn('c5', 's-osc', 's-cap', 'wire-blue', { fr: 'VOIE 1 aux bornes de C', ar: 'المدخل 1 بين مربطي C' }),
    ],
    successMessage: {
      fr: 'Dipôle RC assemblé ! Observez la charge exponentielle u_C(t) et mesurez τ = R·C.',
      ar: 'تم تركيب ثنائي القطب RC! لاحظ الشحن الأسي u_C(t) وقِس ثابتة الزمن τ = R·C.',
    },
  }),

  'dipole-rl': bp({
    labId: 'dipole-rl',
    domain: 'Électricité',
    title: {
      fr: 'Montage du dipôle RL (Établissement & Rupture du courant)',
      ar: 'تركيب ثنائي القطب RL (إقامة وانعدام التيار)',
    },
    instruction: {
      fr: 'Placez le générateur E, l’interrupteur K, la bobine (L, r), la résistance R en série et l’oscilloscope aux bornes de R pour visualiser i(t).',
      ar: 'ضع المولد E والقاطع K والوشيعة (L, r) والمقاومة R على التوالي، ثم راسم التذبذب بين مربطي R لمعاينة i(t).',
    },
    safetyTip: {
      fr: 'Lors de l’ouverture de K, une surtension apparaît aux bornes de la bobine : une diode de roue libre protège le circuit.',
      ar: 'عند فتح القاطع K يظهر توتر مفرط بين مربطي الوشيعة، لذلك يُنصح بحماية الدارة بصمام ثنائي.',
    },
    parts: [
      { id: 'gen', kind: 'generator', label: { fr: 'Générateur E', ar: 'مولد التوتر E' }, symbol: 'E', spec: '6 V DC' },
      { id: 'sw', kind: 'switch', label: { fr: 'Interrupteur K', ar: 'قاطع التيار K' }, symbol: 'K', spec: 'ON / OFF' },
      { id: 'ind', kind: 'inductor', label: { fr: 'Bobine (L, r)', ar: 'وشيعة (L, r)' }, symbol: 'L', spec: '0,5 H ; 10 Ω' },
      { id: 'res', kind: 'resistor', label: { fr: 'Résistance R', ar: 'مقاومة R' }, symbol: 'R', spec: '90 Ω' },
      { id: 'osc', kind: 'oscilloscope', label: { fr: 'Oscilloscope (u_R ∝ i)', ar: 'راسم التذبذب (u_R ∝ i)' }, symbol: 'Y1', spec: 'u_R(t)' },
      {
        id: 'dist-cap',
        kind: 'capacitor',
        label: { fr: 'Condensateur C', ar: 'مكثف C' },
        symbol: 'C',
        spec: '47 µF',
        isDistractor: true,
        distractorHint: {
          fr: 'Ajouter un condensateur transformerait le montage en circuit RLC oscillant au lieu d’un dipôle RL pur.',
          ar: 'إضافة مكثف تحول التركيب إلى دارة RLC متذبذبة بدل ثنائي القطب RL.',
        },
      },
    ],
    slots: [
      slot('s-gen', 'gen', 16, 52, [-2.8, 0, 0.2], { fr: 'Source E', ar: 'المولد E' }, { fr: 'Alimentation continue', ar: 'تغذية مستمرة' }),
      slot('s-sw', 'sw', 38, 22, [-1.0, 0, -1.3], { fr: 'Interrupteur K', ar: 'القاطع K' }, { fr: 'Établit ou rompt i(t)', ar: 'يقيم أو يقطع التيار' }),
      slot('s-ind', 'ind', 66, 22, [1.2, 0, -1.3], { fr: 'Bobine (L, r)', ar: 'الوشيعة (L, r)' }, { fr: 'S’oppose aux variations de i', ar: 'تقاوم تغيرات شدة التيار' }),
      slot('s-res', 'res', 82, 52, [2.6, 0, 0.2], { fr: 'Résistance R', ar: 'المقاومة R' }, { fr: 'Image du courant u_R = R·i', ar: 'صورة للتيار u_R = R·i' }),
      slot('s-osc', 'osc', 56, 80, [0.8, 0, 1.4], { fr: 'Oscilloscope', ar: 'راسم التذبذب' }, { fr: 'Visualise u_R(t)', ar: 'يعاين التوتر u_R(t)' }),
    ],
    connections: [
      conn('c1', 's-gen', 's-sw', 'wire-red'),
      conn('c2', 's-sw', 's-ind', 'wire-red'),
      conn('c3', 's-ind', 's-res', 'wire-red'),
      conn('c4', 's-res', 's-gen', 'wire-black'),
      conn('c5', 's-osc', 's-res', 'wire-blue', { fr: 'VOIE 1 sur R', ar: 'المدخل 1 على R' }),
    ],
    successMessage: {
      fr: 'Dipôle RL prêt ! Mesurez la constante de temps τ = L / (R + r) sur l’oscillogramme.',
      ar: 'ثنائي القطب RL جاهز! قِس ثابتة الزمن τ = L / (R + r) على شاشة راسم التذبذب.',
    },
  }),

  'circuit-rlc': bp({
    labId: 'circuit-rlc',
    domain: 'Électricité',
    title: {
      fr: 'Oscillations libres dans un circuit RLC série',
      ar: 'التذبذبات الحرة في دارة RLC متوالية',
    },
    instruction: {
      fr: 'Montez le condensateur préalablement chargé C, la bobine L, la résistance réglable R en série et l’oscilloscope aux bornes de C.',
      ar: 'ركّب المكثف المشحون C والوشيعة L والمقاومة المتغيرة R على التوالي، وراسم التذبذب بين مربطي C.',
    },
    safetyTip: {
      fr: 'Déchargez complètement le condensateur avant toute modification du câblage.',
      ar: 'فرّغ المكثف كلياً قبل تعديل أي سلك في التركيب.',
    },
    parts: [
      { id: 'cap', kind: 'capacitor', label: { fr: 'Condensateur C chargé', ar: 'مكثف C مشحون' }, symbol: 'C', spec: '10 µF' },
      { id: 'ind', kind: 'inductor', label: { fr: 'Bobine d’inductance L', ar: 'وشيعة معامل تحريضها L' }, symbol: 'L', spec: '0,4 H' },
      { id: 'res', kind: 'resistor', label: { fr: 'Boîte de résistances R', ar: 'علبة مقاومات R' }, symbol: 'R', spec: '0–500 Ω' },
      { id: 'osc', kind: 'oscilloscope', label: { fr: 'Oscilloscope (u_C)', ar: 'راسم التذبذب (u_C)' }, symbol: 'Y1', spec: 'u_C(t)' },
      {
        id: 'dist-diode',
        kind: 'diode',
        label: { fr: 'Diode redresseuse', ar: 'صمام ثنائي مقوم' },
        symbol: 'D',
        spec: '1N4007',
        isDistractor: true,
        distractorHint: {
          fr: 'Une diode empêcherait le courant d’osciller dans les deux sens : les oscillations libres RLC seraient bloquées.',
          ar: 'الصمام الثنائي يمنع التيار من التذبذب في المنحيين، مما يوقف التذبذبات الحرة.',
        },
      },
    ],
    slots: [
      slot('s-cap', 'cap', 18, 52, [-2.6, 0, 0.2], { fr: 'Condensateur C', ar: 'المكثف C' }, { fr: 'Réservoir d’énergie électrique', ar: 'خزان الطاقة الكهربائية' }),
      slot('s-ind', 'ind', 50, 22, [0, 0, -1.3], { fr: 'Bobine L', ar: 'الوشيعة L' }, { fr: 'Réservoir d’énergie magnétique', ar: 'خزان الطاقة المغناطيسية' }),
      slot('s-res', 'res', 82, 52, [2.6, 0, 0.2], { fr: 'Résistance R', ar: 'المقاومة R' }, { fr: 'Contrôle l’amortissement', ar: 'تتحكم في الخمود' }),
      slot('s-osc', 'osc', 50, 80, [0, 0, 1.4], { fr: 'Oscilloscope', ar: 'راسم التذبذب' }, { fr: 'Visualise les régimes RLC', ar: 'يعاين أنظمة التذبذب' }),
    ],
    connections: [
      conn('c1', 's-cap', 's-ind', 'wire-red'),
      conn('c2', 's-ind', 's-res', 'wire-red'),
      conn('c3', 's-res', 's-cap', 'wire-black'),
      conn('c4', 's-osc', 's-cap', 'wire-blue', { fr: 'Mesure u_C(t)', ar: 'قياس u_C(t)' }),
    ],
    successMessage: {
      fr: 'Circuit RLC série prêt ! Observez les régimes pseudo-périodique, critique et apériodique.',
      ar: 'الدارة RLC المتوالية جاهزة! لاحظ الأنظمة شبه الدوري والحرج واللادوري.',
    },
  }),

  'resistor-association': bp({
    labId: 'resistor-association',
    domain: 'Électricité',
    title: {
      fr: 'Association de conducteurs ohmiques (R₁ et R₂)',
      ar: 'تجميع الموصلات الأومية (R₁ و R₂)',
    },
    instruction: {
      fr: 'Reliez le générateur, l’ampèremètre et les deux résistances R₁ et R₂ pour mesurer la résistance équivalente R_eq.',
      ar: 'صل المولد والأمبيرمتر والمقاومتين R₁ و R₂ لقياس المقاومة المكافئة R_eq.',
    },
    safetyTip: {
      fr: 'Vérifiez que la puissance dissipée ne dépasse pas la limite des résistances (0,25 W).',
      ar: 'تأكد من عدم تجاوز القدرة المبددة للحد الأقصى للمقاومات.',
    },
    parts: [
      { id: 'gen', kind: 'generator', label: { fr: 'Générateur DC 6 V', ar: 'مولد مستمر 6 V' }, symbol: 'G', spec: '6 V' },
      { id: 'r1', kind: 'resistor', label: { fr: 'Résistance R₁', ar: 'مقاومة R₁' }, symbol: 'R₁', spec: '100 Ω' },
      { id: 'r2', kind: 'resistor', label: { fr: 'Résistance R₂', ar: 'مقاومة R₂' }, symbol: 'R₂', spec: '220 Ω' },
      { id: 'amm', kind: 'ammeter', label: { fr: 'Ampèremètre', ar: 'أمبيرمتر' }, symbol: 'A', spec: '0–200 mA' },
      {
        id: 'dist-ind',
        kind: 'inductor',
        label: { fr: 'Bobine de lissage', ar: 'وشيعة تنعيم' },
        symbol: 'L',
        spec: '1 H',
        isDistractor: true,
        distractorHint: {
          fr: 'Une bobine n’est pas un conducteur ohmique pur : utilisez uniquement R₁ et R₂.',
          ar: 'الوشيعة ليست موصلاً أومياً خالصاً، استعمل R₁ و R₂ فقط.',
        },
      },
    ],
    slots: [
      slot('s-gen', 'gen', 18, 52, [-2.6, 0, 0.2], { fr: 'Générateur', ar: 'المولد' }, { fr: 'Source de tension', ar: 'مصدر التوتر' }),
      slot('s-amm', 'amm', 42, 22, [-0.8, 0, -1.3], { fr: 'Ampèremètre', ar: 'الأمبيرمتر' }, { fr: 'Mesure I total', ar: 'يقيس الشدة الكلية I' }),
      slot('s-r1', 'r1', 72, 22, [1.4, 0, -1.3], { fr: 'Dipôle R₁', ar: 'المقاومة R₁' }, { fr: 'Premier conducteur ohmique', ar: 'الموصل الأومي الأول' }),
      slot('s-r2', 'r2', 72, 76, [1.4, 0, 1.3], { fr: 'Dipôle R₂', ar: 'المقاومة R₂' }, { fr: 'Second conducteur ohmique', ar: 'الموصل الأومي الثاني' }),
    ],
    connections: seriesLoop4('s-gen', 's-amm', 's-r1', 's-r2'),
    successMessage: {
      fr: 'Association câblée ! Comparez R_eq en série (R₁ + R₂) et en parallèle.',
      ar: 'تم ربط التجميع! قارن المقاومة المكافئة على التوالي وعلى التوازي.',
    },
  }),

  'amplitude-modulation': bp({
    labId: 'amplitude-modulation',
    domain: 'Électricité',
    title: {
      fr: 'Chaîne de modulation d’amplitude (AM)',
      ar: 'سلسلة تضمين الوسع (AM)',
    },
    instruction: {
      fr: 'Connectez le GBF basse fréquence (signal modulant), le GBF haute fréquence (porteuse), le multiplieur/circuit AM et l’oscilloscope.',
      ar: 'صل مولد التردد المنخفض (الإشارة المضمِّنة) ومولد التردد العالي (الحاملة) والدارة المضاعفة وراسم التذبذب.',
    },
    safetyTip: {
      fr: 'Veillez à ajouter une tension de décalage U₀ > U_m pour éviter la surmodulation (m < 1).',
      ar: 'أضف توتر إزاحة U₀ > U_m لتفادي فرط التضمين (m < 1).',
    },
    parts: [
      { id: 'gbf-bf', kind: 'gbf', label: { fr: 'GBF Signal modulant (BF)', ar: 'مولد الإشارة المضمِّنة (BF)' }, symbol: 's(t)', spec: '500 Hz + U₀' },
      { id: 'gbf-hf', kind: 'generator', label: { fr: 'GBF Porteuse (HF)', ar: 'مولد الموجة الحاملة (HF)' }, symbol: 'p(t)', spec: '10 kHz' },
      { id: 'mult', kind: 'resistor', label: { fr: 'Circuit multiplieur AD633', ar: 'الدارة المتكاملة المضاعفة' }, symbol: '×', spec: 'k·u₁·u₂' },
      { id: 'osc', kind: 'oscilloscope', label: { fr: 'Oscilloscope (mode XY / t)', ar: 'راسم التذبذب' }, symbol: 'u_s(t)', spec: 'Trapèze AM' },
      {
        id: 'dist-bat',
        kind: 'battery',
        label: { fr: 'Pile plate 4,5 V', ar: 'عمود مسطح 4.5 V' },
        symbol: 'Pile',
        spec: 'DC fixe',
        isDistractor: true,
        distractorHint: {
          fr: 'Une pile continue ne génère pas de porteuse sinusoïdale haute fréquence.',
          ar: 'العمود المستمر لا يولد موجة حاملة جيبية عالية التردد.',
        },
      },
    ],
    slots: [
      slot('s-bf', 'gbf-bf', 18, 28, [-2.6, 0, -1.0], { fr: 'Entrée BF', ar: 'مدخل BF' }, { fr: 'Information + décalage U₀', ar: 'المعلومة + الإزاحة U₀' }),
      slot('s-hf', 'gbf-hf', 18, 74, [-2.6, 0, 1.0], { fr: 'Entrée HF', ar: 'مدخل HF' }, { fr: 'Porteuse haute fréquence', ar: 'الموجة الحاملة' }),
      slot('s-mult', 'mult', 52, 50, [0, 0, 0], { fr: 'Multiplieur', ar: 'المضاعف' }, { fr: 'Produit u_s(t) = k·u₁·u₂', ar: 'جداء التوترين' }),
      slot('s-osc', 'osc', 84, 50, [2.6, 0, 0], { fr: 'Oscilloscope', ar: 'راسم التذبذب' }, { fr: 'Visualise l’onde modulée', ar: 'يعاين الموجة المضمَّنة' }),
    ],
    connections: [
      conn('c1', 's-bf', 's-mult', 'wire-red', { fr: 'Entrée E1 (BF)', ar: 'المدخل E1' }),
      conn('c2', 's-hf', 's-mult', 'wire-blue', { fr: 'Entrée E2 (HF)', ar: 'المدخل E2' }),
      conn('c3', 's-mult', 's-osc', 'wire-red', { fr: 'Sortie modulée u_s(t)', ar: 'المخرج المضمَّن' }),
    ],
    successMessage: {
      fr: 'Chaîne AM prête ! Ajustez le taux de modulation m et vérifiez l’absence de surmodulation.',
      ar: 'سلسلة التضمين جاهزة! اضبط نسبة التضمين m وتحقق من جودة التضمين.',
    },
  }),

  'kirchhoff-nodes': bp({
    labId: 'kirchhoff-nodes',
    domain: 'Électricité',
    title: {
      fr: 'Vérification de la loi des nœuds (I = I₁ + I₂)',
      ar: 'التحقق من قانون العقد (I = I₁ + I₂)',
    },
    instruction: {
      fr: 'Branchez la pile, l’ampèremètre principal et les deux lampes L₁ et L₂ en dérivation.',
      ar: 'ركّب العمود والأمبيرمتر الرئيسي والمصباحين L₁ و L₂ على التوازي.',
    },
    safetyTip: {
      fr: 'Placez toujours l’ampèremètre en série dans la branche dont vous mesurez l’intensité.',
      ar: 'ضع الأمبيرمتر دائماً على التوالي في الفرع الذي تقيس شدته.',
    },
    parts: [
      { id: 'bat', kind: 'battery', label: { fr: 'Pile 6 V', ar: 'عمود 6 V' }, symbol: 'G', spec: '6 V DC' },
      { id: 'amm', kind: 'ammeter', label: { fr: 'Ampèremètre branche principale', ar: 'أمبيرمتر الفرع الرئيسي' }, symbol: 'A', spec: 'I = I₁ + I₂' },
      { id: 'l1', kind: 'lamp', label: { fr: 'Lampe L₁ (branche 1)', ar: 'مصباح L₁ (الفرع 1)' }, symbol: 'L₁', spec: '6 V – 0,3 A' },
      { id: 'l2', kind: 'lamp', label: { fr: 'Lampe L₂ (branche 2)', ar: 'مصباح L₂ (الفرع 2)' }, symbol: 'L₂', spec: '6 V – 0,2 A' },
      {
        id: 'dist-volt',
        kind: 'voltmeter',
        label: { fr: 'Voltmètre en série', ar: 'فولطمتر على التوالي' },
        symbol: 'V',
        spec: 'Résistance infinie',
        isDistractor: true,
        distractorHint: {
          fr: 'Un voltmètre placé en série bloque presque tout le courant : utilisez un ampèremètre pour mesurer I.',
          ar: 'الفولطمتر على التوالي يمنع مرور التيار، استعمل الأمبيرمتر لقياس الشدة I.',
        },
      },
    ],
    slots: [
      slot('s-bat', 'bat', 16, 52, [-2.6, 0, 0.2], { fr: 'Pile', ar: 'العمود' }, { fr: 'Générateur', ar: 'المولد' }),
      slot('s-amm', 'amm', 42, 22, [-0.6, 0, -1.3], { fr: 'Branche principale', ar: 'الفرع الرئيسي' }, { fr: 'Mesure I', ar: 'يقيس I' }),
      slot('s-l1', 'l1', 76, 30, [2.2, 0, -0.9], { fr: 'Branche dérivée 1', ar: 'الفرع الثانوي 1' }, { fr: 'Reçoit I₁', ar: 'يمر فيه I₁' }),
      slot('s-l2', 'l2', 76, 74, [2.2, 0, 1.1], { fr: 'Branche dérivée 2', ar: 'الفرع الثانوي 2' }, { fr: 'Reçoit I₂', ar: 'يمر فيه I₂' }),
    ],
    connections: [
      conn('c1', 's-bat', 's-amm', 'wire-red'),
      conn('c2', 's-amm', 's-l1', 'wire-red', { fr: 'Nœud A → L₁', ar: 'العقدة A ← L₁' }),
      conn('c3', 's-amm', 's-l2', 'wire-blue', { fr: 'Nœud A → L₂', ar: 'العقدة A ← L₂' }),
      conn('c4', 's-l1', 's-bat', 'wire-black'),
      conn('c5', 's-l2', 's-bat', 'wire-black'),
    ],
    successMessage: {
      fr: 'Circuit en dérivation prêt ! Vérifiez que I = I₁ + I₂ au nœud.',
      ar: 'الدارة على التوازي جاهزة! تحقق من أن I = I₁ + I₂ عند العقدة.',
    },
  }),

  'ac-sinusoidal': bp({
    labId: 'ac-sinusoidal',
    domain: 'Électricité',
    title: {
      fr: 'Visualisation d’une tension alternative sinusoïdale',
      ar: 'معاينة توتر متناوب جيبي براسم التذبذب',
    },
    instruction: {
      fr: 'Reliez le GBF sinusoïdal à l’oscilloscope et branchez le voltmètre en mode AC pour comparer U_max et U_eff.',
      ar: 'صل المولد الجيبي براسم التذبذب وركّب الفولطمتر في وضع AC لمقارنة U_max و U_eff.',
    },
    safetyTip: {
      fr: 'Commencez toujours par la plus grande sensibilité verticale (V/div) sur l’oscilloscope.',
      ar: 'ابدأ دائماً بأكبر حساسية رأسية (V/div) على راسم التذبذب.',
    },
    parts: [
      { id: 'gbf', kind: 'gbf', label: { fr: 'GBF Sinusoïdal', ar: 'مولد تردد منخفض جيبي' }, symbol: '~', spec: '50 Hz – 6 V' },
      { id: 'osc', kind: 'oscilloscope', label: { fr: 'Oscilloscope', ar: 'راسم التذبذب' }, symbol: 'OSC', spec: 'U_max & T' },
      { id: 'volt', kind: 'voltmeter', label: { fr: 'Voltmètre AC (U_eff)', ar: 'فولطمتر AC (U_eff)' }, symbol: 'V~', spec: 'RMS' },
      {
        id: 'dist-bat',
        kind: 'battery',
        label: { fr: 'Pile continue 4,5 V', ar: 'عمود مستمر 4.5 V' },
        symbol: 'DC',
        spec: 'Ligne droite',
        isDistractor: true,
        distractorHint: {
          fr: 'Une pile délivre une tension continue constante (ligne horizontale), pas une sinusoïde alternative.',
          ar: 'العمود يعطي توتراً مستمراً ثابتاً وليس توتراً متناوباً جيبياً.',
        },
      },
    ],
    slots: [
      slot('s-gbf', 'gbf', 20, 52, [-2.4, 0, 0], { fr: 'Source AC', ar: 'المصدر المتناوب' }, { fr: 'Tension sinusoïdale', ar: 'توتر جيبي' }),
      slot('s-osc', 'osc', 56, 30, [0.6, 0, -1.0], { fr: 'Oscilloscope', ar: 'راسم التذبذب' }, { fr: 'Mesure U_max et T', ar: 'يقيس U_max و T' }),
      slot('s-volt', 'volt', 56, 76, [0.6, 0, 1.2], { fr: 'Voltmètre AC', ar: 'الفولطمتر AC' }, { fr: 'Mesure U_eff', ar: 'يقيس U_eff' }),
    ],
    connections: [
      conn('c1', 's-gbf', 's-osc', 'wire-red', { fr: 'Entrée Y1', ar: 'المدخل Y1' }),
      conn('c2', 's-gbf', 's-volt', 'wire-blue', { fr: 'Voltmètre en parallèle', ar: 'فولطمتر على التوازي' }),
    ],
    successMessage: {
      fr: 'Oscilloscope connecté ! Vérifiez U_max = √2 × U_eff et f = 1 / T.',
      ar: 'تم ربط راسم التذبذب! تحقق من U_max = √2 × U_eff و f = 1 / T.',
    },
  }),

  'electric-power-energy': bp({
    labId: 'electric-power-energy',
    domain: 'Électricité',
    title: {
      fr: 'Mesure de la puissance électrique (P = U·I)',
      ar: 'قياس القدرة الكهربائية (P = U·I)',
    },
    instruction: {
      fr: 'Assemblez le générateur, l’ampèremètre en série, la lampe de puissance nominale connue et le voltmètre en dérivation.',
      ar: 'ركّب المولد والأمبيرمتر على التوالي والمصباح والفولطمتر على التوازي.',
    },
    safetyTip: {
      fr: 'Ne dépassez pas la tension nominale indiquée sur le culot de la lampe.',
      ar: 'لا تتجاوز التوتر الاسمي المسجل على المصباح.',
    },
    parts: [
      { id: 'gen', kind: 'generator', label: { fr: 'Alimentation 12 V', ar: 'مولد 12 V' }, symbol: 'G', spec: '12 V' },
      { id: 'amm', kind: 'ammeter', label: { fr: 'Ampèremètre', ar: 'أمبيرمتر' }, symbol: 'A', spec: '0–5 A' },
      { id: 'lamp', kind: 'lamp', label: { fr: 'Lampe 12 V – 24 W', ar: 'مصباح 12 V – 24 W' }, symbol: 'L', spec: '24 W' },
      { id: 'volt', kind: 'voltmeter', label: { fr: 'Voltmètre', ar: 'فولطمتر' }, symbol: 'V', spec: '0–20 V' },
      {
        id: 'dist-cap',
        kind: 'capacitor',
        label: { fr: 'Condensateur', ar: 'مكثف' },
        symbol: 'C',
        spec: '10 µF',
        isDistractor: true,
        distractorHint: {
          fr: 'Un condensateur ne sert pas à mesurer la puissance active d’une lampe en courant continu.',
          ar: 'المكثف لا يُستعمل لقياس القدرة الكهربائية لمصباح في التيار المستمر.',
        },
      },
    ],
    slots: [
      slot('s-gen', 'gen', 18, 52, [-2.6, 0, 0.2], { fr: 'Générateur', ar: 'المولد' }, { fr: 'Source 12 V', ar: 'مصدر 12 V' }),
      slot('s-amm', 'amm', 48, 22, [0, 0, -1.2], { fr: 'Ampèremètre', ar: 'الأمبيرمتر' }, { fr: 'Mesure I', ar: 'يقيس I' }),
      slot('s-lamp', 'lamp', 78, 52, [2.4, 0, 0.2], { fr: 'Lampe', ar: 'المصباح' }, { fr: 'Récepteur', ar: 'مستقبل' }),
      slot('s-volt', 'volt', 78, 80, [2.4, 0, 1.4], { fr: 'Voltmètre', ar: 'الفولطمتر' }, { fr: 'Mesure U', ar: 'يقيس U' }),
    ],
    connections: [
      conn('c1', 's-gen', 's-amm', 'wire-red'),
      conn('c2', 's-amm', 's-lamp', 'wire-red'),
      conn('c3', 's-lamp', 's-gen', 'wire-black'),
      conn('c4', 's-lamp', 's-volt', 'wire-blue'),
    ],
    successMessage: {
      fr: 'Banc de puissance prêt ! Calculez P = U × I et l’énergie E = P × t.',
      ar: 'منضدة القدرة جاهزة! احسب P = U × I والطاقة E = P × t.',
    },
  }),

  'electrostatic-field': bp({
    labId: 'electrostatic-field',
    domain: 'Électricité',
    title: {
      fr: 'Banc d’étude du champ électrostatique',
      ar: 'منضدة دراسة المجال الكهرساكن',
    },
    instruction: {
      fr: 'Placez l’alimentation haute tension, les deux électrodes chargées et la sonde/voltmètre pour cartographier le champ E.',
      ar: 'ضع مولد التوتر العالي والإلكترودين المشحونين والفولطمتر لتحديد خطوط المجال E.',
    },
    safetyTip: {
      fr: 'Ne touchez jamais les électrodes sous haute tension ; coupez l’alimentation avant de déplacer la sonde.',
      ar: 'لا تلمس الإلكترودات أثناء التشغيل، اقطع التوتر قبل تحريك المسبار.',
    },
    parts: [
      { id: 'gen', kind: 'generator', label: { fr: 'Générateur HT', ar: 'مولد التوتر العالي' }, symbol: 'HT', spec: '0–3 kV' },
      { id: 'e1', kind: 'electrode', label: { fr: 'Électrode positive (+q)', ar: 'إلكترود موجب (+q)' }, symbol: '+q', spec: 'Anode' },
      { id: 'e2', kind: 'electrode', label: { fr: 'Électrode négative (-q)', ar: 'إلكترود سالب (-q)' }, symbol: '-q', spec: 'Cathode' },
      { id: 'volt', kind: 'voltmeter', label: { fr: 'Électromètre / Sonde V', ar: 'مقياس الكمون V' }, symbol: 'V', spec: 'Équipotentielles' },
      {
        id: 'dist-mag',
        kind: 'magnet',
        label: { fr: 'Aimant droit', ar: 'مغناطيس مستقيمي' },
        symbol: 'N-S',
        spec: 'Champ B',
        isDistractor: true,
        distractorHint: {
          fr: 'Un aimant crée un champ magnétique B, pas un champ électrostatique E.',
          ar: 'المغناطيس يولد مجالاً مغناطيسياً B وليس مجالاً كهرساكناً E.',
        },
      },
    ],
    slots: [
      slot('s-gen', 'gen', 18, 52, [-2.6, 0, 0], { fr: 'Source HT', ar: 'مصدر HT' }, { fr: 'Charge les électrodes', ar: 'يشحن الإلكترودين' }),
      slot('s-e1', 'e1', 48, 28, [0, 0, -1.0], { fr: 'Charge +q', ar: 'الشحنة +q' }, { fr: 'Source des lignes de champ', ar: 'منبع خطوط المجال' }),
      slot('s-e2', 'e2', 48, 76, [0, 0, 1.0], { fr: 'Charge -q', ar: 'الشحنة -q' }, { fr: 'Puits des lignes de champ', ar: 'مصب خطوط المجال' }),
      slot('s-volt', 'volt', 82, 52, [2.4, 0, 0], { fr: 'Sonde de potentiel', ar: 'مسبار الكمون' }, { fr: 'Mesure V(M)', ar: 'يقيس الكمون V(M)' }),
    ],
    connections: [
      conn('c1', 's-gen', 's-e1', 'wire-red'),
      conn('c2', 's-gen', 's-e2', 'wire-black'),
      conn('c3', 's-e1', 's-volt', 'wire-blue'),
    ],
    successMessage: {
      fr: 'Dispositif électrostatique prêt ! Visualisez les vecteurs champ E et la force de Coulomb.',
      ar: 'الجهاز الكهرساكن جاهز! عاين متجهات المجال E وقوة كولوم.',
    },
  }),

  'dc-ammeter-current': bp({
    labId: 'dc-ammeter-current',
    domain: 'Électricité',
    title: {
      fr: 'Mesure de l’intensité du courant continu à l’ampèremètre',
      ar: 'قياس شدة التيار المستمر بواسطة الأمبيرمتر',
    },
    instruction: {
      fr: 'Montez en série la pile, l’interrupteur, l’ampèremètre (borne + vers le + de la pile) et la lampe.',
      ar: 'ركّب على التوالي العمود والقاطع والأمبيرمتر (القطب + نحو القطب + للعمود) والمصباح.',
    },
    safetyTip: {
      fr: 'Choisissez toujours le plus grand calibre au départ pour éviter de griller le fusible de l’ampèremètre.',
      ar: 'اختر دائماً أكبر عيار في البداية لتفادي إتلاف صهيرة الأمبيرمتر.',
    },
    parts: [
      { id: 'bat', kind: 'battery', label: { fr: 'Pile 4,5 V', ar: 'عمود 4.5 V' }, symbol: 'G', spec: '4,5 V' },
      { id: 'sw', kind: 'switch', label: { fr: 'Interrupteur K', ar: 'قاطع التيار K' }, symbol: 'K', spec: 'Ouvert/Fermé' },
      { id: 'amm', kind: 'ammeter', label: { fr: 'Ampèremètre DC', ar: 'أمبيرمتر مستمر' }, symbol: 'A', spec: 'Calibre 1 A' },
      { id: 'lamp', kind: 'lamp', label: { fr: 'Lampe', ar: 'مصباح' }, symbol: 'L', spec: '4,5 V' },
      {
        id: 'dist-volt',
        kind: 'voltmeter',
        label: { fr: 'Voltmètre', ar: 'فولطمتر' },
        symbol: 'V',
        spec: 'Tension',
        isDistractor: true,
        distractorHint: {
          fr: 'Le voltmètre mesure une tension en dérivation, pas l’intensité du courant.',
          ar: 'الفولطمتر يقيس التوتر على التوازي وليس شدة التيار.',
        },
      },
    ],
    slots: [
      slot('s-bat', 'bat', 18, 52, [-2.4, 0, 0], { fr: 'Pile', ar: 'العمود' }, { fr: 'Source DC', ar: 'مصدر مستمر' }),
      slot('s-sw', 'sw', 44, 22, [-0.6, 0, -1.2], { fr: 'Interrupteur', ar: 'القاطع' }, { fr: 'Commande le circuit', ar: 'يتحكم في الدارة' }),
      slot('s-amm', 'amm', 74, 22, [1.6, 0, -1.2], { fr: 'Ampèremètre', ar: 'الأمبيرمتر' }, { fr: 'Mesure I en série', ar: 'يقيس I على التوالي' }),
      slot('s-lamp', 'lamp', 62, 76, [0.8, 0, 1.2], { fr: 'Lampe', ar: 'المصباح' }, { fr: 'Récepteur', ar: 'مستقبل' }),
    ],
    connections: seriesLoop4('s-bat', 's-sw', 's-amm', 's-lamp'),
    successMessage: {
      fr: 'Circuit série prêt ! Lisez l’intensité I et vérifiez le sens conventionnel du courant.',
      ar: 'الدارة المتوالية جاهزة! اقرأ الشدة I وتحقق من المنحى الاصطلاحي للتيار.',
    },
  }),

  'home-electrical-panel': bp({
    labId: 'home-electrical-panel',
    domain: 'Électricité',
    title: {
      fr: 'Tableau électrique domestique 220 V (Phase, Neutre, Terre)',
      ar: 'لوحة التركيب الكهربائي المنزلي 220 V',
    },
    instruction: {
      fr: 'Connectez l’arrivée secteur 220 V au disjoncteur/interrupteur, puis alimentez la lampe et le voltmètre de contrôle en dérivation.',
      ar: 'صل مدخل الشبكة 220 V بقاطع التيار، ثم غذِّ المصباح والفولطمتر على التوازي.',
    },
    safetyTip: {
      fr: 'L’interrupteur et le fusible doivent impérativement être placés sur le fil de PHASE (rouge).',
      ar: 'يجب تركيب القاطع والصهيرة دائماً على سلك الطور (الأحمر).',
    },
    parts: [
      { id: 'gbf', kind: 'gbf', label: { fr: 'Secteur ONEE 220 V ~ 50 Hz', ar: 'الشبكة المنزلية 220 V ~ 50 Hz' }, symbol: '220V~', spec: 'Phase/Neutre' },
      { id: 'sw', kind: 'switch', label: { fr: 'Disjoncteur différentiel 30 mA', ar: 'فاصل تفاضلي 30 mA' }, symbol: 'DJ', spec: 'Protection' },
      { id: 'lamp', kind: 'lamp', label: { fr: 'Appareil / Lampe 220 V', ar: 'مصباح منزلي 220 V' }, symbol: 'L', spec: 'En dérivation' },
      { id: 'volt', kind: 'voltmeter', label: { fr: 'Voltmètre secteur', ar: 'فولطمتر الشبكة' }, symbol: 'V~', spec: '220 V eff' },
      {
        id: 'dist-bat',
        kind: 'battery',
        label: { fr: 'Pile 1,5 V', ar: 'عمود 1.5 V' },
        symbol: '1.5V',
        spec: 'DC faible',
        isDistractor: true,
        distractorHint: {
          fr: 'Une installation domestique fonctionne sous 220 V alternatif, pas avec une pile 1,5 V.',
          ar: 'التركيب المنزلي يعمل بتوتر متناوب 220 V وليس بعمود 1.5 V.',
        },
      },
    ],
    slots: [
      slot('s-gbf', 'gbf', 18, 52, [-2.6, 0, 0], { fr: 'Arrivée secteur', ar: 'مدخل الشبكة' }, { fr: 'Phase & Neutre', ar: 'الطور والمحايد' }),
      slot('s-sw', 'sw', 46, 24, [-0.4, 0, -1.2], { fr: 'Disjoncteur', ar: 'الفاصل' }, { fr: 'Protège les personnes', ar: 'يحمي الأشخاص' }),
      slot('s-lamp', 'lamp', 78, 42, [2.2, 0, -0.4], { fr: 'Circuit éclairage', ar: 'دارة الإنارة' }, { fr: 'Montage en dérivation', ar: 'تركيب على التوازي' }),
      slot('s-volt', 'volt', 78, 76, [2.2, 0, 1.2], { fr: 'Contrôle 220 V', ar: 'مراقبة 220 V' }, { fr: 'Tension Phase-Neutre', ar: 'التوتر طور-محايد' }),
    ],
    connections: [
      conn('c1', 's-gbf', 's-sw', 'wire-red', { fr: 'Fil de Phase', ar: 'سلك الطور' }),
      conn('c2', 's-sw', 's-lamp', 'wire-red'),
      conn('c3', 's-lamp', 's-gbf', 'wire-blue', { fr: 'Fil Neutre', ar: 'السلك المحايد' }),
      conn('c4', 's-lamp', 's-volt', 'wire-black'),
    ],
    successMessage: {
      fr: 'Tableau domestique câblé en sécurité ! Testez la coupure du disjoncteur en cas de surcharge.',
      ar: 'لوحة التركيب المنزلي جاهزة بأمان! اختبر عمل الفاصل عند فرط الحمولة.',
    },
  }),

  'active-dipole-pouillet': bp({
    labId: 'active-dipole-pouillet',
    domain: 'Électricité',
    title: {
      fr: 'Caractéristique d’un dipôle actif (E, r) & Loi de Pouillet',
      ar: 'مميزة ثنائي القطب النشيط (E, r) وقانون بويي',
    },
    instruction: {
      fr: 'Reliez le générateur (E, r), le rhéostat R, l’ampèremètre en série et le voltmètre aux bornes du générateur.',
      ar: 'صل المولد (E, r) والمعدلة R والأمبيرمتر على التوالي والفولطمتر بين مربطي المولد.',
    },
    safetyTip: {
      fr: 'Ne réduisez jamais le rhéostat à 0 Ω pour éviter un courant de court-circuit excessif.',
      ar: 'لا تضبط المعدلة على 0 Ω أبداً لتفادي تيار الدارة القصيرة.',
    },
    parts: [
      { id: 'gen', kind: 'generator', label: { fr: 'Générateur actif (E, r)', ar: 'مولد نشيط (E, r)' }, symbol: 'E,r', spec: 'U = E - r·I' },
      { id: 'res', kind: 'resistor', label: { fr: 'Rhéostat variable R', ar: 'معدلة متغيرة R' }, symbol: 'Rh', spec: '10–200 Ω' },
      { id: 'amm', kind: 'ammeter', label: { fr: 'Ampèremètre', ar: 'أمبيرمتر' }, symbol: 'A', spec: 'I (A)' },
      { id: 'volt', kind: 'voltmeter', label: { fr: 'Voltmètre aux bornes de G', ar: 'فولطمتر بين مربطي المولد' }, symbol: 'V', spec: 'U_PN' },
      {
        id: 'dist-osc',
        kind: 'oscilloscope',
        label: { fr: 'Oscilloscope HF', ar: 'راسم تذبذب HF' },
        symbol: 'OSC',
        spec: 'Inutile en DC',
        isDistractor: true,
        distractorHint: {
          fr: 'Pour tracer la caractéristique statique U = E - r·I, un voltmètre et un ampèremètre suffisent.',
          ar: 'لرسم المميزة U = E - r·I يكفي استعمال الفولطمتر والأمبيرمتر.',
        },
      },
    ],
    slots: [
      slot('s-gen', 'gen', 20, 52, [-2.4, 0, 0], { fr: 'Dipôle actif', ar: 'ثنائي القطب النشيط' }, { fr: 'f.é.m E et résistance r', ar: 'ق.ك.م E ومقاومة r' }),
      slot('s-volt', 'volt', 20, 82, [-2.4, 0, 1.4], { fr: 'Voltmètre', ar: 'الفولطمتر' }, { fr: 'Mesure U_PN', ar: 'يقيس U_PN' }),
      slot('s-amm', 'amm', 52, 22, [0.2, 0, -1.2], { fr: 'Ampèremètre', ar: 'الأمبيرمتر' }, { fr: 'Mesure I', ar: 'يقيس I' }),
      slot('s-res', 'res', 80, 52, [2.4, 0, 0], { fr: 'Rhéostat', ar: 'المعدلة' }, { fr: 'Fait varier I', ar: 'تغير شدة التيار I' }),
    ],
    connections: [
      conn('c1', 's-gen', 's-amm', 'wire-red'),
      conn('c2', 's-amm', 's-res', 'wire-red'),
      conn('c3', 's-res', 's-gen', 'wire-black'),
      conn('c4', 's-gen', 's-volt', 'wire-blue'),
    ],
    successMessage: {
      fr: 'Montage prêt ! Déterminez E (ordonnée à l’origine) et r (opposé de la pente).',
      ar: 'التركيب جاهز! حدد E (الأرتوب عند الأصل) و r (مقابل المعامل الموجه).',
    },
  }),

  'uniform-electric-capacitor': bp({
    labId: 'uniform-electric-capacitor',
    domain: 'Électricité',
    title: {
      fr: 'Condensateur plan : champ uniforme E = U / d',
      ar: 'المكثف المستوي: المجال المنتظم E = U / d',
    },
    instruction: {
      fr: 'Reliez le générateur HT aux armatures du condensateur plan et placez l’écran fluorescent en sortie.',
      ar: 'صل مولد التوتر العالي بصفيحتي المكثف المستوي وضع الشاشة المتفلورة في المخرج.',
    },
    safetyTip: {
      fr: 'Gardez une distance de sécurité avec la haute tension accélératrice.',
      ar: 'حافظ على مسافة أمان مع التوتر العالي المسرّع.',
    },
    parts: [
      { id: 'gen', kind: 'generator', label: { fr: 'Générateur HT (U)', ar: 'مولد التوتر العالي U' }, symbol: 'U', spec: '0–1000 V' },
      { id: 'cap', kind: 'capacitor', label: { fr: 'Armatures planes (d)', ar: 'صفيحتان متوازيتان (d)' }, symbol: 'E=U/d', spec: 'Champ uniforme' },
      { id: 'scr', kind: 'screen', label: { fr: 'Écran de déflexion', ar: 'شاشة الانحراف' }, symbol: 'Y', spec: 'Impact faisceau' },
      {
        id: 'dist-lamp',
        kind: 'lamp',
        label: { fr: 'Lampe à incandescence', ar: 'مصباح متوهج' },
        symbol: 'L',
        spec: '6 V',
        isDistractor: true,
        distractorHint: {
          fr: 'Une lampe ordinaire ne produit pas de faisceau d’électrons dévié dans le vide.',
          ar: 'المصباح العادي لا ينتج حزمة إلكترونات قابلة للانحراف.',
        },
      },
    ],
    slots: [
      slot('s-gen', 'gen', 18, 52, [-2.6, 0, 0], { fr: 'Alimentation U', ar: 'التغذية U' }, { fr: 'Crée la d.d.p U', ar: 'تخلق فرق الكمون U' }),
      slot('s-cap', 'cap', 52, 52, [0, 0, 0], { fr: 'Condensateur plan', ar: 'المكثف المستوي' }, { fr: 'Champ uniforme E', ar: 'مجال منتظم E' }),
      slot('s-scr', 'scr', 84, 52, [2.6, 0, 0], { fr: 'Écran', ar: 'الشاشة' }, { fr: 'Mesure la déflexion Y', ar: 'تقيس الانحراف Y' }),
    ],
    connections: [
      conn('c1', 's-gen', 's-cap', 'wire-red', { fr: 'Tension U', ar: 'التوتر U' }),
      conn('c2', 's-cap', 's-scr', 'optical-ray', { fr: 'Faisceau dévié', ar: 'حزمة منحرفة' }),
    ],
    successMessage: {
      fr: 'Déflecteur électrostatique prêt ! Observez la trajectoire parabolique entre les armatures.',
      ar: 'جهاز الانحراف الكهرساكن جاهز! لاحظ المسار الشلجمي بين الصفيحتين.',
    },
  }),

  'voltage-voltmeter': bp({
    labId: 'voltage-voltmeter',
    domain: 'Électricité',
    title: {
      fr: 'Mesure de la tension électrique au voltmètre',
      ar: 'قياس التوتر الكهربائي بواسطة الفولطمتر',
    },
    instruction: {
      fr: 'Montez la pile et la lampe en série, puis branchez le voltmètre en dérivation aux bornes de la lampe.',
      ar: 'ركّب العمود والمصباح على التوالي، ثم صل الفولطمتر على التوازي بين مربطي المصباح.',
    },
    safetyTip: {
      fr: 'Reliez la borne V (rouge) du voltmètre côté (+) du générateur et COM (noir) côté (-).',
      ar: 'صل المربط V (الأحمر) نحو القطب (+) للعمود والمربط COM (الأسود) نحو القطب (-).',
    },
    parts: [
      { id: 'bat', kind: 'battery', label: { fr: 'Pile 6 V', ar: 'عمود 6 V' }, symbol: 'G', spec: '6 V' },
      { id: 'lamp', kind: 'lamp', label: { fr: 'Lampe 6 V', ar: 'مصباح 6 V' }, symbol: 'L', spec: '6 V' },
      { id: 'volt', kind: 'voltmeter', label: { fr: 'Voltmètre DC', ar: 'فولطمتر مستمر' }, symbol: 'V', spec: 'En dérivation' },
      {
        id: 'dist-amm',
        kind: 'ammeter',
        label: { fr: 'Ampèremètre', ar: 'أمبيرمتر' },
        symbol: 'A',
        spec: 'Courant I',
        isDistractor: true,
        distractorHint: {
          fr: 'Ne branchez jamais un ampèremètre aux bornes d’une lampe : cela court-circuite la lampe.',
          ar: 'لا تركّب الأمبيرمتر أبداً بين مربطي مصباح لأنه يحدث دارة قصيرة.',
        },
      },
    ],
    slots: [
      slot('s-bat', 'bat', 20, 50, [-2.4, 0, 0], { fr: 'Pile', ar: 'العمود' }, { fr: 'Générateur', ar: 'المولد' }),
      slot('s-lamp', 'lamp', 62, 32, [1.2, 0, -0.9], { fr: 'Lampe', ar: 'المصباح' }, { fr: 'Dipôle mesuré', ar: 'ثنائي القطب المقاس' }),
      slot('s-volt', 'volt', 62, 74, [1.2, 0, 1.2], { fr: 'Voltmètre', ar: 'الفولطمتر' }, { fr: 'En dérivation', ar: 'على التوازي' }),
    ],
    connections: [
      conn('c1', 's-bat', 's-lamp', 'wire-red'),
      conn('c2', 's-lamp', 's-bat', 'wire-black'),
      conn('c3', 's-lamp', 's-volt', 'wire-blue', { fr: 'Dérivation', ar: 'توازي' }),
    ],
    successMessage: {
      fr: 'Voltmètre correctement branché ! Mesurez la tension U aux bornes de la lampe.',
      ar: 'الفولطمتر مركّب بشكل صحيح! قِس التوتر U بين مربطي المصباح.',
    },
  }),

  'transistor-switch-amp': bp({
    labId: 'transistor-switch-amp',
    domain: 'Électricité',
    title: {
      fr: 'Montage du transistor NPN (Commutation & Amplification)',
      ar: 'تركيب الترانزستور NPN (التبديل والتضخيم)',
    },
    instruction: {
      fr: 'Branchez l’alimentation V_CC, la résistance de base R_B, la lampe collecteur et le transistor NPN (symbolisé par le dipôle commandé).',
      ar: 'صل التغذية V_CC ومقاومة القاعدة R_B ومصباح المجمع والترانزستور NPN.',
    },
    safetyTip: {
      fr: 'Ne reliez jamais la base directement à V_CC sans résistance R_B de protection.',
      ar: 'لا تصل القاعدة أبداً مباشرة بـ V_CC دون مقاومة حماية R_B.',
    },
    parts: [
      { id: 'gen', kind: 'generator', label: { fr: 'Alimentation V_CC', ar: 'تغذية V_CC' }, symbol: 'Vcc', spec: '9 V' },
      { id: 'rb', kind: 'resistor', label: { fr: 'Résistance de base R_B', ar: 'مقاومة القاعدة R_B' }, symbol: 'R_B', spec: '10 kΩ' },
      { id: 'tr', kind: 'diode', label: { fr: 'Transistor NPN (B-C-E)', ar: 'ترانزستور NPN' }, symbol: 'NPN', spec: 'β = 100' },
      { id: 'lamp', kind: 'lamp', label: { fr: 'Lampe de charge (Collecteur)', ar: 'مصباح الحمل (المجمع)' }, symbol: 'L_C', spec: 'I_C = β·I_B' },
      {
        id: 'dist-cap',
        kind: 'capacitor',
        label: { fr: 'Condensateur de filtrage', ar: 'مكثف ترشيح' },
        symbol: 'C',
        spec: '1000 µF',
        isDistractor: true,
        distractorHint: {
          fr: 'Ce condensateur n’est pas nécessaire pour étudier les régimes bloqué, linéaire et saturé du transistor.',
          ar: 'هذا المكثف غير ضروري لدراسة أنظمة اشتغال الترانزستور.',
        },
      },
    ],
    slots: [
      slot('s-gen', 'gen', 18, 52, [-2.6, 0, 0], { fr: 'Source V_CC', ar: 'المصدر V_CC' }, { fr: 'Alimentation', ar: 'التغذية' }),
      slot('s-rb', 'rb', 44, 74, [-0.6, 0, 1.2], { fr: 'Circuit Base', ar: 'دارة القاعدة' }, { fr: 'Limite I_B', ar: 'تحدد I_B' }),
      slot('s-tr', 'tr', 72, 52, [1.6, 0, 0.2], { fr: 'Transistor NPN', ar: 'الترانزستور NPN' }, { fr: 'Amplifie I_C = β·I_B', ar: 'يضخم التيار' }),
      slot('s-lamp', 'lamp', 52, 22, [0.4, 0, -1.3], { fr: 'Circuit Collecteur', ar: 'دارة المجمع' }, { fr: 'Charge commandée', ar: 'حمل متحكم فيه' }),
    ],
    connections: [
      conn('c1', 's-gen', 's-lamp', 'wire-red'),
      conn('c2', 's-lamp', 's-tr', 'wire-red'),
      conn('c3', 's-gen', 's-rb', 'wire-blue'),
      conn('c4', 's-rb', 's-tr', 'wire-blue'),
      conn('c5', 's-tr', 's-gen', 'wire-black'),
    ],
    successMessage: {
      fr: 'Montage transistor prêt ! Variez I_B pour observer les régimes bloqué, linéaire et saturé.',
      ar: 'تركيب الترانزستور جاهز! غيّر I_B لملاحظة الأنظمة المحصور والخطي والمشبع.',
    },
  }),

  'op-amp-amplifier': bp({
    labId: 'op-amp-amplifier',
    domain: 'Électricité',
    title: {
      fr: 'Amplificateur opérationnel — Montage non inverseur',
      ar: 'المضخم العملياتي — التركيب غير العاكس',
    },
    instruction: {
      fr: 'Connectez le GBF d’entrée U_e, les résistances de contre-réaction R₁ et R₂ et l’oscilloscope en sortie U_s.',
      ar: 'صل مولد الدخل U_e ومقاومتي التغذية العكسية R₁ و R₂ وراسم التذبذب في المخرج U_s.',
    },
    safetyTip: {
      fr: 'Vérifiez que U_s ne dépasse pas la tension de saturation ±V_sat (±12 V).',
      ar: 'تأكد من أن U_s لا يتجاوز توتر الإشباع ±V_sat (±12 V).',
    },
    parts: [
      { id: 'gbf', kind: 'gbf', label: { fr: 'Signal d’entrée U_e', ar: 'إشارة الدخل U_e' }, symbol: 'Ue', spec: '1 V sin' },
      { id: 'r1', kind: 'resistor', label: { fr: 'Résistance R₁ (masse)', ar: 'المقاومة R₁' }, symbol: 'R₁', spec: '1 kΩ' },
      { id: 'r2', kind: 'resistor', label: { fr: 'Résistance R₂ (boucle)', ar: 'المقاومة R₂' }, symbol: 'R₂', spec: '4 kΩ' },
      { id: 'osc', kind: 'oscilloscope', label: { fr: 'Oscilloscope (U_e & U_s)', ar: 'راسم التذبذب (U_e و U_s)' }, symbol: 'Us', spec: 'G = 1 + R₂/R₁' },
      {
        id: 'dist-ind',
        kind: 'inductor',
        label: { fr: 'Bobine', ar: 'وشيعة' },
        symbol: 'L',
        spec: '0,2 H',
        isDistractor: true,
        distractorHint: {
          fr: 'Le gain d’un amplificateur non inverseur dépend uniquement de R₁ et R₂, pas d’une bobine.',
          ar: 'تضخيم التركيب غير العاكس يتعلق فقط بـ R₁ و R₂ وليس بوشيعة.',
        },
      },
    ],
    slots: [
      slot('s-gbf', 'gbf', 18, 50, [-2.6, 0, 0], { fr: 'Entrée (+)', ar: 'المدخل (+)' }, { fr: 'Signal U_e', ar: 'إشارة U_e' }),
      slot('s-r1', 'r1', 48, 76, [-0.2, 0, 1.2], { fr: 'Pont diviseur R₁', ar: 'المقاومة R₁' }, { fr: 'Vers la masse', ar: 'نحو الهيكل' }),
      slot('s-r2', 'r2', 48, 24, [-0.2, 0, -1.2], { fr: 'Contre-réaction R₂', ar: 'التغذية العكسية R₂' }, { fr: 'Fixe le gain', ar: 'تحدد التضخيم' }),
      slot('s-osc', 'osc', 82, 50, [2.6, 0, 0], { fr: 'Sortie U_s', ar: 'المخرج U_s' }, { fr: 'Mesure U_s = G·U_e', ar: 'قياس U_s = G·U_e' }),
    ],
    connections: [
      conn('c1', 's-gbf', 's-r2', 'wire-red'),
      conn('c2', 's-r1', 's-r2', 'wire-blue'),
      conn('c3', 's-r2', 's-osc', 'wire-red'),
    ],
    successMessage: {
      fr: 'Amplificateur opérationnel prêt ! Vérifiez le gain G = 1 + R₂/R₁.',
      ar: 'المضخم العملياتي جاهز! تحقق من التضخيم G = 1 + R₂/R₁.',
    },
  }),

  'circuit-energy-joule': bp({
    labId: 'circuit-energy-joule',
    domain: 'Électricité',
    title: {
      fr: 'Effet Joule et transfert d’énergie (E_J = R·I²·Δt)',
      ar: 'مفعول جول وانتقال الطاقة (E_J = R·I²·Δt)',
    },
    instruction: {
      fr: 'Reliez le générateur, l’ampèremètre et la résistance chauffante immergée, puis placez le thermomètre de contrôle.',
      ar: 'صل المولد والأمبيرمتر والمقاومة المسخِّنة، ثم ضع المحرار لقياس ارتفاع درجة الحرارة.',
    },
    safetyTip: {
      fr: 'Ne touchez pas la résistance chauffante sous tension : risque de brûlure.',
      ar: 'لا تلمس المقاومة المسخنة أثناء التشغيل لتفادي الحروق.',
    },
    parts: [
      { id: 'gen', kind: 'generator', label: { fr: 'Générateur DC', ar: 'مولد مستمر' }, symbol: 'G', spec: '12 V' },
      { id: 'amm', kind: 'ammeter', label: { fr: 'Ampèremètre', ar: 'أمبيرمتر' }, symbol: 'A', spec: 'I (A)' },
      { id: 'res', kind: 'resistor', label: { fr: 'Résistance chauffante R', ar: 'مقاومة مسخِّنة R' }, symbol: 'R', spec: '10 Ω' },
      { id: 'therm', kind: 'thermometer', label: { fr: 'Thermomètre', ar: 'محرار' }, symbol: '°C', spec: 'ΔT' },
      {
        id: 'dist-cap',
        kind: 'capacitor',
        label: { fr: 'Condensateur', ar: 'مكثف' },
        symbol: 'C',
        spec: '10 µF',
        isDistractor: true,
        distractorHint: {
          fr: 'Un condensateur idéal ne dissipe pas d’énergie par effet Joule.',
          ar: 'المكثف المثالي لا يبدد الطاقة بمفعول جول.',
        },
      },
    ],
    slots: [
      slot('s-gen', 'gen', 18, 52, [-2.6, 0, 0], { fr: 'Générateur', ar: 'المولد' }, { fr: 'Fournit l’énergie', ar: 'يوفر الطاقة' }),
      slot('s-amm', 'amm', 48, 22, [0, 0, -1.2], { fr: 'Ampèremètre', ar: 'الأمبيرمتر' }, { fr: 'Mesure I', ar: 'يقيس I' }),
      slot('s-res', 'res', 78, 52, [2.2, 0, 0], { fr: 'Résistance R', ar: 'المقاومة R' }, { fr: 'Dissipateur thermique', ar: 'تبدد الطاقة الحرارية' }),
      slot('s-therm', 'therm', 78, 80, [2.2, 0, 1.4], { fr: 'Thermomètre', ar: 'المحرار' }, { fr: 'Mesure ΔT', ar: 'يقيس ΔT' }),
    ],
    connections: [
      conn('c1', 's-gen', 's-amm', 'wire-red'),
      conn('c2', 's-amm', 's-res', 'wire-red'),
      conn('c3', 's-res', 's-gen', 'wire-black'),
      conn('c4', 's-res', 's-therm', 'mechanical-link', { fr: 'Transfert thermique', ar: 'انتقال حراري' }),
    ],
    successMessage: {
      fr: 'Banc effet Joule prêt ! Vérifiez que l’énergie thermique croît en R·I²·Δt.',
      ar: 'منضدة مفعول جول جاهزة! تحقق من أن الطاقة الحرارية تتناسب مع R·I²·Δt.',
    },
  }),

  'short-circuit-safety': bp({
    labId: 'short-circuit-safety',
    domain: 'Électricité',
    title: {
      fr: 'Protection contre le court-circuit par fusible',
      ar: 'الوقاية من الدارة القصيرة باستعمال الصهيرة',
    },
    instruction: {
      fr: 'Montez la pile, le fusible de protection en série, l’interrupteur et la lampe.',
      ar: 'ركّب العمود والصهيرة على التوالي والقاطع والمصباح.',
    },
    safetyTip: {
      fr: 'En cas de court-circuit, le fusible fond et ouvre le circuit pour éviter un incendie.',
      ar: 'عند حدوث دارة قصيرة تنصهر الصهيرة وتفتح الدارة لتفادي الحريق.',
    },
    parts: [
      { id: 'bat', kind: 'battery', label: { fr: 'Pile 6 V', ar: 'عمود 6 V' }, symbol: 'G', spec: '6 V' },
      { id: 'fuse', kind: 'resistor', label: { fr: 'Fusible calibré 1 A', ar: 'صهيرة معيرة 1 A' }, symbol: 'F', spec: '1 A max' },
      { id: 'sw', kind: 'switch', label: { fr: 'Interrupteur K', ar: 'قاطع K' }, symbol: 'K', spec: 'ON/OFF' },
      { id: 'lamp', kind: 'lamp', label: { fr: 'Lampe 6 V', ar: 'مصباح 6 V' }, symbol: 'L', spec: '0,3 A' },
      {
        id: 'dist-wire',
        kind: 'diode',
        label: { fr: 'Fil de cuivre nu (shunt)', ar: 'سلك نحاسي عارٍ' },
        symbol: 'CC',
        spec: 'Court-circuit !',
        isDistractor: true,
        distractorHint: {
          fr: 'Un fil nu en dérivation sur la lampe provoque un court-circuit dangereux !',
          ar: 'سلك عارٍ على التوازي مع المصباح يسبب دارة قصيرة خطيرة!',
        },
      },
    ],
    slots: [
      slot('s-bat', 'bat', 18, 52, [-2.4, 0, 0], { fr: 'Pile', ar: 'العمود' }, { fr: 'Source', ar: 'المصدر' }),
      slot('s-fuse', 'fuse', 44, 22, [-0.6, 0, -1.2], { fr: 'Fusible', ar: 'الصهيرة' }, { fr: 'Protection série', ar: 'حماية على التوالي' }),
      slot('s-sw', 'sw', 74, 22, [1.6, 0, -1.2], { fr: 'Interrupteur', ar: 'القاطع' }, { fr: 'Commande', ar: 'التحكم' }),
      slot('s-lamp', 'lamp', 60, 76, [0.6, 0, 1.2], { fr: 'Lampe', ar: 'المصباح' }, { fr: 'Récepteur', ar: 'المستقبل' }),
    ],
    connections: seriesLoop4('s-bat', 's-fuse', 's-sw', 's-lamp'),
    successMessage: {
      fr: 'Circuit protégé par fusible prêt ! Simulez un court-circuit pour observer la fusion du fusible.',
      ar: 'الدارة المحمية بالصهيرة جاهزة! حاكِ دارة قصيرة لملاحظة انصهار الصهيرة.',
    },
  }),

  'voltage-additivity-series': bp({
    labId: 'voltage-additivity-series',
    domain: 'Électricité',
    title: {
      fr: 'Loi d’additivité des tensions (U_G = U₁ + U₂)',
      ar: 'قانون إضافية التوترات (U_G = U₁ + U₂)',
    },
    instruction: {
      fr: 'Montez la pile et les deux lampes L₁ et L₂ en série, puis placez le voltmètre en dérivation.',
      ar: 'ركّب العمود والمصباحين L₁ و L₂ على التوالي، ثم ضع الفولطمتر على التوازي.',
    },
    safetyTip: {
      fr: 'Vérifiez la polarité du voltmètre pour obtenir des valeurs positives.',
      ar: 'تحقق من قطبية الفولطمتر للحصول على قيم موجبة.',
    },
    parts: [
      { id: 'bat', kind: 'battery', label: { fr: 'Pile 6 V', ar: 'عمود 6 V' }, symbol: 'G', spec: '6 V' },
      { id: 'l1', kind: 'lamp', label: { fr: 'Lampe L₁', ar: 'مصباح L₁' }, symbol: 'L₁', spec: '3,5 V' },
      { id: 'l2', kind: 'lamp', label: { fr: 'Lampe L₂', ar: 'مصباح L₂' }, symbol: 'L₂', spec: '2,5 V' },
      { id: 'volt', kind: 'voltmeter', label: { fr: 'Voltmètre', ar: 'فولطمتر' }, symbol: 'V', spec: 'U₁, U₂, U_G' },
      {
        id: 'dist-amm',
        kind: 'ammeter',
        label: { fr: 'Ampèremètre', ar: 'أمبيرمتر' },
        symbol: 'A',
        spec: 'Courant I',
        isDistractor: true,
        distractorHint: {
          fr: 'Pour vérifier la loi d’additivité des tensions, il faut un voltmètre en dérivation.',
          ar: 'للتحقق من قانون إضافية التوترات نحتاج إلى فولطمتر على التوازي.',
        },
      },
    ],
    slots: [
      slot('s-bat', 'bat', 18, 52, [-2.6, 0, 0], { fr: 'Pile', ar: 'العمود' }, { fr: 'Tension U_G', ar: 'التوتر U_G' }),
      slot('s-l1', 'l1', 48, 22, [0, 0, -1.2], { fr: 'Lampe L₁', ar: 'المصباح L₁' }, { fr: 'Tension U₁', ar: 'التوتر U₁' }),
      slot('s-l2', 'l2', 80, 52, [2.4, 0, 0], { fr: 'Lampe L₂', ar: 'المصباح L₂' }, { fr: 'Tension U₂', ar: 'التوتر U₂' }),
      slot('s-volt', 'volt', 48, 80, [0, 0, 1.4], { fr: 'Voltmètre', ar: 'الفولطمتر' }, { fr: 'Mesure U', ar: 'يقيس التوتر' }),
    ],
    connections: [
      conn('c1', 's-bat', 's-l1', 'wire-red'),
      conn('c2', 's-l1', 's-l2', 'wire-red'),
      conn('c3', 's-l2', 's-bat', 'wire-black'),
      conn('c4', 's-l1', 's-volt', 'wire-blue'),
    ],
    successMessage: {
      fr: 'Circuit série prêt ! Vérifiez que U_G = U₁ + U₂.',
      ar: 'الدارة المتوالية جاهزة! تحقق من أن U_G = U₁ + U₂.',
    },
  }),

  'circuit-global-behavior': bp({
    labId: 'circuit-global-behavior',
    domain: 'Électricité',
    title: {
      fr: 'Bilan de puissances d’un circuit (Générateur + Moteur + R)',
      ar: 'حصيلة القدرات في دارة كهربائية (مولد + محرك + R)',
    },
    instruction: {
      fr: 'Câblez en série le générateur (E, r), l’ampèremètre, la résistance R et le récepteur actif (E′, r′).',
      ar: 'ركّب على التوالي المولد (E, r) والأمبيرمتر والمقاومة R والمستقبل النشيط (E′, r′).',
    },
    safetyTip: {
      fr: 'Assurez-vous que E > E′ afin que le courant circule dans le sens moteur.',
      ar: 'تأكد من أن E > E′ لكي يمر التيار في المنحى المحرك.',
    },
    parts: [
      { id: 'gen', kind: 'generator', label: { fr: 'Générateur (E, r)', ar: 'مولد (E, r)' }, symbol: 'E,r', spec: '12 V ; 1 Ω' },
      { id: 'amm', kind: 'ammeter', label: { fr: 'Ampèremètre', ar: 'أمبيرمتر' }, symbol: 'A', spec: 'I = (E-E′)/ΣR' },
      { id: 'res', kind: 'resistor', label: { fr: 'Résistance R', ar: 'مقاومة R' }, symbol: 'R', spec: '10 Ω' },
      { id: 'mot', kind: 'inductor', label: { fr: 'Moteur / Électrolyseur (E′, r′)', ar: 'محرك / محلل كهربائي (E′, r′)' }, symbol: 'M', spec: '4 V ; 2 Ω' },
      {
        id: 'dist-cap',
        kind: 'capacitor',
        label: { fr: 'Condensateur', ar: 'مكثف' },
        symbol: 'C',
        spec: 'Bloque DC',
        isDistractor: true,
        distractorHint: {
          fr: 'En régime permanent continu, un condensateur ouvre le circuit (I = 0).',
          ar: 'في النظام الدائم المستمر يفتح المكثف الدارة فيصبح I = 0.',
        },
      },
    ],
    slots: [
      slot('s-gen', 'gen', 18, 52, [-2.6, 0, 0], { fr: 'Générateur', ar: 'المولد' }, { fr: 'Puissance P_g = E·I', ar: 'القدرة الكلية E·I' }),
      slot('s-amm', 'amm', 44, 22, [-0.6, 0, -1.2], { fr: 'Ampèremètre', ar: 'الأمبيرمتر' }, { fr: 'Mesure I', ar: 'يقيس I' }),
      slot('s-res', 'res', 76, 22, [1.8, 0, -1.2], { fr: 'Résistance R', ar: 'المقاومة R' }, { fr: 'Effet Joule R·I²', ar: 'مفعول جول' }),
      slot('s-mot', 'mot', 60, 76, [0.8, 0, 1.2], { fr: 'Récepteur (E′, r′)', ar: 'المستقبل (E′, r′)' }, { fr: 'Puissance utile E′·I', ar: 'القدرة النافعة E′·I' }),
    ],
    connections: seriesLoop4('s-gen', 's-amm', 's-res', 's-mot'),
    successMessage: {
      fr: 'Circuit global assemblé ! Calculez le rendement η = P_u / P_g.',
      ar: 'تم تركيب الدارة الكاملة! احسب المردود η = P_u / P_g.',
    },
  }),

  'electric-energy-billing': bp({
    labId: 'electric-energy-billing',
    domain: 'Électricité',
    title: {
      fr: 'Compteur d’énergie électrique (kWh) & Facture',
      ar: 'عداد الطاقة الكهربائية (kWh) وحساب الفاتورة',
    },
    instruction: {
      fr: 'Reliez le secteur 220 V au compteur d’énergie (constante C), puis à la lampe et au chronomètre.',
      ar: 'صل الشبكة 220 V بعداد الطاقة (الثابتة C) ثم بالمصباح والميقات.',
    },
    safetyTip: {
      fr: 'Ne surchargez pas la multiprise : vérifiez P_totale ≤ P_max.',
      ar: 'لا تفرط في تحميل المأخذ المتعدد: تحقق من P_totale ≤ P_max.',
    },
    parts: [
      { id: 'gbf', kind: 'gbf', label: { fr: 'Secteur 220 V ~', ar: 'الشبكة 220 V ~' }, symbol: '220V', spec: '50 Hz' },
      { id: 'meter', kind: 'ammeter', label: { fr: 'Compteur à disque (C Wh/tr)', ar: 'عداد ذو قرص (C Wh/tr)' }, symbol: 'kWh', spec: 'E = n·C' },
      { id: 'lamp', kind: 'lamp', label: { fr: 'Appareil domestique', ar: 'جهاز منزلي' }, symbol: 'P', spec: '1000 W' },
      { id: 'chr', kind: 'chrono', label: { fr: 'Chronomètre', ar: 'ميقات' }, symbol: 't', spec: 'Durée Δt' },
      {
        id: 'dist-bat',
        kind: 'battery',
        label: { fr: 'Pile 4,5 V', ar: 'عمود 4.5 V' },
        symbol: 'DC',
        spec: '4,5 V',
        isDistractor: true,
        distractorHint: {
          fr: 'Un compteur domestique fonctionne sur le secteur alternatif 220 V.',
          ar: 'العداد المنزلي يعمل على الشبكة المتناوبة 220 V.',
        },
      },
    ],
    slots: [
      slot('s-gbf', 'gbf', 18, 52, [-2.6, 0, 0], { fr: 'Secteur', ar: 'الشبكة' }, { fr: 'Alimentation 220 V', ar: 'تغذية 220 V' }),
      slot('s-meter', 'meter', 48, 24, [0, 0, -1.2], { fr: 'Compteur', ar: 'العداد' }, { fr: 'Compte n tours', ar: 'يعد الدورات n' }),
      slot('s-lamp', 'lamp', 80, 52, [2.4, 0, 0], { fr: 'Appareil', ar: 'الجهاز' }, { fr: 'Consomme E = P·t', ar: 'يستهلك E = P·t' }),
      slot('s-chr', 'chr', 48, 80, [0, 0, 1.4], { fr: 'Chronomètre', ar: 'الميقات' }, { fr: 'Mesure t', ar: 'يقيس المدة t' }),
    ],
    connections: [
      conn('c1', 's-gbf', 's-meter', 'wire-red'),
      conn('c2', 's-meter', 's-lamp', 'wire-red'),
      conn('c3', 's-lamp', 's-gbf', 'wire-blue'),
    ],
    successMessage: {
      fr: 'Compteur prêt ! Calculez E = n × C et le montant de la facture ONEE.',
      ar: 'العداد جاهز! احسب الطاقة E = n × C وقيمة الفاتورة.',
    },
  }),

  'conductors-insulators-bench': bp({
    labId: 'conductors-insulators-bench',
    domain: 'Électricité',
    title: {
      fr: 'Banc de test : conducteurs et isolants électriques',
      ar: 'منضدة اختبار الموصلات والعوازل الكهربائية',
    },
    instruction: {
      fr: 'Assemblez la pile, la lampe témoin et le porte-échantillon en série pour tester chaque matériau.',
      ar: 'ركّب العمود والمصباح الشاهد وحامل العينة على التوالي لاختبار كل مادة.',
    },
    safetyTip: {
      fr: 'N’utilisez jamais la tension du secteur pour tester des matériaux : utilisez une pile basse tension.',
      ar: 'لا تستعمل أبداً توتر الشبكة المنزلية لاختبار المواد؛ استعمل عموداً ذا توتر منخفض.',
    },
    parts: [
      { id: 'bat', kind: 'battery', label: { fr: 'Pile 4,5 V', ar: 'عمود 4.5 V' }, symbol: 'G', spec: '4,5 V' },
      { id: 'lamp', kind: 'lamp', label: { fr: 'Lampe témoin', ar: 'مصباح شاهد' }, symbol: 'L', spec: 'S’allume si conducteur' },
      { id: 'sample', kind: 'resistor', label: { fr: 'Échantillon à tester', ar: 'العينة المختبرة' }, symbol: '?', spec: 'Cu / Bois / Plastique' },
      {
        id: 'dist-volt',
        kind: 'voltmeter',
        label: { fr: 'Voltmètre en série', ar: 'فولطمتر على التوالي' },
        symbol: 'V',
        spec: 'Bloque le courant',
        isDistractor: true,
        distractorHint: {
          fr: 'Un voltmètre en série empêcherait la lampe de s’allumer même avec un bon conducteur.',
          ar: 'الفولطمتر على التوالي يمنع اشتعال المصباح حتى مع موصل جيد.',
        },
      },
    ],
    slots: [
      slot('s-bat', 'bat', 20, 52, [-2.4, 0, 0], { fr: 'Pile', ar: 'العمود' }, { fr: 'Source', ar: 'المصدر' }),
      slot('s-sample', 'sample', 52, 24, [0, 0, -1.2], { fr: 'Échantillon', ar: 'العينة' }, { fr: 'Conducteur ou isolant ?', ar: 'موصل أم عازل؟' }),
      slot('s-lamp', 'lamp', 80, 52, [2.4, 0, 0], { fr: 'Lampe témoin', ar: 'المصباح الشاهد' }, { fr: 'Détecte le courant', ar: 'يكشف مرور التيار' }),
    ],
    connections: [
      conn('c1', 's-bat', 's-sample', 'wire-red'),
      conn('c2', 's-sample', 's-lamp', 'wire-red'),
      conn('c3', 's-lamp', 's-bat', 'wire-black'),
    ],
    successMessage: {
      fr: 'Banc de test prêt ! Classez les matériaux en conducteurs et isolants.',
      ar: 'منضدة الاختبار جاهزة! صنّف المواد إلى موصلات وعوازل.',
    },
  }),

  'dc-current-electrons-tc': bp({
    labId: 'dc-current-electrons-tc',
    domain: 'Électricité',
    title: {
      fr: 'Courant continu, électrons et charge Q = I·Δt',
      ar: 'التيار المستمر، الإلكترونات والشحنة Q = I·Δt',
    },
    instruction: {
      fr: 'Branchez le générateur DC, l’ampèremètre, la résistance de charge et le chronomètre pour calculer Q = I·Δt.',
      ar: 'ركّب المولد المستمر والأمبيرمتر والمقاومة والميقات لحساب الشحنة Q = I·Δt.',
    },
    safetyTip: {
      fr: 'Les électrons circulent de la borne (-) vers la borne (+), en sens inverse du courant conventionnel I.',
      ar: 'تنتقل الإلكترونات من القطب (-) نحو القطب (+) عكس المنحى الاصطلاحي للتيار I.',
    },
    parts: [
      { id: 'gen', kind: 'generator', label: { fr: 'Générateur DC', ar: 'مولد مستمر' }, symbol: 'G', spec: '6 V' },
      { id: 'amm', kind: 'ammeter', label: { fr: 'Ampèremètre', ar: 'أمبيرمتر' }, symbol: 'A', spec: 'I (A)' },
      { id: 'res', kind: 'resistor', label: { fr: 'Conducteur métallique', ar: 'موصل فلزي' }, symbol: 'R', spec: '20 Ω' },
      { id: 'chr', kind: 'chrono', label: { fr: 'Chronomètre', ar: 'ميقات' }, symbol: 'Δt', spec: 'Q = I·Δt' },
      {
        id: 'dist-gbf',
        kind: 'gbf',
        label: { fr: 'GBF alternatif', ar: 'مولد متناوب' },
        symbol: '~',
        spec: 'AC',
        isDistractor: true,
        distractorHint: {
          fr: 'Cette séance porte sur le courant électrique continu (DC), pas alternatif.',
          ar: 'هذه التجربة تخص التيار الكهربائي المستمر وليس المتناوب.',
        },
      },
    ],
    slots: [
      slot('s-gen', 'gen', 18, 52, [-2.6, 0, 0], { fr: 'Générateur DC', ar: 'المولد المستمر' }, { fr: 'Met en mouvement les e⁻', ar: 'يحرك الإلكترونات' }),
      slot('s-amm', 'amm', 50, 22, [0, 0, -1.2], { fr: 'Ampèremètre', ar: 'الأمبيرمتر' }, { fr: 'Mesure I', ar: 'يقيس I' }),
      slot('s-res', 'res', 82, 52, [2.6, 0, 0], { fr: 'Conducteur R', ar: 'الموصل R' }, { fr: 'Porteurs de charge', ar: 'حملات الشحنة' }),
      slot('s-chr', 'chr', 50, 80, [0, 0, 1.4], { fr: 'Chronomètre', ar: 'الميقات' }, { fr: 'Mesure Δt', ar: 'يقيس Δt' }),
    ],
    connections: [
      conn('c1', 's-gen', 's-amm', 'wire-red'),
      conn('c2', 's-amm', 's-res', 'wire-red'),
      conn('c3', 's-res', 's-gen', 'wire-black'),
    ],
    successMessage: {
      fr: 'Circuit prêt ! Calculez la charge Q = I·Δt et le nombre d’électrons N = Q / e.',
      ar: 'الدارة جاهزة! احسب الشحنة Q = I·Δt وعدد الإلكترونات N = Q / e.',
    },
  }),

  'voltage-oscilloscope-tc': bp({
    labId: 'voltage-oscilloscope-tc',
    domain: 'Électricité',
    title: {
      fr: 'Oscilloscope TC — Période T, Fréquence f et Valeur efficace',
      ar: 'راسم التذبذب (جذع مشترك) — الدور T والتردد f والقيمة الفعالة',
    },
    instruction: {
      fr: 'Reliez le GBF à l’oscilloscope et branchez le voltmètre en dérivation pour vérifier U_max = √2·U_eff.',
      ar: 'صل المولد براسم التذبذب والفولطمتر على التوازي للتحقق من U_max = √2·U_eff.',
    },
    safetyTip: {
      fr: 'Réglez le couplage sur DC ou AC selon la nature de la tension observée.',
      ar: 'اضبط زر الاقتران على DC أو AC حسب طبيعة التوتر المدروس.',
    },
    parts: [
      { id: 'gbf', kind: 'gbf', label: { fr: 'GBF (sinus / carré / triangle)', ar: 'مولد إشارات GBF' }, symbol: 'GBF', spec: '100 Hz' },
      { id: 'osc', kind: 'oscilloscope', label: { fr: 'Oscilloscope bicourbe', ar: 'راسم التذبذب' }, symbol: 'OSC', spec: 'S_h & S_v' },
      { id: 'volt', kind: 'voltmeter', label: { fr: 'Multimètre (Voltmètre AC)', ar: 'فولطمتر AC' }, symbol: 'V~', spec: 'U_eff' },
      {
        id: 'dist-amm',
        kind: 'ammeter',
        label: { fr: 'Ampèremètre en dérivation', ar: 'أمبيرمتر على التوازي' },
        symbol: 'A',
        spec: 'Court-circuit !',
        isDistractor: true,
        distractorHint: {
          fr: 'Un ampèremètre en dérivation sur un GBF provoque un court-circuit.',
          ar: 'تركيب الأمبيرمتر على التوازي مع المولد يسبب دارة قصيرة.',
        },
      },
    ],
    slots: [
      slot('s-gbf', 'gbf', 20, 52, [-2.4, 0, 0], { fr: 'GBF', ar: 'مولد GBF' }, { fr: 'Tension périodique', ar: 'توتر دوري' }),
      slot('s-osc', 'osc', 62, 28, [1.2, 0, -1.0], { fr: 'Oscilloscope', ar: 'راسم التذبذب' }, { fr: 'Mesure T et U_max', ar: 'يقيس T و U_max' }),
      slot('s-volt', 'volt', 62, 76, [1.2, 0, 1.2], { fr: 'Voltmètre', ar: 'الفولطمتر' }, { fr: 'Mesure U_eff', ar: 'يقيس U_eff' }),
    ],
    connections: [
      conn('c1', 's-gbf', 's-osc', 'wire-red'),
      conn('c2', 's-gbf', 's-volt', 'wire-blue'),
    ],
    successMessage: {
      fr: 'Oscilloscope prêt ! Mesurez T = X·S_h, f = 1/T et U_max = Y·S_v.',
      ar: 'راسم التذبذب جاهز! قِس T = X·S_h و f = 1/T و U_max = Y·S_v.',
    },
  }),

  'primary-circuit': bp({
    labId: 'primary-circuit',
    domain: 'Électricité',
    title: {
      fr: 'Circuit électrique simple (Pile, Interrupteur, Lampe)',
      ar: 'الدارة الكهربائية البسيطة (عمود، قاطع، مصباح)',
    },
    instruction: {
      fr: 'Assemblez une boucle fermée avec la pile, l’interrupteur et la lampe pour allumer la lampe.',
      ar: 'ركّب حلقة مغلقة باستعمال العمود وقاطع التيار والمصباح لإشعال المصباح.',
    },
    safetyTip: {
      fr: 'Ne reliez jamais directement les deux bornes de la pile avec un fil sans lampe (court-circuit).',
      ar: 'لا تصل أبداً مربطي العمود مباشرة بسلك دون مصباح (دارة قصيرة).',
    },
    parts: [
      { id: 'bat', kind: 'battery', label: { fr: 'Pile 4,5 V', ar: 'عمود 4.5 V' }, symbol: 'G', spec: '4,5 V' },
      { id: 'sw', kind: 'switch', label: { fr: 'Interrupteur', ar: 'قاطع التيار' }, symbol: 'K', spec: 'Ouvre/Ferme' },
      { id: 'lamp', kind: 'lamp', label: { fr: 'Lampe', ar: 'مصباح' }, symbol: 'L', spec: '4,5 V' },
      {
        id: 'dist-mag',
        kind: 'magnet',
        label: { fr: 'Aimant', ar: 'مغناطيس' },
        symbol: 'N-S',
        spec: 'Non électrique',
        isDistractor: true,
        distractorHint: {
          fr: 'Un aimant ne fait pas partie d’un circuit électrique simple d’éclairage.',
          ar: 'المغناطيس لا ينتمي إلى مكونات الدارة الكهربائية البسيطة.',
        },
      },
    ],
    slots: [
      slot('s-bat', 'bat', 20, 52, [-2.4, 0, 0], { fr: 'Pile', ar: 'العمود' }, { fr: 'Générateur', ar: 'مولد' }),
      slot('s-sw', 'sw', 52, 24, [0, 0, -1.2], { fr: 'Interrupteur', ar: 'القاطع' }, { fr: 'Commande', ar: 'يتحكم في الإضاءة' }),
      slot('s-lamp', 'lamp', 80, 52, [2.4, 0, 0], { fr: 'Lampe', ar: 'المصباح' }, { fr: 'Récepteur', ar: 'مستقبل' }),
    ],
    connections: [
      conn('c1', 's-bat', 's-sw', 'wire-red'),
      conn('c2', 's-sw', 's-lamp', 'wire-red'),
      conn('c3', 's-lamp', 's-bat', 'wire-black'),
    ],
    successMessage: {
      fr: 'Bravo ! Fermez l’interrupteur pour voir la lampe s’allumer.',
      ar: 'أحسنت! أغلق قاطع التيار لترى المصباح يضيء.',
    },
  }),

  'magnetic-field-solenoid': bp({
    labId: 'magnetic-field-solenoid',
    domain: 'Électricité',
    title: {
      fr: 'Champ magnétique créé par un solénoïde (B = μ₀·n·I)',
      ar: 'المجال المغناطيسي المحدث من طرف ملف لولبي (B = μ₀·n·I)',
    },
    instruction: {
      fr: 'Alimentez le solénoïde en série avec le générateur DC et l’ampèremètre, puis placez la boussole dans l’axe.',
      ar: 'غذِّ الملف اللولبي على التوالي بالمولد المستمر والأمبيرمتر، ثم ضع البوصلة في محوره.',
    },
    safetyTip: {
      fr: 'Éloignez tout objet ferromagnétique susceptible de perturber la boussole.',
      ar: 'أبعد أي جسم حديدي قد يشوش على إبرة البوصلة.',
    },
    parts: [
      { id: 'gen', kind: 'generator', label: { fr: 'Générateur DC', ar: 'مولد مستمر' }, symbol: 'G', spec: '0–5 A' },
      { id: 'amm', kind: 'ammeter', label: { fr: 'Ampèremètre', ar: 'أمبيرمتر' }, symbol: 'A', spec: 'I (A)' },
      { id: 'sol', kind: 'solenoid', label: { fr: 'Solénoïde (N spires)', ar: 'ملف لولبي (N لفة)' }, symbol: 'Sol', spec: 'n = N/L' },
      { id: 'comp', kind: 'compass', label: { fr: 'Aiguille aimantée / Teslamètre', ar: 'إبرة ممغنطة / تسلا متر' }, symbol: 'B', spec: 'Sens de B' },
      {
        id: 'dist-cap',
        kind: 'capacitor',
        label: { fr: 'Condensateur', ar: 'مكثف' },
        symbol: 'C',
        spec: '100 µF',
        isDistractor: true,
        distractorHint: {
          fr: 'Un condensateur bloque le courant continu dans le solénoïde.',
          ar: 'المكثف يمنع مرور التيار المستمر في الملف اللولبي.',
        },
      },
    ],
    slots: [
      slot('s-gen', 'gen', 18, 52, [-2.6, 0, 0], { fr: 'Générateur', ar: 'المولد' }, { fr: 'Fournit I', ar: 'يوفر التيار I' }),
      slot('s-amm', 'amm', 46, 22, [-0.4, 0, -1.2], { fr: 'Ampèremètre', ar: 'الأمبيرمتر' }, { fr: 'Mesure I', ar: 'يقيس I' }),
      slot('s-sol', 'sol', 76, 52, [2.0, 0, 0], { fr: 'Solénoïde', ar: 'الملف اللولبي' }, { fr: 'Crée le champ B', ar: 'يولد المجال B' }),
      slot('s-comp', 'comp', 76, 80, [2.0, 0, 1.4], { fr: 'Boussole', ar: 'البوصلة' }, { fr: 'Indique le sens de B', ar: 'تحدد منحى B' }),
    ],
    connections: [
      conn('c1', 's-gen', 's-amm', 'wire-red'),
      conn('c2', 's-amm', 's-sol', 'wire-red'),
      conn('c3', 's-sol', 's-gen', 'wire-black'),
      conn('c4', 's-sol', 's-comp', 'optical-ray', { fr: 'Lignes de champ B', ar: 'خطوط المجال B' }),
    ],
    successMessage: {
      fr: 'Solénoïde prêt ! Vérifiez la règle de la main droite et B = μ₀·(N/L)·I.',
      ar: 'الملف اللولبي جاهز! تحقق من قاعدة اليد اليمنى ومن B = μ₀·(N/L)·I.',
    },
  }),

  'magnet-properties': bp({
    labId: 'magnet-properties',
    domain: 'Électricité',
    title: {
      fr: 'Propriétés des aimants et pôles magnétiques',
      ar: 'خاصيات المغناطيس والقطبان المغناطيسيان',
    },
    instruction: {
      fr: 'Placez l’aimant droit sur la paillasse, la boussole d’exploration et la règle graduée pour observer l’attraction/répulsion.',
      ar: 'ضع المغناطيس المستقيمي والبوصلة والمسطرة المدرجة لملاحظة التجاذب والتنافر.',
    },
    safetyTip: {
      fr: 'Évitez de faire tomber les aimants : les chocs affaiblissent leur aimantation.',
      ar: 'تجنب إسقاط المغناطيس لأن الصدمات تضعف تمغنطه.',
    },
    parts: [
      { id: 'mag', kind: 'magnet', label: { fr: 'Aimant droit (N-S)', ar: 'مغناطيس مستقيمي (N-S)' }, symbol: 'N-S', spec: 'Permanent' },
      { id: 'comp', kind: 'compass', label: { fr: 'Boussole', ar: 'بوصلة' }, symbol: '🧭', spec: 'Pôle Nord' },
      { id: 'rul', kind: 'ruler', label: { fr: 'Règle graduée', ar: 'مسطرة مدرجة' }, symbol: 'cm', spec: 'Distance d' },
      {
        id: 'dist-bat',
        kind: 'battery',
        label: { fr: 'Pile électrique', ar: 'عمود كهربائي' },
        symbol: '4.5V',
        spec: 'Inutile ici',
        isDistractor: true,
        distractorHint: {
          fr: 'Un aimant permanent crée son champ magnétique sans aucune pile.',
          ar: 'المغناطيس الدائم يولد مجاله المغناطيسي دون الحاجة إلى عمود.',
        },
      },
    ],
    slots: [
      slot('s-mag', 'mag', 24, 50, [-2.2, 0, 0], { fr: 'Aimant droit', ar: 'المغناطيس' }, { fr: 'Source magnétique', ar: 'مصدر مغناطيسي' }),
      slot('s-rul', 'rul', 52, 74, [0, 0, 1.2], { fr: 'Règle', ar: 'المسطرة' }, { fr: 'Mesure la portée', ar: 'تقيس المسافة' }),
      slot('s-comp', 'comp', 78, 50, [2.2, 0, 0], { fr: 'Boussole', ar: 'البوصلة' }, { fr: 'Détecte les pôles', ar: 'تكشف الأقطاب' }),
    ],
    connections: [
      conn('c1', 's-mag', 's-comp', 'optical-ray', { fr: 'Interaction magnétique', ar: 'تأثير مغناطيسي' }),
      conn('c2', 's-mag', 's-rul', 'mechanical-link'),
    ],
    successMessage: {
      fr: 'Expérience prête ! Observez que deux pôles de même nom se repoussent et de noms contraires s’attirent.',
      ar: 'التجربة جاهزة! لاحظ أن القطبين المتماثلين يتنافران والمختلفين يتجاذبان.',
    },
  }),

  'bicycle-dynamo': bp({
    labId: 'bicycle-dynamo',
    domain: 'Électricité',
    title: {
      fr: 'Dynamo de vélo : induction électromagnétique',
      ar: 'دينامو الدراجة: التحريض الكهرومغناطيسي',
    },
    instruction: {
      fr: 'Associez l’aimant rotatif, la bobine de la dynamo et la lampe de phare pour produire de l’électricité par rotation.',
      ar: 'ركّب المغناطيس الدوار ووشيعة الدينامو ومصباح الدراجة لإنتاج الكهرباء بالدوران.',
    },
    safetyTip: {
      fr: 'Plus la vitesse de rotation augmente, plus la tension produite et l’éclat de la lampe augmentent.',
      ar: 'كلما زادت سرعة الدوران ازداد التوتر المنتج وشدة إضاءة المصباح.',
    },
    parts: [
      { id: 'mag', kind: 'magnet', label: { fr: 'Aimant rotatif (rotor)', ar: 'مغناطيس دوار' }, symbol: 'N-S', spec: 'Galet' },
      { id: 'ind', kind: 'inductor', label: { fr: 'Bobine fixe (stator)', ar: 'وشيعة ثابتة' }, symbol: 'L', spec: 'Induction' },
      { id: 'lamp', kind: 'lamp', label: { fr: 'Phare de vélo', ar: 'مصباح الدراجة' }, symbol: 'L', spec: '6 V – 3 W' },
      {
        id: 'dist-bat',
        kind: 'battery',
        label: { fr: 'Pile 4,5 V', ar: 'عمود 4.5 V' },
        symbol: 'Pile',
        spec: 'Pas de pile !',
        isDistractor: true,
        distractorHint: {
          fr: 'La dynamo produit elle-même l’électricité grâce à l’aimant en rotation devant la bobine, sans pile.',
          ar: 'الدينامو ينتج الكهرباء بنفسه بفضل دوران المغناطيس أمام الوشيعة دون عمود.',
        },
      },
    ],
    slots: [
      slot('s-mag', 'mag', 20, 50, [-2.4, 0, 0], { fr: 'Rotor (Aimant)', ar: 'المغناطيس الدوار' }, { fr: 'Énergie mécanique', ar: 'طاقة ميكانيكية' }),
      slot('s-ind', 'ind', 52, 50, [0, 0, 0], { fr: 'Bobine', ar: 'الوشيعة' }, { fr: 'Convertisseur', ar: 'محول الطاقة' }),
      slot('s-lamp', 'lamp', 82, 50, [2.4, 0, 0], { fr: 'Phare', ar: 'المصباح' }, { fr: 'S’éclaire en roulant', ar: 'يضيء عند الدوران' }),
    ],
    connections: [
      conn('c1', 's-mag', 's-ind', 'mechanical-link', { fr: 'Rotation → Induction', ar: 'دوران ← تحريض' }),
      conn('c2', 's-ind', 's-lamp', 'wire-red', { fr: 'Courant induit', ar: 'تيار متحرض' }),
    ],
    successMessage: {
      fr: 'Dynamo prête ! Faites tourner le galet pour éclairer le phare.',
      ar: 'الدينامو جاهز! أدر العجلة لإشعال المصباح.',
    },
  }),

  'home-electricity-meter': bp({
    labId: 'home-electricity-meter',
    domain: 'Électricité',
    title: {
      fr: 'Compteur électrique domestique ONEE',
      ar: 'العداد الكهربائي المنزلي ONEE',
    },
    instruction: {
      fr: 'Reliez l’arrivée électrique au compteur kWh, au disjoncteur puis aux appareils domestiques.',
      ar: 'صل مدخل الكهرباء بالعداد ثم بالفاصل ثم بالأجهزة المنزلية.',
    },
    safetyTip: {
      fr: 'Ne touchez jamais aux fils dénudés et coupez le disjoncteur avant toute intervention.',
      ar: 'لا تلمس الأسلاك العارية واقطع الفاصل قبل أي تدخل.',
    },
    parts: [
      { id: 'gbf', kind: 'gbf', label: { fr: 'Réseau ONEE 220 V', ar: 'شبكة ONEE 220 V' }, symbol: '220V', spec: 'Arrivée' },
      { id: 'meter', kind: 'ammeter', label: { fr: 'Compteur kWh', ar: 'عداد kWh' }, symbol: 'kWh', spec: 'Index' },
      { id: 'sw', kind: 'switch', label: { fr: 'Disjoncteur principal', ar: 'الفاصل الرئيسي' }, symbol: 'DJ', spec: 'Sécurité' },
      { id: 'lamp', kind: 'lamp', label: { fr: 'Éclairage maison', ar: 'إنارة المنزل' }, symbol: 'L', spec: 'Consommation' },
      {
        id: 'dist-solar',
        kind: 'solar-panel',
        label: { fr: 'Panneau solaire jouet', ar: 'لوح شمسي صغير' },
        symbol: 'PV',
        spec: '1,5 V',
        isDistractor: true,
        distractorHint: {
          fr: 'Le compteur ONEE mesure l’énergie fournie par le réseau 220 V.',
          ar: 'عداد ONEE يقيس الطاقة المزودة من الشبكة المنزلية 220 V.',
        },
      },
    ],
    slots: [
      slot('s-gbf', 'gbf', 16, 52, [-2.8, 0, 0], { fr: 'Réseau', ar: 'الشبكة' }, { fr: 'Entrée 220 V', ar: 'مدخل 220 V' }),
      slot('s-meter', 'meter', 42, 26, [-0.8, 0, -1.0], { fr: 'Compteur', ar: 'العداد' }, { fr: 'Mesure kWh', ar: 'يقيس kWh' }),
      slot('s-sw', 'sw', 68, 26, [1.2, 0, -1.0], { fr: 'Disjoncteur', ar: 'الفاصل' }, { fr: 'Coupe-circuit', ar: 'حماية' }),
      slot('s-lamp', 'lamp', 82, 66, [2.4, 0, 1.0], { fr: 'Maison', ar: 'المنزل' }, { fr: 'Appareils', ar: 'الأجهزة' }),
    ],
    connections: seriesLoop4('s-gbf', 's-meter', 's-sw', 's-lamp'),
    successMessage: {
      fr: 'Installation prête ! Relevez l’index du compteur et estimez la facture mensuelle.',
      ar: 'التركيب جاهز! اقرأ مؤشر العداد واحسب الفاتورة الشهرية.',
    },
  }),

  'magnetic-field-superposition': bp({
    labId: 'magnetic-field-superposition',
    domain: 'Électricité',
    title: {
      fr: 'Superposition de deux champs magnétiques (B = B₁ + B₂)',
      ar: 'تراكب مجالين مغناطيسيين (B = B₁ + B₂)',
    },
    instruction: {
      fr: 'Placez l’aimant droit (B₁), le solénoïde (B₂) perpendiculairement et la boussole au point M d’intersection.',
      ar: 'ضع المغناطيس المستقيمي (B₁) والملف اللولبي (B₂) بشكل متعامد، والبوصلة في نقطة التقاطع M.',
    },
    safetyTip: {
      fr: 'L’aiguille aimantée s’aligne toujours selon la somme vectorielle B = B₁ + B₂.',
      ar: 'تصطف الإبرة الممغنطة دائماً وفق المجموع المتجهي B = B₁ + B₂.',
    },
    parts: [
      { id: 'mag', kind: 'magnet', label: { fr: 'Aimant droit (champ B₁)', ar: 'مغناطيس مستقيمي (B₁)' }, symbol: 'B₁', spec: 'Horizontal' },
      { id: 'sol', kind: 'solenoid', label: { fr: 'Solénoïde (champ B₂)', ar: 'ملف لولبي (B₂)' }, symbol: 'B₂', spec: 'Perpendiculaire' },
      { id: 'comp', kind: 'compass', label: { fr: 'Boussole au point M', ar: 'بوصلة في النقطة M' }, symbol: 'B', spec: 'Résultante' },
      {
        id: 'dist-res',
        kind: 'resistor',
        label: { fr: 'Résistance isolée', ar: 'مقاومة معزولة' },
        symbol: 'R',
        spec: 'Pas de champ B',
        isDistractor: true,
        distractorHint: {
          fr: 'Une résistance non alimentée ne crée aucun champ magnétique.',
          ar: 'المقاومة غير المغذاة لا تولد أي مجال مغناطيسي.',
        },
      },
    ],
    slots: [
      slot('s-mag', 'mag', 20, 52, [-2.4, 0, 0], { fr: 'Source B₁', ar: 'مصدر B₁' }, { fr: 'Champ B₁', ar: 'المجال B₁' }),
      slot('s-sol', 'sol', 54, 22, [0.2, 0, -1.3], { fr: 'Source B₂', ar: 'مصدر B₂' }, { fr: 'Champ B₂', ar: 'المجال B₂' }),
      slot('s-comp', 'comp', 54, 62, [0.2, 0, 0.5], { fr: 'Point M', ar: 'النقطة M' }, { fr: 'Mesure B₁ + B₂', ar: 'تقيس B₁ + B₂' }),
    ],
    connections: [
      conn('c1', 's-mag', 's-comp', 'optical-ray', { fr: 'Vecteur B₁', ar: 'المتجهة B₁' }),
      conn('c2', 's-sol', 's-comp', 'optical-ray', { fr: 'Vecteur B₂', ar: 'المتجهة B₂' }),
    ],
    successMessage: {
      fr: 'Banc de superposition prêt ! Vérifiez la direction et la norme de B = B₁ + B₂.',
      ar: 'منضدة التراكب جاهزة! تحقق من اتجاه ومنظم المتجهة B = B₁ + B₂.',
    },
  }),

  // =========================================================================
  // OPTIQUE (11)
  // =========================================================================

  'thin-lens': bp({
    labId: 'thin-lens',
    domain: 'Optique',
    title: {
      fr: 'Banc d’optique — Lentille mince convergente (Relation de conjugaison)',
      ar: 'منضدة البصريات — العدسة الرقيقة المجمعة (علاقة التوافق)',
    },
    instruction: {
      fr: 'Alignez sur l’axe optique : la source lumineuse, l’objet lumineux AB, la lentille mince convergente et l’écran.',
      ar: 'صفّ على المحور البصري: المنبع الضوئي، الشيء AB، العدسة الرقيقة المجمعة والشاشة.',
    },
    safetyTip: {
      fr: 'Manipulez les lentilles par leur bord pour éviter les traces de doigts sur les faces optiques.',
      ar: 'أمسك العدسات من حافتها لتفادي ترك آثار الأصابع على وجهيها.',
    },
    parts: [
      { id: 'src', kind: 'lamp-source', label: { fr: 'Source lumineuse', ar: 'منبع ضوئي' }, symbol: 'S', spec: 'Lanterne' },
      { id: 'obj', kind: 'object-ab', label: { fr: 'Objet lumineux AB', ar: 'الشيء الضوئي AB' }, symbol: 'AB', spec: 'Lettre F' },
      { id: 'lens', kind: 'lens', label: { fr: 'Lentille convergente', ar: 'عدسة مجمعة' }, symbol: 'L+', spec: 'f′ = +10 cm' },
      { id: 'scr', kind: 'screen', label: { fr: 'Écran blanc', ar: 'شاشة بيضاء' }, symbol: 'E', spec: 'Image A′B′' },
      {
        id: 'dist-div',
        kind: 'mirror',
        label: { fr: 'Lentille divergente / Miroir opaque', ar: 'عدسة مفرقة / مرآة معتمة' },
        symbol: 'L-',
        spec: 'Image virtuelle',
        isDistractor: true,
        distractorHint: {
          fr: 'Une lentille divergente ne forme pas d’image réelle projetable sur un écran !',
          ar: 'العدسة المفرقة لا تعطي صورة حقيقية يمكن استقبالها على شاشة!',
        },
      },
    ],
    slots: [
      slot('s-src', 'src', 14, 50, [-3.0, 0, 0], { fr: 'Source', ar: 'المنبع' }, { fr: 'Éclaire l’objet', ar: 'يضيء الشيء' }),
      slot('s-obj', 'obj', 36, 50, [-1.0, 0, 0], { fr: 'Objet AB', ar: 'الشيء AB' }, { fr: 'Position p = OA', ar: 'الموضع OA' }),
      slot('s-lens', 'lens', 60, 50, [0.8, 0, 0], { fr: 'Lentille L', ar: 'العدسة L' }, { fr: 'Centre optique O', ar: 'المركز البصري O' }),
      slot('s-scr', 'scr', 86, 50, [2.8, 0, 0], { fr: 'Écran', ar: 'الشاشة' }, { fr: 'Reçoit l’image A′B′', ar: 'تستقبل الصورة A′B′' }),
    ],
    connections: opticalBench4('s-src', 's-obj', 's-lens', 's-scr'),
    successMessage: {
      fr: 'Banc optique aligné ! Vérifiez 1/OA′ - 1/OA = 1/f′ et le grandissement γ.',
      ar: 'تم ضبط المنضدة البصرية! تحقق من علاقة التوافق والتكبير γ.',
    },
  }),

  'diffraction': bp({
    labId: 'diffraction',
    domain: 'Optique',
    title: {
      fr: 'Diffraction d’une onde lumineuse monochromatique (Laser)',
      ar: 'حيود موجة ضوئية أحادية اللون (لازر)',
    },
    instruction: {
      fr: 'Alignez le laser monochromatique, la fente calibrée de largeur a et l’écran à la distance D.',
      ar: 'صفّ منبع اللازر والشق ذي العرض a والشاشة على المسافة D.',
    },
    safetyTip: {
      fr: 'Ne regardez JAMAIS directement le faisceau laser ni sa réflexion : danger pour la rétine !',
      ar: 'لا تنظر أبداً مباشرة نحو حزمة اللازر أو انعكاسها: خطر شديد على الشبكية!',
    },
    parts: [
      { id: 'las', kind: 'laser', label: { fr: 'Laser He-Ne (λ = 632,8 nm)', ar: 'لازر He-Ne (λ = 632.8 nm)' }, symbol: 'Laser', spec: 'Monochromatique' },
      { id: 'slit', kind: 'slit', label: { fr: 'Fente calibrée (largeur a)', ar: 'شق معير (عرضه a)' }, symbol: 'a', spec: '50–200 µm' },
      { id: 'scr', kind: 'screen', label: { fr: 'Écran gradué (distance D)', ar: 'شاشة مدرجة (مسافة D)' }, symbol: 'L', spec: 'Tache centrale' },
      {
        id: 'dist-prism',
        kind: 'prism',
        label: { fr: 'Prisme en verre', ar: 'موشور زجاجي' },
        symbol: 'P',
        spec: 'Dispersion',
        isDistractor: true,
        distractorHint: {
          fr: 'Un prisme dévie et disperse la lumière blanche ; pour la diffraction il faut une fente fine de largeur a.',
          ar: 'الموشور يبدد الضوء الأبيض، أما الحيود فيتطلب شقاً دقيقاً عرضه a.',
        },
      },
    ],
    slots: [
      slot('s-las', 'las', 18, 50, [-2.8, 0, 0], { fr: 'Source Laser', ar: 'منبع اللازر' }, { fr: 'Onde monochromatique', ar: 'موجة أحادية اللون' }),
      slot('s-slit', 'slit', 50, 50, [0, 0, 0], { fr: 'Fente a', ar: 'الشق a' }, { fr: 'Obstacle diffractant', ar: 'حاجز محيد' }),
      slot('s-scr', 'scr', 84, 50, [2.8, 0, 0], { fr: 'Écran', ar: 'الشاشة' }, { fr: 'Figure de diffraction', ar: 'شكل الحيود' }),
    ],
    connections: opticalBench3('s-las', 's-slit', 's-scr'),
    successMessage: {
      fr: 'Montage de diffraction prêt ! Mesurez la largeur L de la tache centrale et vérifiez θ = λ / a.',
      ar: 'تركيب الحيود جاهز! قِس عرض البقعة المركزية L وتحقق من θ = λ / a.',
    },
  }),

  'prism-dispersion': bp({
    labId: 'prism-dispersion',
    domain: 'Optique',
    title: {
      fr: 'Dispersion de la lumière blanche par un prisme',
      ar: 'تبدد الضوء الأبيض بواسطة موشور',
    },
    instruction: {
      fr: 'Placez la source de lumière blanche, la fente collimatrice, le prisme en verre et l’écran pour observer le spectre.',
      ar: 'ضع منبع الضوء الأبيض والشق والموشور الزجاجي والشاشة لملاحظة الطيف المستمر.',
    },
    safetyTip: {
      fr: 'Travaillez en semi-obscurité pour mieux distinguer les sept couleurs du spectre visible.',
      ar: 'اعمل في إضاءة خافتة لتمييز ألوان الطيف المرئي بوضوح.',
    },
    parts: [
      { id: 'src', kind: 'lamp-source', label: { fr: 'Source de lumière blanche', ar: 'منبع ضوء أبيض' }, symbol: 'S', spec: 'Polychromatique' },
      { id: 'slit', kind: 'slit', label: { fr: 'Fente fine', ar: 'شق دقيق' }, symbol: 'F', spec: 'Faisceau fin' },
      { id: 'prism', kind: 'prism', label: { fr: 'Prisme en verre (n(λ))', ar: 'موشور زجاجي' }, symbol: 'Δ', spec: 'Milieu dispersif' },
      { id: 'scr', kind: 'screen', label: { fr: 'Écran d’observation', ar: 'شاشة الملاحظة' }, symbol: 'Spectre', spec: 'Rouge → Violet' },
      {
        id: 'dist-las',
        kind: 'laser',
        label: { fr: 'Laser rouge monochromatique', ar: 'لازر أحمر أحادي اللون' },
        symbol: 'Laser',
        spec: '1 seule couleur',
        isDistractor: true,
        distractorHint: {
          fr: 'Un laser monochromatique est dévié par le prisme mais ne donne pas le spectre arc-en-ciel !',
          ar: 'اللازر أحادي اللون ينحرف فقط ولا يعطي طيف الضوء الأبيض!',
        },
      },
    ],
    slots: [
      slot('s-src', 'src', 14, 52, [-3.0, 0, 0], { fr: 'Source blanche', ar: 'المنبع الأبيض' }, { fr: 'Lumière polychromatique', ar: 'ضوء متعدد الألوان' }),
      slot('s-slit', 'slit', 36, 52, [-1.0, 0, 0], { fr: 'Fente', ar: 'الشق' }, { fr: 'Affine le faisceau', ar: 'يضيق الحزمة' }),
      slot('s-prism', 'prism', 60, 52, [0.8, 0, 0], { fr: 'Prisme', ar: 'الموشور' }, { fr: 'Disperse les radiations', ar: 'يبدد الإشعاعات' }),
      slot('s-scr', 'scr', 86, 36, [2.8, 0, -0.8], { fr: 'Écran', ar: 'الشاشة' }, { fr: 'Affiche le spectre', ar: 'تعرض الطيف' }),
    ],
    connections: opticalBench4('s-src', 's-slit', 's-prism', 's-scr'),
    successMessage: {
      fr: 'Prisme aligné ! Observez que le violet est plus dévié que le rouge.',
      ar: 'تم ضبط الموشور! لاحظ أن البنفسجي أكثر انحرافاً من الأحمر.',
    },
  }),

  'light-shadows': bp({
    labId: 'light-shadows',
    domain: 'Optique',
    title: {
      fr: 'Propagation rectiligne de la lumière et formation des ombres',
      ar: 'الانتشار المستقيمي للضوء وتكون الظلال',
    },
    instruction: {
      fr: 'Alignez la source lumineuse, l’objet opaque (sphère) et l’écran pour observer l’ombre propre, le cône d’ombre et l’ombre portée.',
      ar: 'صفّ المنبع الضوئي والجسم المعتم والشاشة لملاحظة الظل الخاص ومخروط الظل والظل المحمول.',
    },
    safetyTip: {
      fr: 'Ne regardez pas directement la lampe ponctuelle de forte intensité.',
      ar: 'لا تنظر مباشرة إلى المصباح القوي.',
    },
    parts: [
      { id: 'src', kind: 'lamp-source', label: { fr: 'Source ponctuelle S', ar: 'منبع ضوئي نقطي S' }, symbol: 'S', spec: 'Ponctuelle' },
      { id: 'obj', kind: 'object-ab', label: { fr: 'Objet opaque (balle)', ar: 'جسم معتم (كرة)' }, symbol: 'O', spec: 'Opaque' },
      { id: 'scr', kind: 'screen', label: { fr: 'Écran blanc', ar: 'شاشة بيضاء' }, symbol: 'E', spec: 'Ombre portée' },
      {
        id: 'dist-lens',
        kind: 'lens',
        label: { fr: 'Lentille convergente', ar: 'عدسة مجمعة' },
        symbol: 'L+',
        spec: 'Transparente',
        isDistractor: true,
        distractorHint: {
          fr: 'Une lentille est transparente : pour former une ombre nette, il faut un objet opaque.',
          ar: 'العدسة شفافة؛ لتكوين ظل واضح نحتاج إلى جسم معتم.',
        },
      },
    ],
    slots: [
      slot('s-src', 'src', 18, 50, [-2.8, 0, 0], { fr: 'Source S', ar: 'المنبع S' }, { fr: 'Émet des rayons droits', ar: 'يرسل أشعة مستقيمية' }),
      slot('s-obj', 'obj', 50, 50, [0, 0, 0], { fr: 'Objet opaque', ar: 'الجسم المعتم' }, { fr: 'Arrête la lumière', ar: 'يحجب الضوء' }),
      slot('s-scr', 'scr', 84, 50, [2.8, 0, 0], { fr: 'Écran', ar: 'الشاشة' }, { fr: 'Reçoit l’ombre portée', ar: 'تستقبل الظل المحمول' }),
    ],
    connections: opticalBench3('s-src', 's-obj', 's-scr'),
    successMessage: {
      fr: 'Banc des ombres prêt ! Déplacez l’objet pour voir varier la taille de l’ombre portée.',
      ar: 'منضدة الظلال جاهزة! حرّك الجسم لتلاحظ تغير حجم الظل المحمول.',
    },
  }),

  'plane-mirror': bp({
    labId: 'plane-mirror',
    domain: 'Optique',
    title: {
      fr: 'Miroir plan et lois de Snell-Descartes pour la réflexion',
      ar: 'المرآة المستوية وقوانين ديكارت للانعكاس',
    },
    instruction: {
      fr: 'Dirigez le laser vers le miroir plan et placez l’écran gradué pour mesurer l’angle de réflexion r = i.',
      ar: 'وجّه اللازر نحو المرآة المستوية وضع الشاشة المدرجة لقياس زاوية الانعكاس r = i.',
    },
    safetyTip: {
      fr: 'Veillez à ce que le faisceau laser réfléchi ne se dirige vers aucun œil.',
      ar: 'تأكد من عدم توجيه الشعاع المنعكس نحو العين.',
    },
    parts: [
      { id: 'las', kind: 'laser', label: { fr: 'Laser incident', ar: 'لازر وارد' }, symbol: 'i', spec: 'Angle i' },
      { id: 'mir', kind: 'mirror', label: { fr: 'Miroir plan', ar: 'مرآة مستوية' }, symbol: 'M', spec: 'Surface réfléchissante' },
      { id: 'scr', kind: 'screen', label: { fr: 'Écran / Rapporteur', ar: 'شاشة / منقلة' }, symbol: 'r', spec: 'Angle r = i' },
      {
        id: 'dist-slit',
        kind: 'slit',
        label: { fr: 'Fente de diffraction', ar: 'شق الحيود' },
        symbol: 'a',
        spec: 'Diffraction',
        isDistractor: true,
        distractorHint: {
          fr: 'Pour vérifier les lois de réflexion, placez le miroir plan au centre du rapporteur.',
          ar: 'للتحقق من قوانين الانعكاس نضع المرآة المستوية في مركز المنقلة.',
        },
      },
    ],
    slots: [
      slot('s-las', 'las', 18, 28, [-2.4, 0, -1.0], { fr: 'Rayon incident', ar: 'الشعاع الوارد' }, { fr: 'Angle d’incidence i', ar: 'زاوية الورود i' }),
      slot('s-mir', 'mir', 52, 68, [0, 0, 1.0], { fr: 'Miroir plan', ar: 'المرآة المستوية' }, { fr: 'Point d’incidence I', ar: 'نقطة الورود I' }),
      slot('s-scr', 'scr', 84, 28, [2.4, 0, -1.0], { fr: 'Rayon réfléchi', ar: 'الشعاع المنعكس' }, { fr: 'Angle r = i', ar: 'زاوية الانعكاس r = i' }),
    ],
    connections: opticalBench3('s-las', 's-mir', 's-scr'),
    successMessage: {
      fr: 'Miroir plan prêt ! Vérifiez que le rayon réfléchi est dans le plan d’incidence et que r = i.',
      ar: 'المرآة المستوية جاهزة! تحقق من أن زاوية الانعكاس تساوي زاوية الورود r = i.',
    },
  }),

  'eye-optics-loupe': bp({
    labId: 'eye-optics-loupe',
    domain: 'Optique',
    title: {
      fr: 'Modèle réduit de l’œil et verres correcteurs',
      ar: 'نموذج العين المختزلة والعدسات المصححة',
    },
    instruction: {
      fr: 'Placez l’objet lumineux, le verre correcteur, le cristallin (lentille convergente) et la rétine (écran).',
      ar: 'ضع الشيء الضوئي والعدسة المصححة والبلورية (عدسة مجمعة) والشبكية (الشاشة).',
    },
    safetyTip: {
      fr: 'Une myopie se corrige par une lentille divergente, une hypermétropie par une lentille convergente.',
      ar: 'قصر البصر يُصحح بعدسة مفرقة وطول البصر بعدسة مجمعة.',
    },
    parts: [
      { id: 'obj', kind: 'object-ab', label: { fr: 'Objet observé AB', ar: 'الشيء الملاحظ AB' }, symbol: 'AB', spec: 'Scène' },
      { id: 'corr', kind: 'lens', label: { fr: 'Verre correcteur', ar: 'عدسة مصححة' }, symbol: 'C', spec: 'Myopie / Hypermétropie' },
      { id: 'eye', kind: 'eye', label: { fr: 'Cristallin + Rétine', ar: 'البلورية والشبكية' }, symbol: '👁', spec: 'Œil réduit' },
      {
        id: 'dist-prism',
        kind: 'prism',
        label: { fr: 'Prisme', ar: 'موشور' },
        symbol: 'Δ',
        spec: 'Dispersion',
        isDistractor: true,
        distractorHint: {
          fr: 'On ne corrige pas la myopie ou l’hypermétropie avec un prisme dispersif.',
          ar: 'لا يُصحح قصر أو طول البصر بموشور مبدد.',
        },
      },
    ],
    slots: [
      slot('s-obj', 'obj', 18, 50, [-2.6, 0, 0], { fr: 'Objet AB', ar: 'الشيء AB' }, { fr: 'Objet vu', ar: 'الشيء المشاهد' }),
      slot('s-corr', 'corr', 50, 50, [0, 0, 0], { fr: 'Verre correcteur', ar: 'العدسة المصححة' }, { fr: 'Ramène l’image sur la rétine', ar: 'تعيد الصورة على الشبكية' }),
      slot('s-eye', 'eye', 82, 50, [2.6, 0, 0], { fr: 'Œil', ar: 'العين' }, { fr: 'Cristallin + Rétine', ar: 'البلورية والشبكية' }),
    ],
    connections: opticalBench3('s-obj', 's-corr', 's-eye'),
    successMessage: {
      fr: 'Modèle de l’œil prêt ! Testez la correction de la myopie et de l’hypermétropie.',
      ar: 'نموذج العين جاهز! اختبر تصحيح قصر البصر وطول البصر.',
    },
  }),

  'pinhole-camera-obscura': bp({
    labId: 'pinhole-camera-obscura',
    domain: 'Optique',
    title: {
      fr: 'Chambre noire (sténopé) — Image renversée',
      ar: 'العلبة المظلمة — الصورة المقلوبة',
    },
    instruction: {
      fr: 'Alignez l’objet lumineux (flamme), le diaphragme percé d’un petit trou (sténopé) et l’écran dépoli.',
      ar: 'صفّ الشيء المضيء والحجاب المثقوب (العلبة المظلمة) والشاشة النصف شفافة.',
    },
    safetyTip: {
      fr: 'Un trou trop grand rend l’image plus lumineuse mais floue.',
      ar: 'ثقب كبير جداً يجعل الصورة أكثر إضاءة ولكن غير واضحة.',
    },
    parts: [
      { id: 'obj', kind: 'object-ab', label: { fr: 'Objet lumineux AB', ar: 'شيء مضيء AB' }, symbol: 'AB', spec: 'Bougie / F' },
      { id: 'slit', kind: 'slit', label: { fr: 'Diaphragme (trou d)', ar: 'حجاب مثقوب (ثقب d)' }, symbol: 'O', spec: 'Sténopé' },
      { id: 'scr', kind: 'screen', label: { fr: 'Écran translucide', ar: 'شاشة نصف شفافة' }, symbol: 'A′B′', spec: 'Image renversée' },
      {
        id: 'dist-mir',
        kind: 'mirror',
        label: { fr: 'Miroir opaque', ar: 'مرآة معتمة' },
        symbol: 'M',
        spec: 'Bloque le passage',
        isDistractor: true,
        distractorHint: {
          fr: 'Un miroir opaque renvoie la lumière et empêche la formation de l’image dans la chambre noire.',
          ar: 'المرآة المعتمة تعكس الضوء وتمنع تكون الصورة داخل العلبة المظلمة.',
        },
      },
    ],
    slots: [
      slot('s-obj', 'obj', 18, 50, [-2.6, 0, 0], { fr: 'Objet AB', ar: 'الشيء AB' }, { fr: 'Source lumineuse', ar: 'منبع مضيء' }),
      slot('s-slit', 'slit', 50, 50, [0, 0, 0], { fr: 'Trou O', ar: 'الثقب O' }, { fr: 'Croisement des rayons', ar: 'تقاطع الأشعة' }),
      slot('s-scr', 'scr', 84, 50, [2.6, 0, 0], { fr: 'Écran dépoli', ar: 'الشاشة' }, { fr: 'Image renversée A′B′', ar: 'صورة مقلوبة A′B′' }),
    ],
    connections: opticalBench3('s-obj', 's-slit', 's-scr'),
    successMessage: {
      fr: 'Chambre noire prête ! Observez l’image renversée preuve de la propagation rectiligne.',
      ar: 'العلبة المظلمة جاهزة! لاحظ الصورة المقلوبة كدليل على الانتشار المستقيمي للضوء.',
    },
  }),

  'microscope-optics': bp({
    labId: 'microscope-optics',
    domain: 'Optique',
    title: {
      fr: 'Modèle du microscope optique (Objectif L₁ + Oculaire L₂)',
      ar: 'نموذج المجهر الضوئي (الشيئية L₁ + العينية L₂)',
    },
    instruction: {
      fr: 'Alignez l’objet microscopique AB, l’objectif L₁ (courte focale), l’oculaire L₂ (loupe) et l’œil de l’observateur.',
      ar: 'صفّ الشيء الدقيق AB والشيئية L₁ والعينية L₂ وعين الملاحظ.',
    },
    safetyTip: {
      fr: 'Ne descendez jamais l’objectif au contact de la lame de verre pour éviter de la briser.',
      ar: 'لا تخفض الشيئية أبداً حتى تلامس الصفيحة الزجاجية لتفادي كسرها.',
    },
    parts: [
      { id: 'obj', kind: 'object-ab', label: { fr: 'Objet microscopique AB', ar: 'شيء مجهري AB' }, symbol: 'AB', spec: 'Préparation' },
      { id: 'l1', kind: 'lens', label: { fr: 'Objectif L₁ (f₁′ courte)', ar: 'الشيئية L₁' }, symbol: 'L₁', spec: 'Image A₁B₁' },
      { id: 'l2', kind: 'lens', label: { fr: 'Oculaire L₂ (loupe)', ar: 'العينية L₂' }, symbol: 'L₂', spec: 'Grossissement' },
      { id: 'eye', kind: 'eye', label: { fr: 'Œil de l’observateur', ar: 'عين الملاحظ' }, symbol: '👁', spec: 'Image A₂B₂' },
      {
        id: 'dist-mir',
        kind: 'mirror',
        label: { fr: 'Miroir plan au milieu', ar: 'مرآة مستوية في الوسط' },
        symbol: 'M',
        spec: 'Bloque l’axe',
        isDistractor: true,
        distractorHint: {
          fr: 'Un miroir placé entre L₁ et L₂ bloquerait la formation de l’image intermédiaire A₁B₁.',
          ar: 'وضع مرآة بين L₁ و L₂ يمنع تكون الصورة الوسيطة A₁B₁.',
        },
      },
    ],
    slots: [
      slot('s-obj', 'obj', 14, 50, [-3.0, 0, 0], { fr: 'Objet AB', ar: 'الشيء AB' }, { fr: 'Sur la platine', ar: 'على الصفيحة' }),
      slot('s-l1', 'l1', 38, 50, [-1.0, 0, 0], { fr: 'Objectif L₁', ar: 'الشيئية L₁' }, { fr: 'Forme A₁B₁ réelle', ar: 'تكون A₁B₁ حقيقية' }),
      slot('s-l2', 'l2', 64, 50, [1.0, 0, 0], { fr: 'Oculaire L₂', ar: 'العينية L₂' }, { fr: 'Agit comme loupe', ar: 'تعمل كمكبرة' }),
      slot('s-eye', 'eye', 86, 50, [2.8, 0, 0], { fr: 'Œil', ar: 'العين' }, { fr: 'Observe A₂B₂', ar: 'تلاحظ A₂B₂' }),
    ],
    connections: opticalBench4('s-obj', 's-l1', 's-l2', 's-eye'),
    successMessage: {
      fr: 'Microscope aligné ! Calculez le grossissement commercial G = |γ₁| × G₂.',
      ar: 'تم ضبط المجهر! احسب التكبير التجاري G = |γ₁| × G₂.',
    },
  }),

  'light-sources-receptors': bp({
    labId: 'light-sources-receptors',
    domain: 'Optique',
    title: {
      fr: 'Sources lumineuses (primaires/secondaires) et récepteurs',
      ar: 'المنابع الضوئية (الأولية والثانوية) والمستقبلات',
    },
    instruction: {
      fr: 'Placez la source primaire (lampe), l’objet diffusant (source secondaire) et le récepteur de lumière (œil ou cellule PV).',
      ar: 'ضع المنبع الضوئي الأولي والجسم المشتت (منبع ثانوي) ومستقبل الضوء (العين أو الخلية الشمسية).',
    },
    safetyTip: {
      fr: 'Ne regardez jamais le Soleil directement : c’est une source primaire trop intense pour l’œil.',
      ar: 'لا تنظر أبداً مباشرة نحو الشمس لأنها منبع أولي شديد الإضاءة يضر بالعين.',
    },
    parts: [
      { id: 'src', kind: 'lamp-source', label: { fr: 'Source primaire (Lampe)', ar: 'منبع ضوئي أولي (مصباح)' }, symbol: 'S₁', spec: 'Produit sa lumière' },
      { id: 'obj', kind: 'object-ab', label: { fr: 'Source secondaire (Objet)', ar: 'منبع ثانوي (جسم)' }, symbol: 'S₂', spec: 'Diffuse la lumière' },
      { id: 'rec', kind: 'solar-panel', label: { fr: 'Récepteur (Cellule PV)', ar: 'مستقبل ضوئي (خلية)' }, symbol: 'R', spec: 'Sensible à la lumière' },
      {
        id: 'dist-mag',
        kind: 'magnet',
        label: { fr: 'Aimant', ar: 'مغناطيس' },
        symbol: 'N-S',
        spec: 'Non optique',
        isDistractor: true,
        distractorHint: {
          fr: 'Un aimant n’est ni une source de lumière ni un récepteur optique.',
          ar: 'المغناطيس ليس منبعاً ضوئياً ولا مستقبلاً ضوئياً.',
        },
      },
    ],
    slots: [
      slot('s-src', 'src', 18, 50, [-2.6, 0, 0], { fr: 'Source primaire', ar: 'منبع أولي' }, { fr: 'Émet la lumière', ar: 'ينتج الضوء' }),
      slot('s-obj', 'obj', 50, 50, [0, 0, 0], { fr: 'Source secondaire', ar: 'منبع ثانوي' }, { fr: 'Diffuse vers le récepteur', ar: 'يشتت الضوء' }),
      slot('s-rec', 'rec', 82, 50, [2.6, 0, 0], { fr: 'Récepteur', ar: 'المستقبل' }, { fr: 'Réagit à la lumière', ar: 'يتأثر بالضوء' }),
    ],
    connections: opticalBench3('s-src', 's-obj', 's-rec'),
    successMessage: {
      fr: 'Chaîne lumineuse prête ! Distinguez sources primaires, secondaires et récepteurs.',
      ar: 'السلسلة الضوئية جاهزة! ميّز بين المنابع الأولية والثانوية والمستقبلات.',
    },
  }),

  'converging-lens-image-2ac': bp({
    labId: 'converging-lens-image-2ac',
    domain: 'Optique',
    title: {
      fr: 'Image formée par une lentille convergente (2AC)',
      ar: 'الصورة المحصل عليها بواسطة عدسة مجمعة (2AC)',
    },
    instruction: {
      fr: 'Placez la source, l’objet AB, la lentille convergente et l’écran pour obtenir une image nette A′B′.',
      ar: 'ضع المنبع والشيء AB والعدسة المجمعة والشاشة للحصول على صورة واضحة A′B′.',
    },
    safetyTip: {
      fr: 'Ne concentrez jamais les rayons du Soleil sur la peau ou du papier avec une lentille convergente.',
      ar: 'لا تجمّع أبداً أشعة الشمس على الجلد أو الورق باستعمال عدسة مجمعة.',
    },
    parts: [
      { id: 'src', kind: 'lamp-source', label: { fr: 'Lanterne', ar: 'منبع ضوئي' }, symbol: 'S', spec: 'Éclairage' },
      { id: 'obj', kind: 'object-ab', label: { fr: 'Objet AB', ar: 'الشيء AB' }, symbol: 'AB', spec: 'Flèche' },
      { id: 'lens', kind: 'lens', label: { fr: 'Lentille convergente', ar: 'عدسة مجمعة' }, symbol: 'L+', spec: 'Bords minces' },
      { id: 'scr', kind: 'screen', label: { fr: 'Écran', ar: 'شاشة' }, symbol: 'E', spec: 'Mise au point' },
      {
        id: 'dist-opaque',
        kind: 'mirror',
        label: { fr: 'Écran opaque devant la source', ar: 'حاجز معتم أمام المنبع' },
        symbol: 'X',
        spec: 'Bloque la lumière',
        isDistractor: true,
        distractorHint: {
          fr: 'Un écran opaque devant la source empêche toute lumière d’atteindre la lentille.',
          ar: 'وضع حاجز معتم أمام المنبع يمنع الضوء من الوصول إلى العدسة.',
        },
      },
    ],
    slots: [
      slot('s-src', 'src', 14, 50, [-3.0, 0, 0], { fr: 'Source', ar: 'المنبع' }, { fr: 'Éclaire AB', ar: 'يضيء AB' }),
      slot('s-obj', 'obj', 36, 50, [-1.0, 0, 0], { fr: 'Objet AB', ar: 'الشيء AB' }, { fr: 'À distance OA > f', ar: 'على مسافة OA > f' }),
      slot('s-lens', 'lens', 60, 50, [0.8, 0, 0], { fr: 'Lentille L+', ar: 'العدسة L+' }, { fr: 'Fait converger', ar: 'تجمع الأشعة' }),
      slot('s-scr', 'scr', 86, 50, [2.8, 0, 0], { fr: 'Écran', ar: 'الشاشة' }, { fr: 'Image nette A′B′', ar: 'صورة واضحة A′B′' }),
    ],
    connections: opticalBench4('s-src', 's-obj', 's-lens', 's-scr'),
    successMessage: {
      fr: 'Banc 2AC prêt ! Faites varier OA par rapport à f et 2f pour observer les 5 cas.',
      ar: 'المنضدة جاهزة! غيّر المسافة OA مقارنة بـ f و 2f لملاحظة الحالات الخمس.',
    },
  }),

  'object-visibility-cones': bp({
    labId: 'object-visibility-cones',
    domain: 'Optique',
    title: {
      fr: 'Visibilité d’un objet — Champ de vision & Cône lumineux',
      ar: 'قابلية رؤية شيء — مجال الرؤية والمخروط الضوئي',
    },
    instruction: {
      fr: 'Placez l’objet lumineux, le diaphragme (ouverture) et l’œil pour déterminer la zone de visibilité.',
      ar: 'ضع الشيء المضيء والحجاب (الفتحة) والعين لتحديد مجال الرؤية.',
    },
    safetyTip: {
      fr: 'Un objet n’est visible que si la lumière qu’il émet ou diffuse pénètre dans l’œil de l’observateur.',
      ar: 'لا يُرى الشيء إلا إذا وصل الضوء الصادر عنه أو المشتت منه إلى عين الملاحظ.',
    },
    parts: [
      { id: 'obj', kind: 'object-ab', label: { fr: 'Objet éclairé AB', ar: 'شيء مضاء AB' }, symbol: 'AB', spec: 'Source secondaire' },
      { id: 'slit', kind: 'slit', label: { fr: 'Ouverture / Diaphragme', ar: 'فتحة / حجاب' }, symbol: 'D', spec: 'Délimite le cône' },
      { id: 'eye', kind: 'eye', label: { fr: 'Œil de l’observateur', ar: 'عين الملاحظ' }, symbol: '👁', spec: 'Dans le champ' },
      {
        id: 'dist-prism',
        kind: 'prism',
        label: { fr: 'Prisme dispersif', ar: 'موشور مبدد' },
        symbol: 'Δ',
        spec: 'Inutile ici',
        isDistractor: true,
        distractorHint: {
          fr: 'Le champ de vision dépend de l’ouverture géométrique, pas d’un prisme dispersif.',
          ar: 'مجال الرؤية يتعلق بالفتحة الهندسية وليس بموشور مبدد.',
        },
      },
    ],
    slots: [
      slot('s-obj', 'obj', 18, 50, [-2.6, 0, 0], { fr: 'Objet AB', ar: 'الشيء AB' }, { fr: 'Émet des rayons', ar: 'يبعث أشعة ضوئية' }),
      slot('s-slit', 'slit', 50, 50, [0, 0, 0], { fr: 'Diaphragme', ar: 'الحجاب' }, { fr: 'Limite le faisceau', ar: 'يحد الحزمة' }),
      slot('s-eye', 'eye', 82, 50, [2.6, 0, 0], { fr: 'Œil', ar: 'العين' }, { fr: 'Zone de visibilité', ar: 'منطقة الرؤية' }),
    ],
    connections: opticalBench3('s-obj', 's-slit', 's-eye'),
    successMessage: {
      fr: 'Montage prêt ! Déplacez l’œil pour vérifier s’il se trouve dans le cône de visibilité.',
      ar: 'التركيب جاهز! حرّك العين للتحقق من وجودها داخل مخروط الرؤية.',
    },
  }),
};
