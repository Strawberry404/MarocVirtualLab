import type {
  AssemblyBlueprint,
  AssemblyComponentKind,
  AssemblyConnection,
  AssemblyConnectionKind,
  AssemblyPart,
  AssemblySlot,
} from '../types/assembly';
import type { BilingualText, Domain } from '../types/lab';

interface SlotDef {
  id: string;
  partId: string;
  kind: AssemblyComponentKind;
  label: BilingualText;
  symbol?: string;
  spec?: string;
  slotLabel: BilingualText;
  role: BilingualText;
  x: number;
  y: number;
  position3D: [number, number, number];
}

interface DistractorDef {
  id: string;
  kind: AssemblyComponentKind;
  label: BilingualText;
  symbol?: string;
  spec?: string;
  hint: BilingualText;
}

interface ConnDef {
  from: string;
  to: string;
  kind: AssemblyConnectionKind;
  label?: BilingualText;
}

function buildBlueprint(cfg: {
  labId: string;
  domain: Domain;
  title: BilingualText;
  instruction: BilingualText;
  safetyTip: BilingualText;
  successMessage: BilingualText;
  items: SlotDef[];
  distractors: DistractorDef[];
  connections: ConnDef[];
}): AssemblyBlueprint {
  const parts: AssemblyPart[] = [
    ...cfg.items.map((it) => ({
      id: it.partId,
      kind: it.kind,
      label: it.label,
      symbol: it.symbol,
      spec: it.spec,
    })),
    ...cfg.distractors.map((d) => ({
      id: d.id,
      kind: d.kind,
      label: d.label,
      symbol: d.symbol,
      spec: d.spec,
      isDistractor: true,
      distractorHint: d.hint,
    })),
  ];

  const slots: AssemblySlot[] = cfg.items.map((it) => ({
    id: it.id,
    label: it.slotLabel,
    acceptedPartId: it.partId,
    x: it.x,
    y: it.y,
    position3D: it.position3D,
    role: it.role,
  }));

  const connections: AssemblyConnection[] = cfg.connections.map((c, idx) => ({
    id: `conn-${cfg.labId}-${idx + 1}`,
    fromSlotId: c.from,
    toSlotId: c.to,
    kind: c.kind,
    label: c.label,
  }));

  return {
    labId: cfg.labId,
    domain: cfg.domain,
    title: cfg.title,
    instruction: cfg.instruction,
    safetyTip: cfg.safetyTip,
    parts,
    slots,
    connections,
    successMessage: cfg.successMessage,
  };
}

// Reusable domain-authentic builders

function makeInclineBench(cfg: {
  labId: string;
  title: BilingualText;
  instruction: BilingualText;
  safetyTip: BilingualText;
  successMessage: BilingualText;
  inclineSpec?: string;
  puckLabel?: BilingualText;
  puckSpec?: string;
  measureKind?: AssemblyComponentKind;
  measureLabel?: BilingualText;
  measureSpec?: string;
  measureRole?: BilingualText;
  extraKind?: AssemblyComponentKind;
  extraLabel?: BilingualText;
  extraSpec?: string;
  extraRole?: BilingualText;
}): AssemblyBlueprint {
  const items: SlotDef[] = [
    {
      id: 'slot-incline',
      partId: 'part-incline',
      kind: 'incline',
      label: { fr: 'Plan incliné réglable', ar: 'مستوى مائل قابل للتعديل' },
      symbol: 'α',
      spec: cfg.inclineSpec ?? 'α = 15°–45°, L = 1,2 m',
      slotLabel: { fr: 'Support incliné', ar: 'حامل المستوى المائل' },
      role: { fr: 'Définit la trajectoire rectiligne inclinée', ar: 'يحدد المسار المستقيمي المائل' },
      x: 24,
      y: 62,
      position3D: [-2.1, 0, 0.2],
    },
    {
      id: 'slot-puck',
      partId: 'part-puck',
      kind: 'puck',
      label: cfg.puckLabel ?? { fr: 'Mobile / Chariot', ar: 'متحرك / عربة' },
      symbol: 'm',
      spec: cfg.puckSpec ?? 'm = 200 g',
      slotLabel: { fr: 'Mobile sur rail', ar: 'المتحرك على السكة' },
      role: { fr: 'Système étudié en translation sur le plan', ar: 'المجموعة المدروسة في حركة إزاحة' },
      x: 50,
      y: 44,
      position3D: [-0.2, 0, -0.3],
    },
    {
      id: 'slot-chrono',
      partId: 'part-chrono',
      kind: cfg.measureKind ?? 'chrono',
      label: cfg.measureLabel ?? { fr: 'Chronomètre numérique', ar: 'ميقات رقمي' },
      symbol: 'Δt',
      spec: cfg.measureSpec ?? '±0,01 s',
      slotLabel: { fr: 'Mesure du temps', ar: 'قياس المدة الزمنية' },
      role: cfg.measureRole ?? { fr: 'Mesure la durée de parcours Δt', ar: 'يقيس مدة الحركة Δt' },
      x: 78,
      y: 32,
      position3D: [2.0, 0, -0.7],
    },
    {
      id: 'slot-ruler',
      partId: 'part-ruler',
      kind: cfg.extraKind ?? 'ruler',
      label: cfg.extraLabel ?? { fr: 'Règle graduée', ar: 'مسطرة مدرجة' },
      symbol: 'd',
      spec: cfg.extraSpec ?? '0–100 cm',
      slotLabel: { fr: 'Mesure de distance', ar: 'قياس المسافة' },
      role: cfg.extraRole ?? { fr: 'Repère les positions successives sur le rail', ar: 'تحدد المواضع المتتالية على السكة' },
      x: 76,
      y: 70,
      position3D: [2.0, 0, 0.9],
    },
  ];

  return buildBlueprint({
    labId: cfg.labId,
    domain: 'Mécanique',
    title: cfg.title,
    instruction: cfg.instruction,
    safetyTip: cfg.safetyTip,
    successMessage: cfg.successMessage,
    items,
    distractors: [
      {
        id: 'dist-beaker',
        kind: 'beaker',
        label: { fr: 'Bécher 250 mL', ar: 'كأس مدرج 250 mL' },
        spec: 'Verrerie chimie',
        hint: {
          fr: 'Un bécher sert en chimie, pas pour un montage de mécanique sur plan incliné.',
          ar: 'الكأس المدرج يُستعمل في الكيمياء وليس في تركيب ميكانيكي على مستوى مائل.',
        },
      },
    ],
    connections: [
      { from: 'slot-incline', to: 'slot-puck', kind: 'mechanical-link', label: { fr: 'Guidage', ar: 'توجيه' } },
      { from: 'slot-puck', to: 'slot-chrono', kind: 'mechanical-link', label: { fr: 'Déclenchement', ar: 'انطلاق القياس' } },
      { from: 'slot-incline', to: 'slot-ruler', kind: 'mechanical-link', label: { fr: 'Graduation', ar: 'تدريج' } },
    ],
  });
}

function makeSpringStandBench(cfg: {
  labId: string;
  title: BilingualText;
  instruction: BilingualText;
  safetyTip: BilingualText;
  successMessage: BilingualText;
  springSpec?: string;
  massSpec?: string;
  fourthKind?: AssemblyComponentKind;
  fourthLabel?: BilingualText;
  fourthSpec?: string;
  fourthRole?: BilingualText;
}): AssemblyBlueprint {
  const items: SlotDef[] = [
    {
      id: 'slot-stand',
      partId: 'part-stand',
      kind: 'stand',
      label: { fr: 'Potence métallique', ar: 'حامل معدني' },
      spec: 'H = 60 cm',
      slotLabel: { fr: 'Support fixe', ar: 'حامل ثابت' },
      role: { fr: 'Maintient le ressort à point fixe', ar: 'يثبّت النابض عند نقطة ثابتة' },
      x: 20,
      y: 36,
      position3D: [-2.4, 0, -0.4],
    },
    {
      id: 'slot-spring',
      partId: 'part-spring',
      kind: 'spring',
      label: { fr: 'Ressort à spires non jointives', ar: 'نابض ذو لفات غير متصلة' },
      symbol: 'k',
      spec: cfg.springSpec ?? 'k = 20 N/m',
      slotLabel: { fr: 'Ressort', ar: 'النابض' },
      role: { fr: 'Exerce la force de rappel élastique T = k·Δl', ar: 'يطبق قوة الارتداد المرنة T = k·Δl' },
      x: 46,
      y: 36,
      position3D: [-0.4, 0, -0.4],
    },
    {
      id: 'slot-mass',
      partId: 'part-mass',
      kind: 'mass',
      label: { fr: 'Masse marquée', ar: 'كتلة معلمة' },
      symbol: 'm',
      spec: cfg.massSpec ?? 'm = 100 g',
      slotLabel: { fr: 'Solide suspendu', ar: 'الجسم المعلق' },
      role: { fr: 'Sollicite le ressort par son poids ou son inertie', ar: 'تخضع النابض لوزنها أو لقصورها' },
      x: 72,
      y: 36,
      position3D: [1.6, 0, -0.4],
    },
    {
      id: 'slot-measure',
      partId: 'part-measure',
      kind: cfg.fourthKind ?? 'ruler',
      label: cfg.fourthLabel ?? { fr: 'Règle graduée verticale', ar: 'مسطرة مدرجة رأسية' },
      symbol: 'Δl',
      spec: cfg.fourthSpec ?? '0–50 cm (mm)',
      slotLabel: { fr: 'Instrument de mesure', ar: 'جهاز القياس' },
      role: cfg.fourthRole ?? { fr: 'Mesure l’allongement Δl = l − l₀', ar: 'تقيس الإطالة Δl = l − l₀' },
      x: 48,
      y: 74,
      position3D: [0.2, 0, 1.0],
    },
  ];

  return buildBlueprint({
    labId: cfg.labId,
    domain: 'Mécanique',
    title: cfg.title,
    instruction: cfg.instruction,
    safetyTip: cfg.safetyTip,
    successMessage: cfg.successMessage,
    items,
    distractors: [
      {
        id: 'dist-ammeter',
        kind: 'ammeter',
        label: { fr: 'Ampèremètre', ar: 'أمبيرمتر' },
        symbol: 'A',
        spec: 'Électricité',
        hint: {
          fr: 'Un ampèremètre mesure un courant électrique, inutile pour un oscillateur mécanique.',
          ar: 'الأمبيرمتر يقيس شدة التيار الكهربائي ولا يُستعمل في المتذبذب الميكانيكي.',
        },
      },
    ],
    connections: [
      { from: 'slot-stand', to: 'slot-spring', kind: 'mechanical-link', label: { fr: 'Fixation', ar: 'تثبيت' } },
      { from: 'slot-spring', to: 'slot-mass', kind: 'mechanical-link', label: { fr: 'Accrochage', ar: 'تعليق' } },
      { from: 'slot-mass', to: 'slot-measure', kind: 'mechanical-link', label: { fr: 'Repérage', ar: 'تحديد الموضع' } },
    ],
  });
}

function makeWaveBench(cfg: {
  labId: string;
  title: BilingualText;
  instruction: BilingualText;
  safetyTip: BilingualText;
  successMessage: BilingualText;
  sourceKind: AssemblyComponentKind;
  sourceLabel: BilingualText;
  sourceSpec: string;
  mediumKind: AssemblyComponentKind;
  mediumLabel: BilingualText;
  mediumSpec: string;
  sensorKind: AssemblyComponentKind;
  sensorLabel: BilingualText;
  sensorSpec: string;
  rulerKind: AssemblyComponentKind;
  rulerLabel: BilingualText;
  rulerSpec: string;
  connKind?: AssemblyConnectionKind;
}): AssemblyBlueprint {
  const ck = cfg.connKind ?? 'wire-red';
  return buildBlueprint({
    labId: cfg.labId,
    domain: 'Ondes',
    title: cfg.title,
    instruction: cfg.instruction,
    safetyTip: cfg.safetyTip,
    successMessage: cfg.successMessage,
    items: [
      {
        id: 'slot-source',
        partId: 'part-source',
        kind: cfg.sourceKind,
        label: cfg.sourceLabel,
        symbol: 'GBF',
        spec: cfg.sourceSpec,
        slotLabel: { fr: 'Source excitatrice', ar: 'المنبع المثير' },
        role: { fr: 'Génère la perturbation périodique ou le signal', ar: 'يولد الاضطراب الدوري أو الإشارة' },
        x: 18,
        y: 50,
        position3D: [-2.6, 0, 0],
      },
      {
        id: 'slot-medium',
        partId: 'part-medium',
        kind: cfg.mediumKind,
        label: cfg.mediumLabel,
        spec: cfg.mediumSpec,
        slotLabel: { fr: 'Milieu de propagation', ar: 'وسط الانتشار' },
        role: { fr: 'Support matériel ou canal de propagation de l’onde', ar: 'الحامل المادي أو قناة انتشار الموجة' },
        x: 48,
        y: 44,
        position3D: [-0.2, 0, -0.3],
      },
      {
        id: 'slot-sensor',
        partId: 'part-sensor',
        kind: cfg.sensorKind,
        label: cfg.sensorLabel,
        spec: cfg.sensorSpec,
        slotLabel: { fr: 'Récepteur / Analyseur', ar: 'المستقبل / المحلل' },
        role: { fr: 'Capte et visualise la période T et le retard τ', ar: 'يلتقط ويعرض الدور T والتأخر الزمني τ' },
        x: 80,
        y: 38,
        position3D: [2.4, 0, -0.5],
      },
      {
        id: 'slot-ruler',
        partId: 'part-ruler',
        kind: cfg.rulerKind,
        label: cfg.rulerLabel,
        spec: cfg.rulerSpec,
        slotLabel: { fr: 'Repère spatial / temporel', ar: 'مرجع مكاني / زمني' },
        role: { fr: 'Permet de mesurer λ ou la distance d', ar: 'يمكّن من قياس طول الموجة λ أو المسافة d' },
        x: 64,
        y: 74,
        position3D: [1.0, 0, 1.0],
      },
    ],
    distractors: [
      {
        id: 'dist-burette',
        kind: 'burette',
        label: { fr: 'Burette graduée', ar: 'سحاحة مدرجة' },
        spec: 'Titrage chimie',
        hint: {
          fr: 'Une burette graduée est utilisée pour un titrage chimique, pas pour l’étude des ondes.',
          ar: 'السحاحة المدرجة تُستعمل في المعايرة الكيميائية وليس في دراسة الموجات.',
        },
      },
    ],
    connections: [
      { from: 'slot-source', to: 'slot-medium', kind: ck, label: { fr: 'Excitation', ar: 'إثارة' } },
      { from: 'slot-medium', to: 'slot-sensor', kind: 'wire-blue', label: { fr: 'Réception', ar: 'استقبال' } },
      { from: 'slot-medium', to: 'slot-ruler', kind: 'mechanical-link', label: { fr: 'Mesure λ / d', ar: 'قياس λ / d' } },
    ],
  });
}

export const ASSEMBLY_BLUEPRINTS_MECA_WAVES: Record<string, AssemblyBlueprint> = {
  // =========================================================================
  // MÉCANIQUE (32 labs)
  // =========================================================================

  projectile: buildBlueprint({
    labId: 'projectile',
    domain: 'Mécanique',
    title: { fr: 'Montage : Mouvement d’un projectile', ar: 'التركيب: حركة قذيفة في مجال الثقالة' },
    instruction: {
      fr: 'Assemblez le lanceur incliné, la bille projectile, le chronomètre et la règle de portée.',
      ar: 'ركّب القاذف المائل، الكرية القذيفة، الميقات ومسطرة قياس المدى.',
    },
    safetyTip: {
      fr: 'Orientez toujours le lanceur vers la zone dégagée et portez des lunettes de protection.',
      ar: 'وجّه القاذف دائماً نحو منطقة فارغة وارتدِ نظارات واقية.',
    },
    successMessage: {
      fr: 'Banc de tir balistique prêt ! Étudiez la trajectoire parabolique et la portée.',
      ar: 'منصة القذف جاهزة! ادرس المسار الشلجمي والمدى.',
    },
    items: [
      {
        id: 'slot-launcher',
        partId: 'part-launcher',
        kind: 'incline',
        label: { fr: 'Rampe / Lanceur balistique', ar: 'قاذف مائل بزاوية α' },
        symbol: 'α',
        spec: 'α = 15°–75°',
        slotLabel: { fr: 'Lanceur', ar: 'القاذف' },
        role: { fr: 'Imprime la vitesse initiale v₀ sous l’angle α', ar: 'يعطي السرعة البدئية v₀ بزاوية α' },
        x: 18,
        y: 62,
        position3D: [-2.6, 0, 0.2],
      },
      {
        id: 'slot-ball',
        partId: 'part-ball',
        kind: 'mass',
        label: { fr: 'Bille métallique', ar: 'كرية معدنية' },
        symbol: 'm',
        spec: 'm = 50 g',
        slotLabel: { fr: 'Projectile', ar: 'القذيفة' },
        role: { fr: 'Solide soumis uniquement à son poids P', ar: 'جسم خاضع لوزنه P فقط' },
        x: 42,
        y: 36,
        position3D: [-0.8, 0, -0.4],
      },
      {
        id: 'slot-chrono',
        partId: 'part-chrono',
        kind: 'chrono',
        label: { fr: 'Chronomètre de vol', ar: 'ميقات مدة الطيران' },
        symbol: 't',
        spec: '±0,01 s',
        slotLabel: { fr: 'Chronomètre', ar: 'الميقات' },
        role: { fr: 'Mesure la durée de vol jusqu’à l’impact', ar: 'يقيس مدة الطيران حتى الاصطدام' },
        x: 68,
        y: 34,
        position3D: [1.4, 0, -0.5],
      },
      {
        id: 'slot-ruler',
        partId: 'part-ruler',
        kind: 'ruler',
        label: { fr: 'Règle graduée de portée', ar: 'مسطرة قياس المدى' },
        symbol: 'x_P',
        spec: '0–200 cm',
        slotLabel: { fr: 'Cible / Portée', ar: 'الهدف / المدى' },
        role: { fr: 'Mesure la portée horizontale x_P', ar: 'تقيس المدى الأفقي x_P' },
        x: 82,
        y: 68,
        position3D: [2.6, 0, 0.8],
      },
    ],
    distractors: [
      {
        id: 'dist-prism',
        kind: 'prism',
        label: { fr: 'Prisme en verre', ar: 'موشور زجاجي' },
        spec: 'Optique',
        hint: {
          fr: 'Un prisme sert à disperser la lumière, pas à mesurer une trajectoire balistique.',
          ar: 'الموشور يُستعمل لتبديد الضوء وليس لقياس مسار قذيفة.',
        },
      },
    ],
    connections: [
      { from: 'slot-launcher', to: 'slot-ball', kind: 'mechanical-link', label: { fr: 'Lancement', ar: 'انطلاق' } },
      { from: 'slot-ball', to: 'slot-chrono', kind: 'mechanical-link', label: { fr: 'Top départ', ar: 'بدء العد' } },
      { from: 'slot-ball', to: 'slot-ruler', kind: 'mechanical-link', label: { fr: 'Impact', ar: 'الاصطدام' } },
    ],
  }),

  'elastic-pendulum': makeSpringStandBench({
    labId: 'elastic-pendulum',
    title: { fr: 'Montage : Pendule élastique horizontal', ar: 'التركيب: النواس المرن الأفقي' },
    instruction: {
      fr: 'Fixez le ressort sur la potence, accrochez le solide de masse m et placez le chronomètre pour mesurer T₀.',
      ar: 'ثبّت النابض على الحامل، علّق الجسم ذي الكتلة m وضع الميقات لقياس الدور الخاص T₀.',
    },
    safetyTip: {
      fr: 'Ne dépassez pas la limite d’élasticité du ressort afin d’éviter toute déformation permanente.',
      ar: 'لا تتجاوز حد مرونة النابض لتفادي التشوه الدائم.',
    },
    successMessage: {
      fr: 'Pendule élastique prêt ! Mesurez la période propre T₀ = 2π√(m/k).',
      ar: 'النواس المرن جاهز! قِس الدور الخاص T₀ = 2π√(m/k).',
    },
    springSpec: 'k = 25 N/m',
    massSpec: 'm = 150 g',
    fourthKind: 'chrono',
    fourthLabel: { fr: 'Chronomètre', ar: 'ميقات رقمي' },
    fourthSpec: '10 oscillations',
    fourthRole: { fr: 'Mesure la période propre T₀ des oscillations', ar: 'يقيس الدور الخاص T₀ للتذبذبات' },
  }),

  'simple-pendulum': buildBlueprint({
    labId: 'simple-pendulum',
    domain: 'Mécanique',
    title: { fr: 'Montage : Pendule simple & isochronisme', ar: 'التركيب: النواس البسيط وتساوي الأدوار' },
    instruction: {
      fr: 'Installez la potence, suspendez le pendule simple, placez la règle (longueur L) et le chronomètre.',
      ar: 'ركّب الحامل، علّق النواس البسيط، وضع المسطرة (الطول L) والميقات.',
    },
    safetyTip: {
      fr: 'Écartez le pendule d’un angle faible (θ < 15°) pour respecter l’approximation des petites oscillations.',
      ar: 'أزِح النواس بزاوية صغيرة (θ < 15°) لتحقيق شرط التذبذبات الصغيرة.',
    },
    successMessage: {
      fr: 'Pendule simple assemblé ! Vérifiez la loi T₀ = 2π√(L/g).',
      ar: 'النواس البسيط جاهز! تحقق من العلاقة T₀ = 2π√(L/g).',
    },
    items: [
      {
        id: 'slot-stand',
        partId: 'part-stand',
        kind: 'stand',
        label: { fr: 'Potence de suspension', ar: 'حامل التعليق' },
        spec: 'H = 1 m',
        slotLabel: { fr: 'Support', ar: 'الحامل' },
        role: { fr: 'Point de suspension fixe du fil inextensible', ar: 'نقطة تعليق ثابتة للخيط غير القابل للامتداد' },
        x: 20,
        y: 34,
        position3D: [-2.4, 0, -0.4],
      },
      {
        id: 'slot-pendulum',
        partId: 'part-pendulum',
        kind: 'pendulum',
        label: { fr: 'Pendule simple (fil + bille)', ar: 'نواس بسيط (خيط + كرية)' },
        symbol: 'L',
        spec: 'L = 50–100 cm',
        slotLabel: { fr: 'Pendule', ar: 'النواس' },
        role: { fr: 'Oscille périodiquement autour de la verticale', ar: 'يتذبذب دورياً حول الوضع الرأسي' },
        x: 50,
        y: 44,
        position3D: [-0.2, 0, -0.2],
      },
      {
        id: 'slot-ruler',
        partId: 'part-ruler',
        kind: 'ruler',
        label: { fr: 'Règle graduée', ar: 'مسطرة مدرجة' },
        symbol: 'L',
        spec: '0–100 cm',
        slotLabel: { fr: 'Mesure de L', ar: 'قياس الطول L' },
        role: { fr: 'Mesure la longueur L du point d’attache au centre', ar: 'تقيس الطول L من نقطة التعليق إلى مركز الكرية' },
        x: 26,
        y: 74,
        position3D: [-1.8, 0, 1.0],
      },
      {
        id: 'slot-chrono',
        partId: 'part-chrono',
        kind: 'chrono',
        label: { fr: 'Chronomètre', ar: 'ميقات رقمي' },
        symbol: 'T₀',
        spec: '±0,01 s',
        slotLabel: { fr: 'Chronomètre', ar: 'الميقات' },
        role: { fr: 'Mesure la durée de 10 oscillations', ar: 'يقيس مدة 10 ذبذبات متتالية' },
        x: 80,
        y: 48,
        position3D: [2.4, 0, 0.2],
      },
    ],
    distractors: [
      {
        id: 'dist-voltmeter',
        kind: 'voltmeter',
        label: { fr: 'Voltmètre', ar: 'فولطمتر' },
        symbol: 'V',
        spec: 'Électricité',
        hint: {
          fr: 'Un voltmètre mesure une tension électrique, pas la période d’un pendule.',
          ar: 'الفولطمتر يقيس التوتر الكهربائي وليس دور النواس.',
        },
      },
    ],
    connections: [
      { from: 'slot-stand', to: 'slot-pendulum', kind: 'mechanical-link', label: { fr: 'Suspension', ar: 'تعليق' } },
      { from: 'slot-pendulum', to: 'slot-ruler', kind: 'mechanical-link', label: { fr: 'Longueur L', ar: 'الطول L' } },
      { from: 'slot-pendulum', to: 'slot-chrono', kind: 'mechanical-link', label: { fr: 'Période T₀', ar: 'الدور T₀' } },
    ],
  }),

  'vertical-fall': buildBlueprint({
    labId: 'vertical-fall',
    domain: 'Mécanique',
    title: { fr: 'Montage : Chute verticale avec frottement fluide', ar: 'التركيب: السقوط الرأسي باحتكاك مائع' },
    instruction: {
      fr: 'Placez l’éprouvette remplie de fluide visqueux, la bille, la règle graduée et le chronomètre.',
      ar: 'ضع الأنبوب المملوء بمائع لزج، الكرية، المسطرة المدرجة والميقات.',
    },
    safetyTip: {
      fr: 'Lâchez la bille sans vitesse initiale à la surface du liquide pour éviter les éclaboussures.',
      ar: 'أفلِت الكرية بدون سرعة بدئية عند سطح السائل لتفادي التناثر.',
    },
    successMessage: {
      fr: 'Dispositif de chute fluide prêt ! Observez la vitesse limite v_lim.',
      ar: 'جهاز السقوط في مائع جاهز! لاحظ السرعة الحدية v_lim.',
    },
    items: [
      {
        id: 'slot-tube',
        partId: 'part-tube',
        kind: 'test-tube',
        label: { fr: 'Éprouvette de glycérine', ar: 'أنبوب مملوء بالغليسيرين' },
        spec: 'H = 80 cm',
        slotLabel: { fr: 'Colonne de fluide', ar: 'عمود المائع' },
        role: { fr: 'Exerce la poussée d’Archimède et le frottement fluide', ar: 'يطبق دافعة أرخميدس وقوة الاحتكاك المائع' },
        x: 34,
        y: 48,
        position3D: [-1.4, 0, 0],
      },
      {
        id: 'slot-ball',
        partId: 'part-ball',
        kind: 'mass',
        label: { fr: 'Bille en acier', ar: 'كرية فولاذية' },
        symbol: 'm',
        spec: 'r = 5 mm',
        slotLabel: { fr: 'Solide en chute', ar: 'الجسم الساقط' },
        role: { fr: 'Chute verticalement jusqu’au régime permanent', ar: 'تسقط رأسياً حتى بلوغ النظام الدائم' },
        x: 34,
        y: 22,
        position3D: [-1.4, 0, -1.0],
      },
      {
        id: 'slot-ruler',
        partId: 'part-ruler',
        kind: 'ruler',
        label: { fr: 'Règle graduée verticale', ar: 'مسطرة مدرجة رأسية' },
        symbol: 'z',
        spec: '0–80 cm',
        slotLabel: { fr: 'Repères de hauteur', ar: 'معالم الارتفاع' },
        role: { fr: 'Mesure la profondeur z parcourue', ar: 'تقيس المسافة الرأسية z المقطوعة' },
        x: 62,
        y: 66,
        position3D: [0.8, 0, 0.8],
      },
      {
        id: 'slot-chrono',
        partId: 'part-chrono',
        kind: 'chrono',
        label: { fr: 'Chronomètre', ar: 'ميقات رقمي' },
        symbol: 't',
        spec: '±0,01 s',
        slotLabel: { fr: 'Chronomètre', ar: 'الميقات' },
        role: { fr: 'Chronomètre le passage entre deux repères', ar: 'يقيس مدة المرور بين معلمين' },
        x: 80,
        y: 36,
        position3D: [2.4, 0, -0.5],
      },
    ],
    distractors: [
      {
        id: 'dist-burner',
        kind: 'burner',
        label: { fr: 'Bec Bunsen', ar: 'موقد بنزن' },
        spec: 'Chauffage',
        hint: {
          fr: 'On ne chauffe pas le fluide pendant l’étude de la chute verticale à viscosité constante.',
          ar: 'لا نسخن المائع أثناء دراسة السقوط الرأسي بلزوجة ثابتة.',
        },
      },
    ],
    connections: [
      { from: 'slot-ball', to: 'slot-tube', kind: 'mechanical-link', label: { fr: 'Chute', ar: 'سقوط' } },
      { from: 'slot-tube', to: 'slot-ruler', kind: 'mechanical-link', label: { fr: 'Cote z', ar: 'الأنسوب z' } },
      { from: 'slot-tube', to: 'slot-chrono', kind: 'mechanical-link', label: { fr: 'Temps t', ar: 'الزمن t' } },
    ],
  }),

  'weight-mass': buildBlueprint({
    labId: 'weight-mass',
    domain: 'Mécanique',
    title: { fr: 'Montage : Relation entre le poids P et la masse m', ar: 'التركيب: العلاقة بين الوزن P والكتلة m' },
    instruction: {
      fr: 'Fixez le dynamomètre à la potence, suspendez la masse marquée et vérifiez sa masse sur la balance.',
      ar: 'ثبّت الدينامومتر على الحامل، علّق الكتلة المعلمة وتحقق من كتلتها بواسطة الميزان.',
    },
    safetyTip: {
      fr: 'Vérifiez le zéro du dynamomètre à vide et ne dépassez pas sa portée maximale (5 N).',
      ar: 'تحقق من ضبط الصفر للدينامومتر وهو فارغ ولا تتجاوز حمولته القصوى (5 N).',
    },
    successMessage: {
      fr: 'Montage validé ! Vérifiez expérimentalement la loi P = m · g.',
      ar: 'التركيب صحيح! تحقق تجريبياً من العلاقة P = m · g.',
    },
    items: [
      {
        id: 'slot-stand',
        partId: 'part-stand',
        kind: 'stand',
        label: { fr: 'Potence', ar: 'حامل معدني' },
        spec: 'Support vertical',
        slotLabel: { fr: 'Potence', ar: 'الحامل' },
        role: { fr: 'Maintient le dynamomètre verticalement', ar: 'يثبّت الدينامومتر رأسياً' },
        x: 20,
        y: 34,
        position3D: [-2.4, 0, -0.4],
      },
      {
        id: 'slot-dyna',
        partId: 'part-dyna',
        kind: 'dynamometer',
        label: { fr: 'Dynamomètre', ar: 'دينامومتر' },
        symbol: 'P',
        spec: '0–5 N (±0,05 N)',
        slotLabel: { fr: 'Mesure du poids P', ar: 'قياس الوزن P' },
        role: { fr: 'Mesure l’intensité du poids P en Newton (N)', ar: 'يقيس شدة الوزن P بالنيوتن (N)' },
        x: 48,
        y: 34,
        position3D: [-0.2, 0, -0.4],
      },
      {
        id: 'slot-mass',
        partId: 'part-mass',
        kind: 'mass',
        label: { fr: 'Masse marquée', ar: 'كتلة معلمة' },
        symbol: 'm',
        spec: '100 g – 500 g',
        slotLabel: { fr: 'Solide suspendu', ar: 'الجسم المعلق' },
        role: { fr: 'Corps dont on compare la masse m et le poids P', ar: 'جسم نقارن كتلته m بوزنه P' },
        x: 74,
        y: 34,
        position3D: [1.8, 0, -0.4],
      },
      {
        id: 'slot-balance',
        partId: 'part-balance',
        kind: 'balance',
        label: { fr: 'Balance électronique', ar: 'ميزان إلكتروني' },
        symbol: 'm',
        spec: '±0,1 g',
        slotLabel: { fr: 'Mesure de la masse m', ar: 'قياس الكتلة m' },
        role: { fr: 'Mesure la masse m en grammes / kilogrammes', ar: 'يقيس الكتلة m بالغرام / الكيلوغرام' },
        x: 48,
        y: 74,
        position3D: [0, 0, 1.0],
      },
    ],
    distractors: [
      {
        id: 'dist-thermometer',
        kind: 'thermometer',
        label: { fr: 'Thermomètre', ar: 'محرار' },
        spec: '°C',
        hint: {
          fr: 'Un thermomètre mesure la température, pas le poids ni la masse.',
          ar: 'المحرار يقيس درجة الحرارة وليس الوزن أو الكتلة.',
        },
      },
    ],
    connections: [
      { from: 'slot-stand', to: 'slot-dyna', kind: 'mechanical-link', label: { fr: 'Support', ar: 'تثبيت' } },
      { from: 'slot-dyna', to: 'slot-mass', kind: 'mechanical-link', label: { fr: 'Suspension', ar: 'تعليق' } },
      { from: 'slot-mass', to: 'slot-balance', kind: 'mechanical-link', label: { fr: 'Pesée', ar: 'وزن الكتلة' } },
    ],
  }),

  'levers-balance': buildBlueprint({
    labId: 'levers-balance',
    domain: 'Mécanique',
    title: { fr: 'Montage : Leviers et loi des moments', ar: 'التركيب: الرافعات وقانون العزوم' },
    instruction: {
      fr: 'Placez le fléau sur son pivot, accrochez la masse de charge, le dynamomètre et la règle des bras de levier.',
      ar: 'ضع ذراع الرافعة على محور الارتكاز، علّق الكتلة، الدينامومتر والمسطرة لقياس ذراعي القوة.',
    },
    safetyTip: {
      fr: 'Équilibrez progressivement le levier pour éviter la chute brutale des masses.',
      ar: 'وازن الرافعة تدريجياً لتفادي سقوط الكتل بشكل مفاجئ.',
    },
    successMessage: {
      fr: 'Levier équilibré ! Vérifiez F₁·d₁ = F₂·d₂.',
      ar: 'الرافعة متوازنة! تحقق من العلاقة F₁·d₁ = F₂·d₂.',
    },
    items: [
      {
        id: 'slot-pivot',
        partId: 'part-pivot',
        kind: 'stand',
        label: { fr: 'Pivot / Axe d’équilibre', ar: 'محور الارتكاز' },
        symbol: 'O',
        spec: 'Point d’appui',
        slotLabel: { fr: 'Point d’appui O', ar: 'نقطة الارتكاز O' },
        role: { fr: 'Axe fixe autour duquel tourne la barre', ar: 'المحور الثابت الذي يدور حوله الذراع' },
        x: 50,
        y: 52,
        position3D: [0, 0, 0],
      },
      {
        id: 'slot-mass',
        partId: 'part-mass',
        kind: 'mass',
        label: { fr: 'Masse résistante', ar: 'كتلة مقاومة' },
        symbol: 'F₁',
        spec: 'm = 200 g',
        slotLabel: { fr: 'Côté charge', ar: 'جهة الحمولة' },
        role: { fr: 'Exerce un moment résistant F₁·d₁', ar: 'تطبق عزماً مقاوماً F₁·d₁' },
        x: 20,
        y: 44,
        position3D: [-2.4, 0, -0.2],
      },
      {
        id: 'slot-dyna',
        partId: 'part-dyna',
        kind: 'dynamometer',
        label: { fr: 'Dynamomètre moteur', ar: 'دينامومتر محرك' },
        symbol: 'F₂',
        spec: '0–5 N',
        slotLabel: { fr: 'Côté force motrice', ar: 'جهة القوة المحركة' },
        role: { fr: 'Mesure la force motrice équilibrante F₂', ar: 'يقيس القوة المحركة الموازنة F₂' },
        x: 80,
        y: 44,
        position3D: [2.4, 0, -0.2],
      },
      {
        id: 'slot-ruler',
        partId: 'part-ruler',
        kind: 'ruler',
        label: { fr: 'Règle graduée (bras de levier)', ar: 'مسطرة مدرجة (ذراع القوة)' },
        symbol: 'd',
        spec: '0–60 cm',
        slotLabel: { fr: 'Mesure d₁ et d₂', ar: 'قياس d₁ و d₂' },
        role: { fr: 'Mesure les distances orthogonales au pivot', ar: 'تقيس المسافات العمودية عن محور الارتكاز' },
        x: 50,
        y: 78,
        position3D: [0, 0, 1.1],
      },
    ],
    distractors: [
      {
        id: 'dist-lens',
        kind: 'lens',
        label: { fr: 'Lentille convergente', ar: 'عدسة مجمعة' },
        spec: 'Optique',
        hint: {
          fr: 'Une lentille appartient au banc d’optique, pas à une balance à levier.',
          ar: 'العدسة تنتمي إلى منضدة البصريات وليس إلى تركيب الرافعة.',
        },
      },
    ],
    connections: [
      { from: 'slot-mass', to: 'slot-pivot', kind: 'mechanical-link', label: { fr: 'Bras d₁', ar: 'الذراع d₁' } },
      { from: 'slot-pivot', to: 'slot-dyna', kind: 'mechanical-link', label: { fr: 'Bras d₂', ar: 'الذراع d₂' } },
      { from: 'slot-pivot', to: 'slot-ruler', kind: 'mechanical-link', label: { fr: 'Repérage', ar: 'قياس المسافة' } },
    ],
  }),

  'work-kinetic-energy': makeInclineBench({
    labId: 'work-kinetic-energy',
    title: { fr: 'Montage : Travail et théorème de l’énergie cinétique (TEC)', ar: 'التركيب: الشغل ومبرهنة الطاقة الحركية' },
    instruction: {
      fr: 'Assemblez le plan incliné, le chariot, le chronomètre et la règle pour vérifier ΔEc = ΣW(F).',
      ar: 'ركّب المستوى المائل، العربة، الميقات والمسطرة للتحقق من ΔEc = ΣW(F).',
    },
    safetyTip: {
      fr: 'Placez un amortisseur en bas du plan incliné pour arrêter le chariot en douceur.',
      ar: 'ضع ممتص صدمات أسفل المستوى المائل لإيقاف العربة بلطف.',
    },
    successMessage: {
      fr: 'Banc TEC prêt ! Comparez la variation d’énergie cinétique au travail du poids.',
      ar: 'منصة مبرهنة الطاقة الحركية جاهزة! قارن تغير الطاقة الحركية بشغل الوزن.',
    },
  }),

  'kepler-satellites': buildBlueprint({
    labId: 'kepler-satellites',
    domain: 'Mécanique',
    title: { fr: 'Montage : Satellites artificiels et lois de Kepler', ar: 'التركيب: الأقمار الاصطناعية وقوانين كيبلر' },
    instruction: {
      fr: 'Disposez l’astre central, le satellite en orbite, le chronomètre de période T et la règle orbitale.',
      ar: 'ضع الكوكب المركزي، القمر الاصطناعي، ميقات الدور المداري T ومسطرة نصف المحور الكبير.',
    },
    safetyTip: {
      fr: 'Utilisez des unités cohérentes (SI : m et s) pour vérifier la constante T²/a³.',
      ar: 'استعمل الوحدات العالمية (m و s) للتحقق من ثبات النسبة T²/a³.',
    },
    successMessage: {
      fr: 'Simulateur orbital configuré ! Vérifiez les trois lois de Kepler.',
      ar: 'محاكي المدار جاهز! تحقق من قوانين كيبلر الثلاثة.',
    },
    items: [
      {
        id: 'slot-planet',
        partId: 'part-planet',
        kind: 'mass',
        label: { fr: 'Astre attracteur (Terre)', ar: 'الكوكب الجاذب (الأرض)' },
        symbol: 'M_T',
        spec: 'M_T = 5,97×10²⁴ kg',
        slotLabel: { fr: 'Foyer orbital', ar: 'بؤرة المدار' },
        role: { fr: 'Exerce la force gravitationnelle centripète', ar: 'يطبق قوة التجاذب الكوني المركزية' },
        x: 24,
        y: 50,
        position3D: [-2.2, 0, 0],
      },
      {
        id: 'slot-sat',
        partId: 'part-sat',
        kind: 'puck',
        label: { fr: 'Satellite artificiel', ar: 'قمر اصطناعي' },
        symbol: 'm_s',
        spec: 'Orbite circulaire / elliptique',
        slotLabel: { fr: 'Mobile orbital', ar: 'الجسم المداري' },
        role: { fr: 'Décrit une trajectoire képlérienne autour de l’astre', ar: 'ينجز مساراً كيبليرياً حول الكوكب' },
        x: 56,
        y: 36,
        position3D: [0.4, 0, -0.6],
      },
      {
        id: 'slot-chrono',
        partId: 'part-chrono',
        kind: 'chrono',
        label: { fr: 'Horloge de période T', ar: 'ميقات الدور المداري T' },
        symbol: 'T',
        spec: 'Période de révolution',
        slotLabel: { fr: 'Mesure de T', ar: 'قياس الدور T' },
        role: { fr: 'Mesure la période de révolution T du satellite', ar: 'يقيس دور دوران القمر الاصطناعي T' },
        x: 82,
        y: 44,
        position3D: [2.5, 0, -0.2],
      },
      {
        id: 'slot-ruler',
        partId: 'part-ruler',
        kind: 'ruler',
        label: { fr: 'Télémètre orbital (rayon r)', ar: 'مقياس نصف قطر المدار r' },
        symbol: 'r',
        spec: 'r = R_T + h',
        slotLabel: { fr: 'Mesure de r', ar: 'قياس الشعاع r' },
        role: { fr: 'Mesure le demi-grand axe a ou le rayon orbital r', ar: 'يقيس نصف المحور الكبير a أو شعاع المدار r' },
        x: 54,
        y: 74,
        position3D: [0.4, 0, 1.0],
      },
    ],
    distractors: [
      {
        id: 'dist-ph',
        kind: 'ph-meter',
        label: { fr: 'pH-mètre', ar: 'جهاز pH-متر' },
        spec: 'Chimie',
        hint: {
          fr: 'Un pH-mètre mesure l’acidité d’une solution, pas une orbite spatiale.',
          ar: 'جهاز pH-متر يقيس حمضية المحاليل وليس مدار قمر اصطناعي.',
        },
      },
    ],
    connections: [
      { from: 'slot-planet', to: 'slot-sat', kind: 'mechanical-link', label: { fr: 'Gravitation', ar: 'تجاذب كوني' } },
      { from: 'slot-sat', to: 'slot-chrono', kind: 'mechanical-link', label: { fr: 'Période T', ar: 'الدور T' } },
      { from: 'slot-planet', to: 'slot-ruler', kind: 'mechanical-link', label: { fr: 'Rayon r', ar: 'الشعاع r' } },
    ],
  }),

  'hooke-equilibrium': makeSpringStandBench({
    labId: 'hooke-equilibrium',
    title: { fr: 'Montage : Loi de Hooke et équilibre d’un ressort', ar: 'التركيب: قانون هوك وتوازن نابض' },
    instruction: {
      fr: 'Suspendez le ressort à la potence, accrochez une masse marquée et placez la règle graduée pour mesurer Δl.',
      ar: 'علّق النابض بالحامل، أضف كتلة معلمة وضع المسطرة المدرجة لقياس الإطالة Δl.',
    },
    safetyTip: {
      fr: 'Stabilisez la masse avant de lire la graduation pour éviter les erreurs de parallaxe.',
      ar: 'انتظر سكون الكتلة قبل قراءة التدريجة لتفادي خطأ القراءة.',
    },
    successMessage: {
      fr: 'Banc de Hooke prêt ! Déterminez la constante de raideur k = P / Δl.',
      ar: 'جهاز هوك جاهز! حدد صلابة النابض k = P / Δl.',
    },
  }),

  'forces-machines': buildBlueprint({
    labId: 'forces-machines',
    domain: 'Mécanique',
    title: { fr: 'Montage : Poulie fixe et palan', ar: 'التركيب: البكرة الثابتة والملفاف' },
    instruction: {
      fr: 'Fixez la poulie sur la potence, accrochez la masse à soulever et reliez le fil au dynamomètre.',
      ar: 'ثبّت البكرة على الحامل، علّق الكتلة واربط الخيط بالدينامومتر.',
    },
    safetyTip: {
      fr: 'Assurez-vous que le fil reste bien engagé dans la gorge de la poulie.',
      ar: 'تأكد من بقاء الخيط داخل مجرى البكرة أثناء السحب.',
    },
    successMessage: {
      fr: 'Système à poulie assemblé ! Comparez la force motrice au poids de la charge.',
      ar: 'نظام البكرة جاهز! قارن القوة المحركة بوزن الحمولة.',
    },
    items: [
      {
        id: 'slot-stand',
        partId: 'part-stand',
        kind: 'stand',
        label: { fr: 'Potence haute', ar: 'حامل علوي' },
        spec: 'Support fixe',
        slotLabel: { fr: 'Support', ar: 'الحامل' },
        role: { fr: 'Soutient l’axe de la poulie', ar: 'يحمل محور البكرة' },
        x: 20,
        y: 34,
        position3D: [-2.4, 0, -0.4],
      },
      {
        id: 'slot-pulley',
        partId: 'part-pulley',
        kind: 'pulley',
        label: { fr: 'Poulie à gorge', ar: 'بكرة ذات مجرى' },
        spec: 'Frottement négligeable',
        slotLabel: { fr: 'Poulie', ar: 'البكرة' },
        role: { fr: 'Renvoie la direction de la force de traction', ar: 'تغيّر اتجاه قوة الجر' },
        x: 48,
        y: 30,
        position3D: [-0.2, 0, -0.5],
      },
      {
        id: 'slot-mass',
        partId: 'part-mass',
        kind: 'mass',
        label: { fr: 'Charge marquée', ar: 'حمولة معلمة' },
        symbol: 'P',
        spec: 'm = 300 g',
        slotLabel: { fr: 'Charge', ar: 'الحمولة' },
        role: { fr: 'Masse à soulever par le fil', ar: 'كتلة تُرفع بواسطة الخيط' },
        x: 34,
        y: 72,
        position3D: [-1.2, 0, 0.9],
      },
      {
        id: 'slot-dyna',
        partId: 'part-dyna',
        kind: 'dynamometer',
        label: { fr: 'Dynamomètre', ar: 'دينامومتر' },
        symbol: 'F',
        spec: '0–5 N',
        slotLabel: { fr: 'Traction', ar: 'قوة الجر' },
        role: { fr: 'Mesure la tension exercée sur le brin moteur', ar: 'يقيس شدة القوة المطبقة على الخيط' },
        x: 78,
        y: 62,
        position3D: [2.2, 0, 0.5],
      },
    ],
    distractors: [
      {
        id: 'dist-capacitor',
        kind: 'capacitor',
        label: { fr: 'Condensateur', ar: 'مكثف كهربائي' },
        spec: 'Électricité',
        hint: {
          fr: 'Un condensateur est un dipôle électrique, sans rôle dans une machine simple.',
          ar: 'المكثف ثنائي قطب كهربائي لا دور له في الآلات البسيطة.',
        },
      },
    ],
    connections: [
      { from: 'slot-stand', to: 'slot-pulley', kind: 'mechanical-link', label: { fr: 'Axe fixe', ar: 'محور ثابت' } },
      { from: 'slot-pulley', to: 'slot-mass', kind: 'mechanical-link', label: { fr: 'Brin charge', ar: 'طرف الحمولة' } },
      { from: 'slot-pulley', to: 'slot-dyna', kind: 'mechanical-link', label: { fr: 'Brin moteur', ar: 'طرف الجر' } },
    ],
  }),

  'average-speed': makeInclineBench({
    labId: 'average-speed',
    title: { fr: 'Montage : Vitesse moyenne et distance d’arrêt', ar: 'التركيب: السرعة المتوسطة ومسافة التوقف' },
    instruction: {
      fr: 'Placez la piste, le mobile, le chronomètre et la règle pour calculer v_m = d / Δt et la distance d’arrêt.',
      ar: 'ضع المسار، المتحرك، الميقات والمسطرة لحساب السرعة المتوسطة v_m = d / Δt ومسافة التوقف.',
    },
    safetyTip: {
      fr: 'Déclenchez et arrêtez le chronomètre exactement aux repères de départ et d’arrivée.',
      ar: 'شغّل وأوقف الميقات بدقة عند علامتي الانطلاق والوصول.',
    },
    successMessage: {
      fr: 'Piste de mesure prête ! Analysez vitesse moyenne et distance de freinage.',
      ar: 'مسار القياس جاهز! حلل السرعة المتوسطة ومسافة الكبح.',
    },
    inclineSpec: 'Piste horizontale L = 2 m',
    puckLabel: { fr: 'Véhicule miniature', ar: 'عربة مصغرة' },
  }),

  'inertia-principle': buildBlueprint({
    labId: 'inertia-principle',
    domain: 'Mécanique',
    title: { fr: 'Montage : Principe d’inertie sur table à coussin d’air', ar: 'التركيب: مبدأ القصور على منضدة ذات وسادة هوائية' },
    instruction: {
      fr: 'Installez la table horizontale, le mobile autoporteur, le chronomètre (τ) et la règle de chronophotographie.',
      ar: 'ركّب المنضدة الأفقية، الحامل الذاتي، الميقات (τ) ومسطرة التصوير المتتالي.',
    },
    safetyTip: {
      fr: 'Vérifiez l’horizontalité de la table à coussin d’air avant de lancer le mobile autoporteur.',
      ar: 'تحقق من أفقية المنضدة ذات الوسادة الهوائية قبل إطلاق الحامل الذاتي.',
    },
    successMessage: {
      fr: 'Table à coussin d’air prête ! Observez le mouvement rectiligne uniforme du centre d’inertie G.',
      ar: 'المنضدة ذات الوسادة الهوائية جاهزة! لاحظ الحركة المستقيمية المنتظمة لمركز القصور G.',
    },
    items: [
      {
        id: 'slot-table',
        partId: 'part-table',
        kind: 'incline',
        label: { fr: 'Table à coussin d’air horizontale', ar: 'منضدة ذات وسادة هوائية أفقية' },
        spec: 'α = 0° (sans frottement)',
        slotLabel: { fr: 'Table horizontale', ar: 'المنضدة الأفقية' },
        role: { fr: 'Supprime les frottements par coussin d’air', ar: 'تلغي الاحتكاكات بواسطة وسادة هوائية' },
        x: 24,
        y: 56,
        position3D: [-2.2, 0, 0.2],
      },
      {
        id: 'slot-puck',
        partId: 'part-puck',
        kind: 'puck',
        label: { fr: 'Mobile autoporteur', ar: 'حامل ذاتي' },
        symbol: 'G',
        spec: 'Pseudo-isolé',
        slotLabel: { fr: 'Mobile', ar: 'المتحرك' },
        role: { fr: 'Système mécaniquement pseudo-isolé (ΣF = 0)', ar: 'مجموعة شبه معزولة ميكانيكياً (ΣF = 0)' },
        x: 52,
        y: 44,
        position3D: [0, 0, -0.3],
      },
      {
        id: 'slot-chrono',
        partId: 'part-chrono',
        kind: 'chrono',
        label: { fr: 'Éclateur / Chronomètre τ', ar: 'ميقات التسجيل τ' },
        symbol: 'τ',
        spec: 'τ = 40 ms',
        slotLabel: { fr: 'Base de temps τ', ar: 'قاعدة الزمن τ' },
        role: { fr: 'Cadence l’enregistrement des positions successives', ar: 'يضبط تردد تسجيل المواضع المتتالية' },
        x: 78,
        y: 34,
        position3D: [2.2, 0, -0.6],
      },
      {
        id: 'slot-ruler',
        partId: 'part-ruler',
        kind: 'ruler',
        label: { fr: 'Règle millimétrée', ar: 'مسطرة مليمترية' },
        spec: '0–100 cm',
        slotLabel: { fr: 'Mesure des distances', ar: 'قياس المسافات' },
        role: { fr: 'Vérifie l’égalité des distances entre deux éclairs', ar: 'تتحقق من تساوي المسافات بين موضعين متتاليين' },
        x: 76,
        y: 72,
        position3D: [2.0, 0, 1.0],
      },
    ],
    distractors: [
      {
        id: 'dist-burner',
        kind: 'burner',
        label: { fr: 'Bec Bunsen', ar: 'موقد بنزن' },
        spec: 'Chimie',
        hint: {
          fr: 'Aucun chauffage n’est utilisé sur une table à coussin d’air.',
          ar: 'لا يُستعمل أي تسخين على المنضدة ذات الوسادة الهوائية.',
        },
      },
    ],
    connections: [
      { from: 'slot-table', to: 'slot-puck', kind: 'mechanical-link', label: { fr: 'Coussin d’air', ar: 'وسادة هوائية' } },
      { from: 'slot-puck', to: 'slot-chrono', kind: 'mechanical-link', label: { fr: 'Enregistrement τ', ar: 'تسجيل τ' } },
      { from: 'slot-table', to: 'slot-ruler', kind: 'mechanical-link', label: { fr: 'Repère x', ar: 'معلم x' } },
    ],
  }),

  'torque-equilibrium': buildBlueprint({
    labId: 'torque-equilibrium',
    domain: 'Mécanique',
    title: { fr: 'Montage : Théorème des moments autour d’un axe fixe', ar: 'التركيب: مبرهنة العزوم حول محور ثابت' },
    instruction: {
      fr: 'Placez l’axe fixe, la masse marquée, le dynamomètre et la règle pour vérifier ΣM_Δ(F) = 0.',
      ar: 'ضع المحور الثابت، الكتلة المعلمة، الدينامومتر والمسطرة للتحقق من ΣM_Δ(F) = 0.',
    },
    safetyTip: {
      fr: 'Tirez perpendiculairement à la barre avec le dynamomètre pour mesurer facilement le bras de levier.',
      ar: 'اسحب عمودياً على العارضة بالدينامومتر لتسهيل قياس ذراع القوة.',
    },
    successMessage: {
      fr: 'Barre en équilibre de rotation ! Vérifiez la somme algébrique des moments.',
      ar: 'العارضة في توازن دوراني! تحقق من المجموع الجبري للعزوم.',
    },
    items: [
      {
        id: 'slot-axis',
        partId: 'part-axis',
        kind: 'stand',
        label: { fr: 'Support à axe fixe Δ', ar: 'حامل ذو محور ثابت Δ' },
        symbol: 'Δ',
        spec: 'Axe horizontal',
        slotLabel: { fr: 'Axe fixe Δ', ar: 'المحور الثابت Δ' },
        role: { fr: 'Permet la rotation sans frottement de la barre', ar: 'يسمح بدوران العارضة بدون احتكاك' },
        x: 50,
        y: 44,
        position3D: [0, 0, -0.2],
      },
      {
        id: 'slot-mass',
        partId: 'part-mass',
        kind: 'mass',
        label: { fr: 'Masse marquée', ar: 'كتلة معلمة' },
        symbol: 'P',
        spec: 'm = 200 g',
        slotLabel: { fr: 'Couple horaire', ar: 'عزم في منحى الساعة' },
        role: { fr: 'Crée un moment de rotation autour de Δ', ar: 'تُحدث عزم دوران حول المحور Δ' },
        x: 20,
        y: 52,
        position3D: [-2.4, 0, 0.1],
      },
      {
        id: 'slot-dyna',
        partId: 'part-dyna',
        kind: 'dynamometer',
        label: { fr: 'Dynamomètre', ar: 'دينامومتر' },
        symbol: 'F',
        spec: '0–5 N',
        slotLabel: { fr: 'Force équilibrante', ar: 'القوة الموازنة' },
        role: { fr: 'Applique un moment opposé pour l’équilibre', ar: 'يطبق عزماً معاكساً لتحقيق التوازن' },
        x: 80,
        y: 52,
        position3D: [2.4, 0, 0.1],
      },
      {
        id: 'slot-ruler',
        partId: 'part-ruler',
        kind: 'ruler',
        label: { fr: 'Règle graduée', ar: 'مسطرة مدرجة' },
        symbol: 'd',
        spec: '0–50 cm',
        slotLabel: { fr: 'Bras de levier d', ar: 'ذراع القوة d' },
        role: { fr: 'Mesure la distance entre Δ et la droite d’action', ar: 'تقيس المسافة بين Δ وخط تأثير القوة' },
        x: 50,
        y: 78,
        position3D: [0, 0, 1.1],
      },
    ],
    distractors: [
      {
        id: 'dist-diode',
        kind: 'diode',
        label: { fr: 'Diode', ar: 'صمام ثنائي' },
        spec: 'Électronique',
        hint: {
          fr: 'Une diode est un composant électronique, inutile pour le théorème des moments.',
          ar: 'الصمام الثنائي مركبة إلكترونية لا تُستعمل في مبرهنة العزوم.',
        },
      },
    ],
    connections: [
      { from: 'slot-mass', to: 'slot-axis', kind: 'mechanical-link', label: { fr: 'Moment M₁', ar: 'العزم M₁' } },
      { from: 'slot-axis', to: 'slot-dyna', kind: 'mechanical-link', label: { fr: 'Moment M₂', ar: 'العزم M₂' } },
      { from: 'slot-axis', to: 'slot-ruler', kind: 'mechanical-link', label: { fr: 'Distance d', ar: 'المسافة d' } },
    ],
  }),

  'fixed-axis-rotation': buildBlueprint({
    labId: 'fixed-axis-rotation',
    domain: 'Mécanique',
    title: { fr: 'Montage : Mouvement de rotation uniforme autour d’un axe fixe', ar: 'التركيب: حركة دوران منتظم حول محور ثابت' },
    instruction: {
      fr: 'Assemblez le support d’axe, le disque/poulie en rotation, le chronomètre et la règle (rayon R).',
      ar: 'ركّب حامل المحور، القرص/البكرة الدوارة، الميقات والمسطرة (الشعاع R).',
    },
    safetyTip: {
      fr: 'Ne touchez pas le disque pendant sa rotation rapide.',
      ar: 'لا تلمس القرص أثناء دورانه السريع.',
    },
    successMessage: {
      fr: 'Disque rotatif prêt ! Mesurez la vitesse angulaire ω et la vitesse linéaire v = R·ω.',
      ar: 'القرص الدوار جاهز! قِس السرعة الزاوية ω والسرعة الخطية v = R·ω.',
    },
    items: [
      {
        id: 'slot-stand',
        partId: 'part-stand',
        kind: 'stand',
        label: { fr: 'Support d’axe fixe', ar: 'حامل محور ثابت' },
        symbol: 'Δ',
        spec: 'Roulement',
        slotLabel: { fr: 'Support Δ', ar: 'الحامل Δ' },
        role: { fr: 'Maintient l’axe de rotation fixe', ar: 'يثبّت محور الدوران' },
        x: 22,
        y: 50,
        position3D: [-2.2, 0, 0],
      },
      {
        id: 'slot-pulley',
        partId: 'part-pulley',
        kind: 'pulley',
        label: { fr: 'Disque / Poulie rotative', ar: 'قرص / بكرة دوارة' },
        symbol: 'ω',
        spec: 'R = 10 cm',
        slotLabel: { fr: 'Solide en rotation', ar: 'الجسم الدوار' },
        role: { fr: 'Tourne à vitesse angulaire ω constante', ar: 'يدور بسرعة زاوية ω ثابتة' },
        x: 52,
        y: 44,
        position3D: [0, 0, -0.3],
      },
      {
        id: 'slot-chrono',
        partId: 'part-chrono',
        kind: 'chrono',
        label: { fr: 'Chronomètre / Tachymètre', ar: 'ميقات / مقياس التردد' },
        symbol: 'T',
        spec: '±0,01 s',
        slotLabel: { fr: 'Mesure de période T', ar: 'قياس الدور T' },
        role: { fr: 'Mesure la période T et la fréquence N', ar: 'يقيس الدور T والتردد N' },
        x: 80,
        y: 36,
        position3D: [2.4, 0, -0.5],
      },
      {
        id: 'slot-ruler',
        partId: 'part-ruler',
        kind: 'ruler',
        label: { fr: 'Règle graduée', ar: 'مسطرة مدرجة' },
        symbol: 'R',
        spec: '0–30 cm',
        slotLabel: { fr: 'Mesure du rayon R', ar: 'قياس الشعاع R' },
        role: { fr: 'Mesure le rayon R d’un point M du disque', ar: 'تقيس شعاع النقطة M من القرص' },
        x: 74,
        y: 74,
        position3D: [1.8, 0, 1.0],
      },
    ],
    distractors: [
      {
        id: 'dist-pipette',
        kind: 'pipette',
        label: { fr: 'Pipette jaugée', ar: 'ماصة عيارية' },
        spec: 'Chimie',
        hint: {
          fr: 'Une pipette sert à prélever un volume liquide, pas à étudier une rotation.',
          ar: 'الماصة تُستعمل لأخذ حجم سائل وليس لدراسة حركة الدوران.',
        },
      },
    ],
    connections: [
      { from: 'slot-stand', to: 'slot-pulley', kind: 'mechanical-link', label: { fr: 'Axe Δ', ar: 'المحور Δ' } },
      { from: 'slot-pulley', to: 'slot-chrono', kind: 'mechanical-link', label: { fr: 'Période T', ar: 'الدور T' } },
      { from: 'slot-pulley', to: 'slot-ruler', kind: 'mechanical-link', label: { fr: 'Rayon R', ar: 'الشعاع R' } },
    ],
  }),

  'mechanical-energy': makeInclineBench({
    labId: 'mechanical-energy',
    title: { fr: 'Montage : Conservation de l’énergie mécanique (Ec ↔ Epp)', ar: 'التركيب: انحفاظ الطاقة الميكانيكية (Ec ↔ Epp)' },
    instruction: {
      fr: 'Placez la piste parabolique/inclinée, le mobile, le chronomètre et la règle de hauteur z.',
      ar: 'ضع المسار المائل/الشلجمي، المتحرك، الميقات ومسطرة قياس الارتفاع z.',
    },
    safetyTip: {
      fr: 'Lâchez le mobile sans vitesse initiale depuis la hauteur maximale z₀.',
      ar: 'أفلِت المتحرك بدون سرعة بدئية من الارتفاع الأقصى z₀.',
    },
    successMessage: {
      fr: 'Piste énergétique prête ! Observez l’échange entre Ec et Epp.',
      ar: 'مسار الطاقة جاهز! لاحظ التبادل بين Ec و Epp.',
    },
    inclineSpec: 'Piste parabolique sans frottement',
    extraRole: { fr: 'Mesure l’altitude z pour calculer Epp = m·g·z', ar: 'تقيس الارتفاع z لحساب Epp = m·g·z' },
  }),

  'push-pull-gravity': buildBlueprint({
    labId: 'push-pull-gravity',
    domain: 'Mécanique',
    title: { fr: 'Montage : Pousser, tirer et lâcher un objet', ar: 'التركيب: دفع وجذب وإفلات الأجسام' },
    instruction: {
      fr: 'Installez la piste, le mobile, le dynamomètre (traction/poussée) et la masse test.',
      ar: 'ركّب المسار، المتحرك، الدينامومتر (للدفع والجذب) والكتلة التجريبية.',
    },
    safetyTip: {
      fr: 'Exercez une traction progressive sur le dynamomètre sans à-coups.',
      ar: 'اسحب الدينامومتر تدريجياً بدون حركات مفاجئة.',
    },
    successMessage: {
      fr: 'Banc de découverte des forces prêt ! Testez poussée, traction et gravité.',
      ar: 'منصة اكتشاف القوى جاهزة! جرّب الدفع والجذب والجاذبية.',
    },
    items: [
      {
        id: 'slot-track',
        partId: 'part-track',
        kind: 'incline',
        label: { fr: 'Plan de glissement', ar: 'سطح الانزلاق' },
        spec: 'Horizontal',
        slotLabel: { fr: 'Support', ar: 'السطح' },
        role: { fr: 'Surface sur laquelle l’objet est poussé ou tiré', ar: 'السطح الذي يُدفع أو يُجذب عليه الجسم' },
        x: 24,
        y: 62,
        position3D: [-2.0, 0, 0.3],
      },
      {
        id: 'slot-puck',
        partId: 'part-puck',
        kind: 'puck',
        label: { fr: 'Objet mobile', ar: 'جسم متحرك' },
        spec: 'm = 100 g',
        slotLabel: { fr: 'Objet', ar: 'الجسم' },
        role: { fr: 'Se met en mouvement sous l’action d’une force', ar: 'يتحرك تحت تأثير قوة الدفع أو الجذب' },
        x: 52,
        y: 48,
        position3D: [0, 0, -0.2],
      },
      {
        id: 'slot-dyna',
        partId: 'part-dyna',
        kind: 'dynamometer',
        label: { fr: 'Dynamomètre', ar: 'دينامومتر' },
        symbol: 'F',
        spec: '0–5 N',
        slotLabel: { fr: 'Force exercée', ar: 'القوة المطبقة' },
        role: { fr: 'Mesure l’intensité de la traction ou poussée', ar: 'يقيس شدة قوة الجذب أو الدفع' },
        x: 80,
        y: 42,
        position3D: [2.4, 0, -0.3],
      },
    ],
    distractors: [
      {
        id: 'dist-mirror',
        kind: 'mirror',
        label: { fr: 'Miroir plan', ar: 'مرآة مستوية' },
        spec: 'Optique',
        hint: {
          fr: 'Un miroir réfléchit la lumière, il ne sert pas à pousser ou tirer un objet.',
          ar: 'المرآة تعكس الضوء ولا تُستعمل لدفع أو جذب الأجسام.',
        },
      },
    ],
    connections: [
      { from: 'slot-track', to: 'slot-puck', kind: 'mechanical-link', label: { fr: 'Contact', ar: 'تماس' } },
      { from: 'slot-puck', to: 'slot-dyna', kind: 'mechanical-link', label: { fr: 'Traction', ar: 'جذب' } },
    ],
  }),

  'universal-gravitation': buildBlueprint({
    labId: 'universal-gravitation',
    domain: 'Mécanique',
    title: { fr: 'Montage : Loi de la gravitation universelle', ar: 'التركيب: قانون التجاذب الكوني' },
    instruction: {
      fr: 'Disposez les deux masses m_A et m_B, le dynamomètre d’interaction et la règle de distance d.',
      ar: 'ضع الكتلتين m_A و m_B، مقياس قوة التجاذب ومسطرة المسافة d.',
    },
    safetyTip: {
      fr: 'La distance d se mesure toujours entre les centres des deux corps sphériques.',
      ar: 'تُقاس المسافة d دائماً بين مركزي الجسمين الكرويين.',
    },
    successMessage: {
      fr: 'Banc de gravitation prêt ! Vérifiez F = G · m_A · m_B / d².',
      ar: 'منصة التجاذب الكوني جاهزة! تحقق من F = G · m_A · m_B / d².',
    },
    items: [
      {
        id: 'slot-mass-a',
        partId: 'part-mass-a',
        kind: 'mass',
        label: { fr: 'Corps A (masse m_A)', ar: 'الجسم A (الكتلة m_A)' },
        symbol: 'm_A',
        spec: 'Sphère A',
        slotLabel: { fr: 'Masse m_A', ar: 'الكتلة m_A' },
        role: { fr: 'Exerce une attraction gravitationnelle sur B', ar: 'يطبق قوة تجاذب كوني على B' },
        x: 20,
        y: 46,
        position3D: [-2.4, 0, -0.2],
      },
      {
        id: 'slot-mass-b',
        partId: 'part-mass-b',
        kind: 'mass',
        label: { fr: 'Corps B (masse m_B)', ar: 'الجسم B (الكتلة m_B)' },
        symbol: 'm_B',
        spec: 'Sphère B',
        slotLabel: { fr: 'Masse m_B', ar: 'الكتلة m_B' },
        role: { fr: 'Subit la force réciproque F_{A/B}', ar: 'يخضع للقوة المتبادلة F_{A/B}' },
        x: 78,
        y: 46,
        position3D: [2.4, 0, -0.2],
      },
      {
        id: 'slot-dyna',
        partId: 'part-dyna',
        kind: 'dynamometer',
        label: { fr: 'Capteur de force (torsion)', ar: 'مستشعر القوة' },
        symbol: 'F',
        spec: 'Interaction réciproque',
        slotLabel: { fr: 'Mesure de F', ar: 'قياس القوة F' },
        role: { fr: 'Mesure l’intensité de la force gravitationnelle', ar: 'يقيس شدة قوة التجاذب الكوني' },
        x: 50,
        y: 28,
        position3D: [0, 0, -0.9],
      },
      {
        id: 'slot-ruler',
        partId: 'part-ruler',
        kind: 'ruler',
        label: { fr: 'Règle de distance d', ar: 'مسطرة المسافة d' },
        symbol: 'd',
        spec: 'Centre à centre',
        slotLabel: { fr: 'Distance d', ar: 'المسافة d' },
        role: { fr: 'Mesure la distance séparant les centres A et B', ar: 'تقيس المسافة الفاصلة بين المركزين A و B' },
        x: 50,
        y: 74,
        position3D: [0, 0, 1.0],
      },
    ],
    distractors: [
      {
        id: 'dist-filter',
        kind: 'filter',
        label: { fr: 'Entonnoir et filtre', ar: 'قمع وورق ترشيح' },
        spec: 'Chimie',
        hint: {
          fr: 'Un filtre sert à séparer un mélange hétérogène, pas à mesurer la gravitation.',
          ar: 'الترشيح يُستعمل لفصل خليط غير متجانس وليس لقياس التجاذب الكوني.',
        },
      },
    ],
    connections: [
      { from: 'slot-mass-a', to: 'slot-dyna', kind: 'mechanical-link', label: { fr: 'F_{A/B}', ar: 'F_{A/B}' } },
      { from: 'slot-dyna', to: 'slot-mass-b', kind: 'mechanical-link', label: { fr: 'F_{B/A}', ar: 'F_{B/A}' } },
      { from: 'slot-mass-a', to: 'slot-ruler', kind: 'mechanical-link', label: { fr: 'Distance d', ar: 'المسافة d' } },
    ],
  }),

  'lorentz-charged-particle': buildBlueprint({
    labId: 'lorentz-charged-particle',
    domain: 'Mécanique',
    title: { fr: 'Montage : Particule chargée dans un champ magnétique B', ar: 'التركيب: دقيقة مشحونة في مجال مغناطيسي B' },
    instruction: {
      fr: 'Placez la source de faisceau (générateur), les bobines créant B, l’écran de détection et la règle (rayon R).',
      ar: 'ضع منبع الحزمة (المولد)، الوشائع المولدة للمجال B، شاشة الكشف والمسطرة (الشعاع R).',
    },
    safetyTip: {
      fr: 'Réglez progressivement la tension accélératrice et le courant dans les bobines de Helmholtz.',
      ar: 'اضبط تدريجياً توتر التسريع والتيار في وشائع هلمهولتز.',
    },
    successMessage: {
      fr: 'Spectrographe magnétique prêt ! Observez la déviation circulaire R = m·v / (|q|·B).',
      ar: 'المطياف المغناطيسي جاهز! لاحظ المسار الدائري R = m·v / (|q|·B).',
    },
    items: [
      {
        id: 'slot-gen',
        partId: 'part-gen',
        kind: 'generator',
        label: { fr: 'Canon à particules / Alimentation', ar: 'مدفع الدقائق / مولد التوتر' },
        symbol: 'U',
        spec: 'Accélération v₀',
        slotLabel: { fr: 'Source v₀', ar: 'منبع الدقائق' },
        role: { fr: 'Accélère les particules chargées à la vitesse v₀', ar: 'يسرّع الدقائق المشحونة إلى السرعة v₀' },
        x: 18,
        y: 50,
        position3D: [-2.6, 0, 0],
      },
      {
        id: 'slot-mag',
        partId: 'part-mag',
        kind: 'solenoid',
        label: { fr: 'Bobines de Helmholtz (champ B)', ar: 'وشائع هلمهولتز (مجال B)' },
        symbol: 'B',
        spec: 'B uniforme',
        slotLabel: { fr: 'Champ magnétique B', ar: 'المجال المغناطيسي B' },
        role: { fr: 'Crée un champ magnétique uniforme perpendiculaire à v₀', ar: 'تولد مجالاً مغناطيسياً منتظماً عمودياً على v₀' },
        x: 48,
        y: 44,
        position3D: [-0.2, 0, -0.3],
      },
      {
        id: 'slot-screen',
        partId: 'part-screen',
        kind: 'screen',
        label: { fr: 'Écran fluorescent', ar: 'شاشة متألقة' },
        spec: 'Détection impact',
        slotLabel: { fr: 'Détecteur', ar: 'الكاشف' },
        role: { fr: 'Visualise la déviation par la force de Lorentz', ar: 'تُظهر الانحراف الناتج عن قوة لورنتز' },
        x: 80,
        y: 44,
        position3D: [2.4, 0, -0.3],
      },
      {
        id: 'slot-ruler',
        partId: 'part-ruler',
        kind: 'ruler',
        label: { fr: 'Règle graduée (rayon R)', ar: 'مسطرة مدرجة (الشعاع R)' },
        symbol: 'R',
        spec: '0–20 cm',
        slotLabel: { fr: 'Mesure de R', ar: 'قياس الشعاع R' },
        role: { fr: 'Mesure le rayon de courbure R de la trajectoire', ar: 'تقيس شعاع انحناء المسار R' },
        x: 50,
        y: 76,
        position3D: [0, 0, 1.0],
      },
    ],
    distractors: [
      {
        id: 'dist-beaker',
        kind: 'beaker',
        label: { fr: 'Bécher en verre', ar: 'كأس زجاجي' },
        spec: 'Chimie',
        hint: {
          fr: 'Un bécher n’intervient pas dans un dispositif de déviation magnétique.',
          ar: 'الكأس الزجاجي لا يُستعمل في جهاز الانحراف المغناطيسي.',
        },
      },
    ],
    connections: [
      { from: 'slot-gen', to: 'slot-mag', kind: 'wire-red', label: { fr: 'Faisceau q', ar: 'حزمة دقائق' } },
      { from: 'slot-mag', to: 'slot-screen', kind: 'wire-blue', label: { fr: 'Déviation', ar: 'انحراف' } },
      { from: 'slot-mag', to: 'slot-ruler', kind: 'mechanical-link', label: { fr: 'Rayon R', ar: 'الشعاع R' } },
    ],
  }),

  'three-forces-equilibrium': buildBlueprint({
    labId: 'three-forces-equilibrium',
    domain: 'Mécanique',
    title: { fr: 'Montage : Équilibre d’un solide soumis à trois forces', ar: 'التركيب: توازن جسم صلب خاضع لثلاث قوى' },
    instruction: {
      fr: 'Reliez le solide central aux deux dynamomètres latéraux et à la masse suspendue pour vérifier ΣF = 0.',
      ar: 'اربط الجسم المركزي بالدينامومترين الجانبيين والكتلة المعلقة للتحقق من ΣF = 0.',
    },
    safetyTip: {
      fr: 'Vérifiez que les trois fils sont coplanaires et concourants en un même point.',
      ar: 'تأكد من أن الخيوط الثلاثة مستوائية ومتلاقية في نقطة واحدة.',
    },
    successMessage: {
      fr: 'Équilibre à trois forces réalisé ! Vérifiez la ligne polygonale fermée.',
      ar: 'توازن ثلاث قوى محقق! تحقق من انغلاق الخط المضلعي للقوى.',
    },
    items: [
      {
        id: 'slot-dyna-1',
        partId: 'part-dyna-1',
        kind: 'dynamometer',
        label: { fr: 'Dynamomètre gauche (F₁)', ar: 'دينامومتر أيسر (F₁)' },
        symbol: 'F₁',
        spec: '0–5 N',
        slotLabel: { fr: 'Force F₁', ar: 'القوة F₁' },
        role: { fr: 'Mesure la tension du fil gauche', ar: 'يقيس شدة توتر الخيط الأيسر' },
        x: 18,
        y: 34,
        position3D: [-2.5, 0, -0.6],
      },
      {
        id: 'slot-dyna-2',
        partId: 'part-dyna-2',
        kind: 'dynamometer',
        label: { fr: 'Dynamomètre droit (F₂)', ar: 'دينامومتر أيمن (F₂)' },
        symbol: 'F₂',
        spec: '0–5 N',
        slotLabel: { fr: 'Force F₂', ar: 'القوة F₂' },
        role: { fr: 'Mesure la tension du fil droit', ar: 'يقيس شدة توتر الخيط الأيمن' },
        x: 82,
        y: 34,
        position3D: [2.5, 0, -0.6],
      },
      {
        id: 'slot-puck',
        partId: 'part-puck',
        kind: 'puck',
        label: { fr: 'Anneau / Plaque légère', ar: 'حلقة / صفيحة خفيفة' },
        spec: 'Masse négligeable',
        slotLabel: { fr: 'Solide en équilibre', ar: 'الجسم المتوازن' },
        role: { fr: 'Point de concours des trois forces coplanaires', ar: 'نقطة تلاقي القوى الثلاث المستوائية' },
        x: 50,
        y: 48,
        position3D: [0, 0, 0],
      },
      {
        id: 'slot-mass',
        partId: 'part-mass',
        kind: 'mass',
        label: { fr: 'Masse marquée (P)', ar: 'كتلة معلمة (P)' },
        symbol: 'P',
        spec: 'm = 200 g',
        slotLabel: { fr: 'Force P', ar: 'القوة P' },
        role: { fr: 'Exerce la troisième force verticale vers le bas', ar: 'تطبق القوة الثالثة الرأسية نحو الأسفل' },
        x: 50,
        y: 78,
        position3D: [0, 0, 1.1],
      },
    ],
    distractors: [
      {
        id: 'dist-laser',
        kind: 'laser',
        label: { fr: 'Laser He-Ne', ar: 'ليزر He-Ne' },
        spec: 'Optique',
        hint: {
          fr: 'Un laser n’est pas nécessaire pour équilibrer trois forces mécaniques.',
          ar: 'الليزر غير ضروري لدراسة توازن ثلاث قوى ميكانيكية.',
        },
      },
    ],
    connections: [
      { from: 'slot-dyna-1', to: 'slot-puck', kind: 'mechanical-link', label: { fr: 'F₁', ar: 'F₁' } },
      { from: 'slot-dyna-2', to: 'slot-puck', kind: 'mechanical-link', label: { fr: 'F₂', ar: 'F₂' } },
      { from: 'slot-puck', to: 'slot-mass', kind: 'mechanical-link', label: { fr: 'P', ar: 'P' } },
    ],
  }),

  'oscillation-energy-diagram': makeSpringStandBench({
    labId: 'oscillation-energy-diagram',
    title: { fr: 'Montage : Aspects énergétiques des oscillations mécaniques', ar: 'التركيب: المظاهر الطاقية للتذبذبات الميكانيكية' },
    instruction: {
      fr: 'Montez le ressort sur la potence, accrochez la masse et placez la règle pour relever x(t) et Epe.',
      ar: 'ركّب النابض على الحامل، علّق الكتلة وضع المسطرة لتحديد الأفصول x(t) و Epe.',
    },
    safetyTip: {
      fr: 'Repérez la position d’équilibre x = 0 avant de lancer les oscillations.',
      ar: 'حدّد موضع التوازن x = 0 قبل إطلاق التذبذبات.',
    },
    successMessage: {
      fr: 'Oscillateur énergétique prêt ! Étudiez Ec, Epe et Em = Ec + Epe.',
      ar: 'المتذبذب الطاقي جاهز! ادرس Ec و Epe و Em = Ec + Epe.',
    },
    springSpec: 'k = 30 N/m',
    massSpec: 'm = 200 g',
  }),

  'newton-second-law-cart': makeInclineBench({
    labId: 'newton-second-law-cart',
    title: { fr: 'Montage : Deuxième loi de Newton sur plan incliné', ar: 'التركيب: القانون الثاني لنيوتن على مستوى مائل' },
    instruction: {
      fr: 'Installez le plan incliné, le chariot, le chronomètre et la règle pour mesurer l’accélération a.',
      ar: 'ركّب المستوى المائل، العربة، الميقات والمسطرة لقياس التسارع a.',
    },
    safetyTip: {
      fr: 'Lâchez le chariot sans impulsion initiale afin que v₀ = 0.',
      ar: 'أفلِت العربة بدون دفع بدئي حتى تكون v₀ = 0.',
    },
    successMessage: {
      fr: 'Banc de Newton prêt ! Vérifiez ΣF = m · a sur le plan incliné.',
      ar: 'منصة نيوتن جاهزة! تحقق من ΣF = m · a على المستوى المائل.',
    },
  }),

  'vertical-up-down-motion': buildBlueprint({
    labId: 'vertical-up-down-motion',
    domain: 'Mécanique',
    title: { fr: 'Montage : Mouvement vertical (montée et chute)', ar: 'التركيب: الحركة الرأسية (صعود وسقوط)' },
    instruction: {
      fr: 'Placez la potence de repérage, la balle, la règle verticale et le chronomètre.',
      ar: 'ضع الحامل، الكرة، المسطرة الرأسية والميقات.',
    },
    safetyTip: {
      fr: 'Lancez la balle bien verticalement pour que la trajectoire reste rectiligne.',
      ar: 'اقذف الكرة رأسياً تماماً للحفاظ على مسار مستقيمي.',
    },
    successMessage: {
      fr: 'Banc vertical prêt ! Comparez la phase de montée décélérée et la chute accélérée.',
      ar: 'المنصة الرأسية جاهزة! قارن بين الصعود المتباطئ والسقوط المتسارع.',
    },
    items: [
      {
        id: 'slot-stand',
        partId: 'part-stand',
        kind: 'stand',
        label: { fr: 'Potence de guidage', ar: 'حامل التوجيه الرأسي' },
        spec: 'H = 1,5 m',
        slotLabel: { fr: 'Repère vertical', ar: 'معلم رأسي' },
        role: { fr: 'Définit l’axe vertical Oz', ar: 'يحدد المحور الرأسي Oz' },
        x: 22,
        y: 48,
        position3D: [-2.2, 0, 0],
      },
      {
        id: 'slot-ball',
        partId: 'part-ball',
        kind: 'mass',
        label: { fr: 'Balle sphérique', ar: 'كرة ملساء' },
        symbol: 'm',
        spec: 'm = 80 g',
        slotLabel: { fr: 'Balle', ar: 'الكرة' },
        role: { fr: 'Monte puis retombe sous l’action de son poids', ar: 'تصعد ثم تسقط تحت تأثير وزنها' },
        x: 50,
        y: 34,
        position3D: [0, 0, -0.5],
      },
      {
        id: 'slot-ruler',
        partId: 'part-ruler',
        kind: 'ruler',
        label: { fr: 'Règle graduée verticale', ar: 'مسطرة مدرجة رأسية' },
        symbol: 'h',
        spec: '0–150 cm',
        slotLabel: { fr: 'Hauteur max', ar: 'الارتفاع الأقصى' },
        role: { fr: 'Mesure la hauteur maximale atteinte', ar: 'تقيس الارتفاع الأقصى الذي تبلغه الكرة' },
        x: 50,
        y: 74,
        position3D: [0, 0, 1.0],
      },
      {
        id: 'slot-chrono',
        partId: 'part-chrono',
        kind: 'chrono',
        label: { fr: 'Chronomètre', ar: 'ميقات رقمي' },
        symbol: 't',
        spec: '±0,01 s',
        slotLabel: { fr: 'Temps de vol', ar: 'مدة الحركة' },
        role: { fr: 'Mesure les durées de montée et de descente', ar: 'يقيس مدتي الصعود والنزول' },
        x: 80,
        y: 46,
        position3D: [2.4, 0, -0.1],
      },
    ],
    distractors: [
      {
        id: 'dist-erlen',
        kind: 'erlenmeyer',
        label: { fr: 'Erlenmeyer', ar: 'دورق مخروطي' },
        spec: 'Chimie',
        hint: {
          fr: 'Un erlenmeyer est une verrerie de chimie, inutile pour étudier la chute d’une balle.',
          ar: 'الدورق المخروطي أداة كيميائية لا تُستعمل في دراسة حركة كرة.',
        },
      },
    ],
    connections: [
      { from: 'slot-stand', to: 'slot-ball', kind: 'mechanical-link', label: { fr: 'Axe Oz', ar: 'المحور Oz' } },
      { from: 'slot-ball', to: 'slot-ruler', kind: 'mechanical-link', label: { fr: 'Hauteur h', ar: 'الارتفاع h' } },
      { from: 'slot-ball', to: 'slot-chrono', kind: 'mechanical-link', label: { fr: 'Durée t', ar: 'المدة t' } },
    ],
  }),

  'wind-water-turbine': buildBlueprint({
    labId: 'wind-water-turbine',
    domain: 'Mécanique',
    title: { fr: 'Montage : Turbine à vent / eau et conversion d’énergie', ar: 'التركيب: عنفة الرياح والماء وتحويل الطاقة' },
    instruction: {
      fr: 'Fixez la turbine sur son support, reliez-la à la lampe témoin et placez le chronomètre de rotation.',
      ar: 'ثبّت العنفة على الحامل، اربطها بالمصباح الشاهد وضع الميقات لقياس سرعة الدوران.',
    },
    safetyTip: {
      fr: 'Éloignez les doigts des pales de la turbine lorsqu’elle tourne.',
      ar: 'أبعد أصابعك عن شفرات العنفة أثناء دورانها.',
    },
    successMessage: {
      fr: 'Turbine opérationnelle ! Observez la conversion d’énergie mécanique en énergie électrique.',
      ar: 'العنفة جاهزة! لاحظ تحويل الطاقة الميكانيكية إلى طاقة كهربائية.',
    },
    items: [
      {
        id: 'slot-stand',
        partId: 'part-stand',
        kind: 'stand',
        label: { fr: 'Support de turbine', ar: 'حامل العنفة' },
        spec: 'Axe horizontal',
        slotLabel: { fr: 'Support', ar: 'الحامل' },
        role: { fr: 'Maintient la turbine face au flux de vent ou d’eau', ar: 'يثبّت العنفة أمام تيار الرياح أو الماء' },
        x: 20,
        y: 52,
        position3D: [-2.4, 0, 0.1],
      },
      {
        id: 'slot-turbine',
        partId: 'part-turbine',
        kind: 'pulley',
        label: { fr: 'Turbine à pales + alternateur', ar: 'عنفة ذات شفرات + منوب' },
        spec: 'Conversion méca → élec',
        slotLabel: { fr: 'Turbine', ar: 'العنفة' },
        role: { fr: 'Capte l’énergie cinétique du fluide', ar: 'تلتقط الطاقة الحركية للمائع' },
        x: 50,
        y: 44,
        position3D: [0, 0, -0.3],
      },
      {
        id: 'slot-lamp',
        partId: 'part-lamp',
        kind: 'lamp',
        label: { fr: 'Lampe témoin', ar: 'مصباح شاهد' },
        symbol: 'L',
        spec: '3,5 V',
        slotLabel: { fr: 'Récepteur lumineux', ar: 'المستقبل الضوئي' },
        role: { fr: 'S’allume grâce à l’électricité produite', ar: 'يضيء بفضل الكهرباء المنتجة' },
        x: 80,
        y: 38,
        position3D: [2.4, 0, -0.5],
      },
      {
        id: 'slot-chrono',
        partId: 'part-chrono',
        kind: 'chrono',
        label: { fr: 'Chronomètre', ar: 'ميقات رقمي' },
        symbol: 'N',
        spec: 'tr/s',
        slotLabel: { fr: 'Vitesse de rotation', ar: 'سرعة الدوران' },
        role: { fr: 'Mesure la fréquence de rotation de la turbine', ar: 'يقيس تردد دوران العنفة' },
        x: 74,
        y: 74,
        position3D: [1.8, 0, 1.0],
      },
    ],
    distractors: [
      {
        id: 'dist-geiger',
        kind: 'geiger',
        label: { fr: 'Compteur Geiger', ar: 'عداد غايغر' },
        spec: 'Nucléaire',
        hint: {
          fr: 'Un compteur Geiger détecte les rayonnements nucléaires, pas le débit d’eau ou de vent.',
          ar: 'عداد غايغر يكشف الإشعاعات النووية وليس حركة الرياح أو الماء.',
        },
      },
    ],
    connections: [
      { from: 'slot-stand', to: 'slot-turbine', kind: 'mechanical-link', label: { fr: 'Fixation', ar: 'تثبيت' } },
      { from: 'slot-turbine', to: 'slot-lamp', kind: 'wire-red', label: { fr: 'Courant produit', ar: 'تيار منتج' } },
      { from: 'slot-turbine', to: 'slot-chrono', kind: 'mechanical-link', label: { fr: 'Rotation', ar: 'دوران' } },
    ],
  }),

  'motion-relativity-frame': makeInclineBench({
    labId: 'motion-relativity-frame',
    title: { fr: 'Montage : Relativité du mouvement et référentiel', ar: 'التركيب: نسبية الحركة واختيار المرجع' },
    instruction: {
      fr: 'Disposez la piste (référentiel terrestre), le mobile, le chronomètre et la règle graduée.',
      ar: 'ضع المسار (المرجع الأرضي)، المتحرك، الميقات والمسطرة المدرجة.',
    },
    safetyTip: {
      fr: 'Définissez clairement le corps de référence avant de qualifier un objet au repos ou en mouvement.',
      ar: 'حدّد الجسم المرجعي بوضوح قبل وصف جسم بأنه ساكن أو متحرك.',
    },
    successMessage: {
      fr: 'Référentiel défini ! Comparez la trajectoire selon l’observateur choisi.',
      ar: 'المرجع محدد! قارن المسار حسب الملاحظ المختار.',
    },
    inclineSpec: 'Rail horizontal (référentiel)',
  }),

  'work-power-force': buildBlueprint({
    labId: 'work-power-force',
    domain: 'Mécanique',
    title: { fr: 'Montage : Travail W et puissance P d’une force constante', ar: 'التركيب: شغل W وقدرة P قوة ثابتة' },
    instruction: {
      fr: 'Reliez le mobile au dynamomètre sur la piste, puis placez la règle (d) et le chronomètre (Δt).',
      ar: 'اربط المتحرك بالدينامومتر على المسار، ثم ضع المسطرة (d) والميقات (Δt).',
    },
    safetyTip: {
      fr: 'Maintenez une traction constante pendant tout le déplacement AB.',
      ar: 'حافظ على قوة جر ثابتة طوال الانتقال AB.',
    },
    successMessage: {
      fr: 'Banc travail-puissance prêt ! Calculez W = F·d·cos(α) et P = W / Δt.',
      ar: 'منصة الشغل والقدرة جاهزة! احسب W = F·d·cos(α) و P = W / Δt.',
    },
    items: [
      {
        id: 'slot-puck',
        partId: 'part-puck',
        kind: 'puck',
        label: { fr: 'Solide en translation', ar: 'جسم في حركة إزاحة' },
        spec: 'm = 250 g',
        slotLabel: { fr: 'Mobile', ar: 'المتحرك' },
        role: { fr: 'Subit la force constante F sur la distance AB', ar: 'يخضع للقوة الثابتة F على المسافة AB' },
        x: 24,
        y: 50,
        position3D: [-2.2, 0, 0],
      },
      {
        id: 'slot-dyna',
        partId: 'part-dyna',
        kind: 'dynamometer',
        label: { fr: 'Dynamomètre', ar: 'دينامومتر' },
        symbol: 'F',
        spec: '0–5 N',
        slotLabel: { fr: 'Force F', ar: 'القوة F' },
        role: { fr: 'Mesure l’intensité constante de la force motrice', ar: 'يقيس شدة القوة المحركة الثابتة' },
        x: 54,
        y: 36,
        position3D: [0.2, 0, -0.5],
      },
      {
        id: 'slot-ruler',
        partId: 'part-ruler',
        kind: 'ruler',
        label: { fr: 'Règle graduée', ar: 'مسطرة مدرجة' },
        symbol: 'AB',
        spec: '0–100 cm',
        slotLabel: { fr: 'Déplacement AB', ar: 'الانتقال AB' },
        role: { fr: 'Mesure la longueur du déplacement AB', ar: 'تقيس طول الانتقال AB' },
        x: 54,
        y: 74,
        position3D: [0.2, 0, 1.0],
      },
      {
        id: 'slot-chrono',
        partId: 'part-chrono',
        kind: 'chrono',
        label: { fr: 'Chronomètre', ar: 'ميقات رقمي' },
        symbol: 'Δt',
        spec: '±0,01 s',
        slotLabel: { fr: 'Durée Δt', ar: 'المدة Δt' },
        role: { fr: 'Mesure la durée pour calculer la puissance P', ar: 'يقيس المدة الزمنية لحساب القدرة P' },
        x: 82,
        y: 50,
        position3D: [2.5, 0, 0],
      },
    ],
    distractors: [
      {
        id: 'dist-osc',
        kind: 'oscilloscope',
        label: { fr: 'Oscilloscope', ar: 'راسم التذبذب' },
        spec: 'Électricité',
        hint: {
          fr: 'Un oscilloscope visualise une tension électrique, pas le travail mécanique.',
          ar: 'راسم التذبذب يعرض التوتر الكهربائي وليس الشغل الميكانيكي.',
        },
      },
    ],
    connections: [
      { from: 'slot-puck', to: 'slot-dyna', kind: 'mechanical-link', label: { fr: 'Force F', ar: 'القوة F' } },
      { from: 'slot-puck', to: 'slot-ruler', kind: 'mechanical-link', label: { fr: 'Distance AB', ar: 'المسافة AB' } },
      { from: 'slot-dyna', to: 'slot-chrono', kind: 'mechanical-link', label: { fr: 'Durée Δt', ar: 'المدة Δt' } },
    ],
  }),

  'mechanical-force-vector': buildBlueprint({
    labId: 'mechanical-force-vector',
    domain: 'Mécanique',
    title: { fr: 'Montage : Dynamomètre et représentation du vecteur force', ar: 'التركيب: الدينامومتر وتمثيل متجهة القوة' },
    instruction: {
      fr: 'Fixez le dynamomètre à la potence, accrochez la masse et placez la règle pour tracer le vecteur force.',
      ar: 'ثبّت الدينامومتر على الحامل، علّق الكتلة وضع المسطرة لتمثيل متجهة القوة بسلم مناسب.',
    },
    safetyTip: {
      fr: 'Choisissez une échelle simple (ex. 1 cm ↔ 1 N) pour représenter le vecteur force.',
      ar: 'اختر سلماً مناسباً (مثلاً 1 cm ↔ 1 N) لتمثيل متجهة القوة.',
    },
    successMessage: {
      fr: 'Banc de mesure de force prêt ! Déterminez les 4 caractéristiques du vecteur force.',
      ar: 'منصة قياس القوة جاهزة! حدد المميزات الأربع لمتجهة القوة.',
    },
    items: [
      {
        id: 'slot-stand',
        partId: 'part-stand',
        kind: 'stand',
        label: { fr: 'Potence', ar: 'حامل معدني' },
        spec: 'Support fixe',
        slotLabel: { fr: 'Support', ar: 'الحامل' },
        role: { fr: 'Maintient le dynamomètre', ar: 'يثبّت الدينامومتر' },
        x: 20,
        y: 44,
        position3D: [-2.4, 0, -0.2],
      },
      {
        id: 'slot-dyna',
        partId: 'part-dyna',
        kind: 'dynamometer',
        label: { fr: 'Dynamomètre', ar: 'دينامومتر' },
        symbol: 'F',
        spec: '0–5 N',
        slotLabel: { fr: 'Dynamomètre', ar: 'الدينامومتر' },
        role: { fr: 'Mesure l’intensité F de la force en Newton', ar: 'يقيس شدة القوة F بالنيوتن' },
        x: 50,
        y: 36,
        position3D: [0, 0, -0.5],
      },
      {
        id: 'slot-mass',
        partId: 'part-mass',
        kind: 'mass',
        label: { fr: 'Masse marquée', ar: 'كتلة معلمة' },
        spec: 'm = 200 g',
        slotLabel: { fr: 'Objet soumis', ar: 'الجسم الخاضع' },
        role: { fr: 'Définit le point d’application et la droite d’action', ar: 'تحدد نقطة التأثير وخط التأثير' },
        x: 80,
        y: 44,
        position3D: [2.4, 0, -0.2],
      },
      {
        id: 'slot-ruler',
        partId: 'part-ruler',
        kind: 'ruler',
        label: { fr: 'Règle graduée', ar: 'مسطرة مدرجة' },
        spec: 'Échelle vecteur',
        slotLabel: { fr: 'Tracé vecteur', ar: 'تمثيل المتجهة' },
        role: { fr: 'Permet de tracer la flèche proportionnelle à F', ar: 'تمكّن من رسم السهم المتناسب مع الشدة F' },
        x: 50,
        y: 76,
        position3D: [0, 0, 1.0],
      },
    ],
    distractors: [
      {
        id: 'dist-flask',
        kind: 'flask',
        label: { fr: 'Fiole jaugée', ar: 'حوجلة معيارية' },
        spec: 'Chimie',
        hint: {
          fr: 'Une fiole jaugée sert à préparer une solution chimique, pas à mesurer une force.',
          ar: 'الحوجلة المعيارية تُستعمل لتحضير المحاليل وليس لقياس القوة.',
        },
      },
    ],
    connections: [
      { from: 'slot-stand', to: 'slot-dyna', kind: 'mechanical-link', label: { fr: 'Fixation', ar: 'تثبيت' } },
      { from: 'slot-dyna', to: 'slot-mass', kind: 'mechanical-link', label: { fr: 'Force F', ar: 'القوة F' } },
      { from: 'slot-dyna', to: 'slot-ruler', kind: 'mechanical-link', label: { fr: 'Échelle', ar: 'سلم التمثيل' } },
    ],
  }),

  'solid-rotation-dynamics': buildBlueprint({
    labId: 'solid-rotation-dynamics',
    domain: 'Mécanique',
    title: { fr: 'Montage : Dynamique de rotation (Poulie-Masse)', ar: 'التركيب: ديناميك دوران جسم صلب (بكرة-كتلة)' },
    instruction: {
      fr: 'Montez la poulie sur son support, enroulez le fil avec la masse motrice et placez le chronomètre.',
      ar: 'ركّب البكرة على الحامل، لفّ الخيط مع الكتلة المحركة وضع الميقات.',
    },
    safetyTip: {
      fr: 'Dégagez la zone sous la masse avant de libérer la poulie.',
      ar: 'أخلِ المنطقة أسفل الكتلة قبل تحرير البكرة.',
    },
    successMessage: {
      fr: 'Système poulie-masse prêt ! Vérifiez la RFD en rotation : ΣM_Δ = J_Δ · θ̈.',
      ar: 'نظام البكرة-الكتلة جاهز! تحقق من العلاقة الأساسية للديناميك ΣM_Δ = J_Δ · θ̈.',
    },
    items: [
      {
        id: 'slot-stand',
        partId: 'part-stand',
        kind: 'stand',
        label: { fr: 'Potence d’axe Δ', ar: 'حامل المحور Δ' },
        symbol: 'Δ',
        spec: 'Support rigide',
        slotLabel: { fr: 'Support', ar: 'الحامل' },
        role: { fr: 'Maintient l’axe horizontal de la poulie', ar: 'يثبّت المحور الأفقي للبكرة' },
        x: 20,
        y: 36,
        position3D: [-2.4, 0, -0.4],
      },
      {
        id: 'slot-pulley',
        partId: 'part-pulley',
        kind: 'pulley',
        label: { fr: 'Poulie de moment d’inertie J_Δ', ar: 'بكرة عزم قصورها J_Δ' },
        symbol: 'J_Δ',
        spec: 'r = 6 cm',
        slotLabel: { fr: 'Poulie', ar: 'البكرة' },
        role: { fr: 'Subit le moment moteur T·r', ar: 'تخضع للعزم المحرك T·r' },
        x: 48,
        y: 36,
        position3D: [-0.2, 0, -0.4],
      },
      {
        id: 'slot-mass',
        partId: 'part-mass',
        kind: 'mass',
        label: { fr: 'Masse motrice m', ar: 'كتلة محركة m' },
        symbol: 'm',
        spec: 'm = 100 g',
        slotLabel: { fr: 'Masse suspendue', ar: 'الكتلة المعلقة' },
        role: { fr: 'Entraîne la poulie par son poids', ar: 'تحرّك البكرة بواسطة وزنها' },
        x: 48,
        y: 74,
        position3D: [-0.2, 0, 1.0],
      },
      {
        id: 'slot-chrono',
        partId: 'part-chrono',
        kind: 'chrono',
        label: { fr: 'Chronomètre / Tachymètre', ar: 'ميقات / مقياس السرعة' },
        symbol: 'θ̈',
        spec: '±0,01 s',
        slotLabel: { fr: 'Mesure accélération', ar: 'قياس التسارع' },
        role: { fr: 'Détermine l’accélération angulaire θ̈', ar: 'يحدد التسارع الزاوي θ̈' },
        x: 80,
        y: 44,
        position3D: [2.4, 0, -0.2],
      },
    ],
    distractors: [
      {
        id: 'dist-salt',
        kind: 'salt-bridge',
        label: { fr: 'Pont salin', ar: 'قنطرة أيونية' },
        spec: 'Électrochimie',
        hint: {
          fr: 'Un pont salin sert dans une pile électrochimique, pas en dynamique de rotation.',
          ar: 'القنطرة الأيونية تُستعمل في الأعمدة الكهروكيميائية وليس في ديناميك الدوران.',
        },
      },
    ],
    connections: [
      { from: 'slot-stand', to: 'slot-pulley', kind: 'mechanical-link', label: { fr: 'Axe Δ', ar: 'المحور Δ' } },
      { from: 'slot-pulley', to: 'slot-mass', kind: 'mechanical-link', label: { fr: 'Fil tendu', ar: 'خيط مشدود' } },
      { from: 'slot-pulley', to: 'slot-chrono', kind: 'mechanical-link', label: { fr: 'Mesure ω(t)', ar: 'قياس ω(t)' } },
    ],
  }),

  'object-fall-discovery': buildBlueprint({
    labId: 'object-fall-discovery',
    domain: 'Mécanique',
    title: { fr: 'Montage : Découverte de la chute des objets', ar: 'التركيب: اكتشاف سقوط الأجسام نحو الأرض' },
    instruction: {
      fr: 'Placez la potence de lâcher, l’objet à lâcher, la règle de hauteur et le chronomètre.',
      ar: 'ضع حامل الإفلات، الجسم الساقط، مسطرة الارتفاع والميقات.',
    },
    safetyTip: {
      fr: 'Lâchez les objets depuis la même hauteur pour comparer leurs chutes.',
      ar: 'أفلِت الأجسام من نفس الارتفاع لمقارنة سقوطها.',
    },
    successMessage: {
      fr: 'Dispositif de chute prêt ! Observez l’attraction terrestre sur différents objets.',
      ar: 'جهاز السقوط جاهز! لاحظ جاذبية الأرض على أجسام مختلفة.',
    },
    items: [
      {
        id: 'slot-stand',
        partId: 'part-stand',
        kind: 'stand',
        label: { fr: 'Potence de lâcher', ar: 'حامل الإفلات' },
        spec: 'H = 1 m',
        slotLabel: { fr: 'Point de lâcher', ar: 'نقطة الإفلات' },
        role: { fr: 'Assure une hauteur de départ identique', ar: 'يضمن نفس ارتفاع الانطلاق' },
        x: 24,
        y: 34,
        position3D: [-2.0, 0, -0.5],
      },
      {
        id: 'slot-mass',
        partId: 'part-mass',
        kind: 'mass',
        label: { fr: 'Objet test (bille)', ar: 'جسم تجريبي (كرية)' },
        spec: 'm = 100 g',
        slotLabel: { fr: 'Objet en chute', ar: 'الجسم الساقط' },
        role: { fr: 'Tombe verticalement vers le sol', ar: 'يسقط رأسياً نحو الأرض' },
        x: 52,
        y: 44,
        position3D: [0, 0, -0.2],
      },
      {
        id: 'slot-ruler',
        partId: 'part-ruler',
        kind: 'ruler',
        label: { fr: 'Règle graduée', ar: 'مسطرة مدرجة' },
        spec: '0–100 cm',
        slotLabel: { fr: 'Hauteur h', ar: 'الارتفاع h' },
        role: { fr: 'Mesure la hauteur de chute', ar: 'تقيس ارتفاع السقوط' },
        x: 52,
        y: 76,
        position3D: [0, 0, 1.0],
      },
      {
        id: 'slot-chrono',
        partId: 'part-chrono',
        kind: 'chrono',
        label: { fr: 'Chronomètre', ar: 'ميقات رقمي' },
        spec: '±0,01 s',
        slotLabel: { fr: 'Durée de chute', ar: 'مدة السقوط' },
        role: { fr: 'Mesure le temps de chute jusqu’au sol', ar: 'يقيس مدة السقوط حتى الأرض' },
        x: 80,
        y: 48,
        position3D: [2.4, 0, 0],
      },
    ],
    distractors: [
      {
        id: 'dist-compass',
        kind: 'compass',
        label: { fr: 'Boussole', ar: 'بوصلة' },
        spec: 'Magnétisme',
        hint: {
          fr: 'Une boussole indique le nord magnétique, elle ne mesure pas la chute des objets.',
          ar: 'البوصلة تشير إلى الشمال المغناطيسي ولا تقيس سقوط الأجسام.',
        },
      },
    ],
    connections: [
      { from: 'slot-stand', to: 'slot-mass', kind: 'mechanical-link', label: { fr: 'Lâcher', ar: 'إفلات' } },
      { from: 'slot-mass', to: 'slot-ruler', kind: 'mechanical-link', label: { fr: 'Hauteur', ar: 'الارتفاع' } },
      { from: 'slot-mass', to: 'slot-chrono', kind: 'mechanical-link', label: { fr: 'Temps', ar: 'المدة' } },
    ],
  }),

  'two-forces-equilibrium-3ac': buildBlueprint({
    labId: 'two-forces-equilibrium-3ac',
    domain: 'Mécanique',
    title: { fr: 'Montage : Équilibre d’un corps soumis à deux forces', ar: 'التركيب: توازن جسم خاضع لقوتين' },
    instruction: {
      fr: 'Reliez la plaque légère aux deux dynamomètres opposés pour vérifier les conditions d’équilibre.',
      ar: 'اربط الصفيحة الخفيفة بالدينامومترين المتقابلين للتحقق من شروط التوازن.',
    },
    safetyTip: {
      fr: 'Utilisez une plaque de masse négligeable devant les forces mesurées par les dynamomètres.',
      ar: 'استعمل صفيحة خفيفة كتلتها مهملة أمام شدتي القوتين المقاستين.',
    },
    successMessage: {
      fr: 'Équilibre à deux forces validé ! Même droite d’action, même intensité, sens opposés (F₁ + F₂ = 0).',
      ar: 'توازن قوتين محقق! نفس خط التأثير، نفس الشدة ومنحيان متعاكسان (F₁ + F₂ = 0).',
    },
    items: [
      {
        id: 'slot-dyna-1',
        partId: 'part-dyna-1',
        kind: 'dynamometer',
        label: { fr: 'Dynamomètre D₁', ar: 'دينامومتر D₁' },
        symbol: 'F₁',
        spec: '0–5 N',
        slotLabel: { fr: 'Force F₁', ar: 'القوة F₁' },
        role: { fr: 'Exerce la traction vers la gauche', ar: 'يطبق قوة الجر نحو اليسار' },
        x: 18,
        y: 50,
        position3D: [-2.6, 0, 0],
      },
      {
        id: 'slot-plate',
        partId: 'part-plate',
        kind: 'puck',
        label: { fr: 'Plaque légère (corps S)', ar: 'صفيحة خفيفة (الجسم S)' },
        symbol: 'S',
        spec: 'm ≈ 2 g',
        slotLabel: { fr: 'Corps S', ar: 'الجسم S' },
        role: { fr: 'Solide en équilibre soumis à F₁ et F₂', ar: 'جسم في توازن تحت تأثير F₁ و F₂' },
        x: 50,
        y: 50,
        position3D: [0, 0, 0],
      },
      {
        id: 'slot-dyna-2',
        partId: 'part-dyna-2',
        kind: 'dynamometer',
        label: { fr: 'Dynamomètre D₂', ar: 'دينامومتر D₂' },
        symbol: 'F₂',
        spec: '0–5 N',
        slotLabel: { fr: 'Force F₂', ar: 'القوة F₂' },
        role: { fr: 'Exerce la traction opposée vers la droite', ar: 'يطبق قوة الجر المعاكسة نحو اليمين' },
        x: 82,
        y: 50,
        position3D: [2.6, 0, 0],
      },
    ],
    distractors: [
      {
        id: 'dist-resistor',
        kind: 'resistor',
        label: { fr: 'Conducteur ohmique', ar: 'موصل أومي' },
        symbol: 'R',
        spec: '100 Ω',
        hint: {
          fr: 'Un conducteur ohmique est un composant électrique, sans lien avec l’équilibre mécanique.',
          ar: 'الموصل الأومي مركبة كهربائية لا علاقة لها بالتوازن الميكانيكي.',
        },
      },
    ],
    connections: [
      { from: 'slot-dyna-1', to: 'slot-plate', kind: 'mechanical-link', label: { fr: 'F₁', ar: 'F₁' } },
      { from: 'slot-plate', to: 'slot-dyna-2', kind: 'mechanical-link', label: { fr: 'F₂', ar: 'F₂' } },
    ],
  }),

  'mechanical-actions-types': buildBlueprint({
    labId: 'mechanical-actions-types',
    domain: 'Mécanique',
    title: { fr: 'Montage : Actions mécaniques (contact, distance, frottement)', ar: 'التركيب: التأثيرات الميكانيكية (تماس، عن بُعد، احتكاك)' },
    instruction: {
      fr: 'Disposez le plan incliné, le mobile, le dynamomètre (action de contact) et l’aimant (action à distance).',
      ar: 'ضع المستوى المائل، المتحرك، الدينامومتر (تأثير تماس) والمغناطيس (تأثير عن بُعد).',
    },
    safetyTip: {
      fr: 'Approchez l’aimant progressivement pour observer l’action à distance sans choc.',
      ar: 'قرّب المغناطيس تدريجياً لملاحظة التأثير عن بُعد بدون اصطدام.',
    },
    successMessage: {
      fr: 'Banc des actions mécaniques prêt ! Distinguez actions localisées, réparties et à distance.',
      ar: 'منصة التأثيرات الميكانيكية جاهزة! ميّز بين التأثيرات المموضعة والموزعة وعن بُعد.',
    },
    items: [
      {
        id: 'slot-incline',
        partId: 'part-incline',
        kind: 'incline',
        label: { fr: 'Plan de glissement', ar: 'مستوى الانزلاق' },
        spec: 'Contact réparti',
        slotLabel: { fr: 'Support', ar: 'السطح' },
        role: { fr: 'Exerce une réaction de contact avec frottement', ar: 'يطبق تأثير تماس موزع باحتكاك' },
        x: 22,
        y: 62,
        position3D: [-2.2, 0, 0.3],
      },
      {
        id: 'slot-puck',
        partId: 'part-puck',
        kind: 'puck',
        label: { fr: 'Mobile ferromagnétique', ar: 'متحرك حديدي' },
        spec: 'Receveur',
        slotLabel: { fr: 'Receveur', ar: 'المؤثَّر عليه' },
        role: { fr: 'Corps qui subit les différentes actions mécaniques', ar: 'الجسم الذي يخضع لمختلف التأثيرات الميكانيكية' },
        x: 50,
        y: 48,
        position3D: [0, 0, -0.1],
      },
      {
        id: 'slot-dyna',
        partId: 'part-dyna',
        kind: 'dynamometer',
        label: { fr: 'Dynamomètre', ar: 'دينامومتر' },
        spec: 'Contact localisé',
        slotLabel: { fr: 'Action de contact', ar: 'تأثير تماس' },
        role: { fr: 'Applique une action de contact localisée', ar: 'يطبق تأثير تماس مموضع' },
        x: 78,
        y: 34,
        position3D: [2.2, 0, -0.6],
      },
      {
        id: 'slot-magnet',
        partId: 'part-magnet',
        kind: 'magnet',
        label: { fr: 'Aimant droit', ar: 'مغناطيس مستقيم' },
        spec: 'Action à distance',
        slotLabel: { fr: 'Action à distance', ar: 'تأثير عن بُعد' },
        role: { fr: 'Attire le mobile sans le toucher', ar: 'يجذب المتحرك دون ملامسته' },
        x: 78,
        y: 72,
        position3D: [2.2, 0, 0.9],
      },
    ],
    distractors: [
      {
        id: 'dist-distiller',
        kind: 'distiller',
        label: { fr: 'Montage à distiller', ar: 'جهاز التقطير' },
        spec: 'Chimie',
        hint: {
          fr: 'Un montage à distiller sépare des liquides, il n’étudie pas les actions mécaniques.',
          ar: 'جهاز التقطير يفصل السوائل ولا يُستعمل لدراسة التأثيرات الميكانيكية.',
        },
      },
    ],
    connections: [
      { from: 'slot-incline', to: 'slot-puck', kind: 'mechanical-link', label: { fr: 'Frottement', ar: 'احتكاك' } },
      { from: 'slot-puck', to: 'slot-dyna', kind: 'mechanical-link', label: { fr: 'Contact', ar: 'تماس' } },
      { from: 'slot-puck', to: 'slot-magnet', kind: 'mechanical-link', label: { fr: 'À distance', ar: 'عن بُعد' } },
    ],
  }),

  'motion-trajectories-tc': buildBlueprint({
    labId: 'motion-trajectories-tc',
    domain: 'Mécanique',
    title: { fr: 'Montage : Chronophotographie, trajectoires et vitesses', ar: 'التركيب: التصوير المتتالي، المسارات والسرعات' },
    instruction: {
      fr: 'Placez la table à coussin d’air, le mobile autoporteur, le chronomètre τ et la règle graduée.',
      ar: 'ضع المنضدة ذات الوسادة الهوائية، الحامل الذاتي، ميقات التسجيل τ والمسطرة المدرجة.',
    },
    safetyTip: {
      fr: 'Relevez la durée τ entre deux points consécutifs pour calculer la vitesse instantanée v_i.',
      ar: 'سجّل المدة الزمنية τ بين موضعين متتاليين لحساب السرعة اللحظية v_i.',
    },
    successMessage: {
      fr: 'Banc de chronophotographie prêt ! Tracez les vecteurs vitesse v_i.',
      ar: 'منصة التصوير المتتالي جاهزة! مثّل متجهات السرعة اللحظية v_i.',
    },
    items: [
      {
        id: 'slot-table',
        partId: 'part-table',
        kind: 'incline',
        label: { fr: 'Table d’enregistrement', ar: 'منضدة التسجيل' },
        spec: 'Plan gradué',
        slotLabel: { fr: 'Table', ar: 'المنضدة' },
        role: { fr: 'Enregistre la trajectoire du mobile', ar: 'تسجّل مسار المتحرك' },
        x: 22,
        y: 56,
        position3D: [-2.2, 0, 0.2],
      },
      {
        id: 'slot-puck',
        partId: 'part-puck',
        kind: 'puck',
        label: { fr: 'Mobile autoporteur', ar: 'حامل ذاتي' },
        spec: 'Traceur M_i',
        slotLabel: { fr: 'Mobile', ar: 'المتحرك' },
        role: { fr: 'Décrit une trajectoire rectiligne ou curviligne', ar: 'ينجز مساراً مستقيمياً أو منحنياً' },
        x: 52,
        y: 44,
        position3D: [0, 0, -0.3],
      },
      {
        id: 'slot-chrono',
        partId: 'part-chrono',
        kind: 'chrono',
        label: { fr: 'Chronomètre τ', ar: 'ميقات τ' },
        symbol: 'τ',
        spec: 'τ = 40 ms',
        slotLabel: { fr: 'Intervalle τ', ar: 'المدة τ' },
        role: { fr: 'Fixe l’intervalle de temps entre M_i et M_{i+1}', ar: 'يضبط المدة الزمنية بين M_i و M_{i+1}' },
        x: 80,
        y: 36,
        position3D: [2.4, 0, -0.5],
      },
      {
        id: 'slot-ruler',
        partId: 'part-ruler',
        kind: 'ruler',
        label: { fr: 'Règle graduée', ar: 'مسطرة مدرجة' },
        spec: '±1 mm',
        slotLabel: { fr: 'Mesure M_{i-1}M_{i+1}', ar: 'قياس M_{i-1}M_{i+1}' },
        role: { fr: 'Permet de calculer v_i = M_{i-1}M_{i+1} / (2τ)', ar: 'تمكّن من حساب v_i = M_{i-1}M_{i+1} / (2τ)' },
        x: 74,
        y: 74,
        position3D: [1.8, 0, 1.0],
      },
    ],
    distractors: [
      {
        id: 'dist-solar',
        kind: 'solar-panel',
        label: { fr: 'Panneau photovoltaïque', ar: 'لوح شمسي' },
        spec: 'Énergie',
        hint: {
          fr: 'Un panneau solaire n’intervient pas dans un relevé de chronophotographie.',
          ar: 'اللوح الشمسي لا يُستعمل في تجربة التصوير المتتالي.',
        },
      },
    ],
    connections: [
      { from: 'slot-table', to: 'slot-puck', kind: 'mechanical-link', label: { fr: 'Trajectoire', ar: 'المسار' } },
      { from: 'slot-puck', to: 'slot-chrono', kind: 'mechanical-link', label: { fr: 'Cadence τ', ar: 'التردد τ' } },
      { from: 'slot-table', to: 'slot-ruler', kind: 'mechanical-link', label: { fr: 'Mesure', ar: 'قياس' } },
    ],
  }),

  'laplace-force': buildBlueprint({
    labId: 'laplace-force',
    domain: 'Mécanique',
    title: { fr: 'Montage : Force électromagnétique de Laplace (Rails)', ar: 'التركيب: قوة لابلاص الكهرمغناطيسية (السكتين)' },
    instruction: {
      fr: 'Reliez le générateur continu aux rails conducteurs, placez l’aimant en U (champ B) et l’ampèremètre.',
      ar: 'اربط المولد المستمر بسكتي لابلاص، ضع المغناطيس على شكل U (المجال B) والأمبيرمتر.',
    },
    safetyTip: {
      fr: 'Limitez l’intensité du courant I pour éviter l’échauffement rapide de la tige conductrice.',
      ar: 'حدّ من شدة التيار I لتفادي التسخين السريع للساق الموصلة.',
    },
    successMessage: {
      fr: 'Rails de Laplace prêts ! Vérifiez le sens de la force F = I·L∧B par la règle de la main droite.',
      ar: 'سكتا لابلاص جاهزتان! تحقق من منحى قوة لابلاص F = I·L∧B.',
    },
    items: [
      {
        id: 'slot-gen',
        partId: 'part-gen',
        kind: 'generator',
        label: { fr: 'Générateur continu', ar: 'مولد تيار مستمر' },
        symbol: 'E',
        spec: '0–12 V DC',
        slotLabel: { fr: 'Alimentation', ar: 'التغذية' },
        role: { fr: 'Fournit le courant continu I dans la tige', ar: 'يزود الساق بالتيار المستمر I' },
        x: 18,
        y: 52,
        position3D: [-2.6, 0, 0.1],
      },
      {
        id: 'slot-amp',
        partId: 'part-amp',
        kind: 'ammeter',
        label: { fr: 'Ampèremètre', ar: 'أمبيرمتر' },
        symbol: 'A',
        spec: '0–5 A',
        slotLabel: { fr: 'Mesure de I', ar: 'قياس التيار I' },
        role: { fr: 'Mesure l’intensité I traversant la tige mobile', ar: 'يقيس شدة التيار I المار في الساق' },
        x: 42,
        y: 28,
        position3D: [-0.6, 0, -0.8],
      },
      {
        id: 'slot-rails',
        partId: 'part-rails',
        kind: 'incline',
        label: { fr: 'Rails de Laplace + tige mobile', ar: 'سكتا لابلاص + ساق موصلة' },
        symbol: 'L',
        spec: 'L = 10 cm',
        slotLabel: { fr: 'Rails conducteurs', ar: 'السكتان' },
        role: { fr: 'La tige roule sous l’action de la force de Laplace', ar: 'تتدحرج الساق تحت تأثير قوة لابلاص' },
        x: 64,
        y: 54,
        position3D: [1.0, 0, 0.2],
      },
      {
        id: 'slot-magnet',
        partId: 'part-magnet',
        kind: 'magnet',
        label: { fr: 'Aimant en U', ar: 'مغناطيس على شكل U' },
        symbol: 'B',
        spec: 'B = 0,2 T',
        slotLabel: { fr: 'Champ B', ar: 'المجال B' },
        role: { fr: 'Crée un champ magnétique uniforme vertical', ar: 'يولد مجالاً مغناطيسياً منتظماً رأسياً' },
        x: 84,
        y: 54,
        position3D: [2.6, 0, 0.2],
      },
    ],
    distractors: [
      {
        id: 'dist-lens',
        kind: 'lens',
        label: { fr: 'Lentille mince', ar: 'عدسة رقيقة' },
        spec: 'Optique',
        hint: {
          fr: 'Une lentille ne sert pas dans un montage de force de Laplace.',
          ar: 'العدسة لا تُستعمل في تركيب قوة لابلاص.',
        },
      },
    ],
    connections: [
      { from: 'slot-gen', to: 'slot-amp', kind: 'wire-red', label: { fr: 'Fil +', ar: 'سلك +' } },
      { from: 'slot-amp', to: 'slot-rails', kind: 'wire-red', label: { fr: 'Courant I', ar: 'تيار I' } },
      { from: 'slot-rails', to: 'slot-gen', kind: 'wire-black', label: { fr: 'Retour −', ar: 'رجوع −' } },
      { from: 'slot-magnet', to: 'slot-rails', kind: 'mechanical-link', label: { fr: 'Champ B', ar: 'المجال B' } },
    ],
  }),

  // =========================================================================
  // ONDES (6 labs)
  // =========================================================================

  'mechanical-wave': makeWaveBench({
    labId: 'mechanical-wave',
    title: { fr: 'Montage : Onde mécanique progressive périodique', ar: 'التركيب: الموجة الميكانيكية المتوالية الدورية' },
    instruction: {
      fr: 'Reliez le GBF/vibreur à la cuve à ondes, puis placez l’oscilloscope et la règle graduée pour mesurer λ.',
      ar: 'اربط مولد الترددات المنخفضة بحوض الموجات، ثم ضع راسم التذبذب والمسطرة المدرجة لقياس طول الموجة λ.',
    },
    safetyTip: {
      fr: 'Évitez toute projection d’eau sur les bornes électriques du GBF.',
      ar: 'تجنّب تناثر الماء على مرابط مولد الترددات المنخفضة.',
    },
    successMessage: {
      fr: 'Cuve à ondes prête ! Mesurez la longueur d’onde λ et vérifiez v = λ · N.',
      ar: 'حوض الموجات جاهز! قِس طول الموجة λ وتحقق من v = λ · N.',
    },
    sourceKind: 'gbf',
    sourceLabel: { fr: 'GBF + Vibreur', ar: 'مولد GBF + هزاز' },
    sourceSpec: 'N = 10–100 Hz',
    mediumKind: 'wave-tank',
    mediumLabel: { fr: 'Cuve à ondes', ar: 'حوض الموجات' },
    mediumSpec: 'Surface de l’eau',
    sensorKind: 'oscilloscope',
    sensorLabel: { fr: 'Stroboscope / Oscilloscope', ar: 'الومّاض / راسم التذبذب' },
    sensorSpec: 'Synchronisation T',
    rulerKind: 'ruler',
    rulerLabel: { fr: 'Règle graduée', ar: 'مسطرة مدرجة' },
    rulerSpec: 'Mesure de λ',
  }),

  'sound-vibrations': makeWaveBench({
    labId: 'sound-vibrations',
    title: { fr: 'Montage : Production du son et vibrations', ar: 'التركيب: حدوث الصوت والاهتزازات' },
    instruction: {
      fr: 'Reliez le GBF au haut-parleur/caisse de résonance, puis captez la vibration avec l’oscilloscope et le chronomètre.',
      ar: 'اربط المولد بالمنبع الصوتي، ثم التقط الاهتزازات براسم التذبذب والميقات.',
    },
    safetyTip: {
      fr: 'Maintenez un volume sonore modéré pour protéger votre audition.',
      ar: 'حافظ على مستوى صوت معتدل لحماية السمع.',
    },
    successMessage: {
      fr: 'Banc acoustique prêt ! Observez le lien entre fréquence de vibration et hauteur du son.',
      ar: 'منصة الصوت جاهزة! لاحظ العلاقة بين تردد الاهتزاز وحدة الصوت.',
    },
    sourceKind: 'gbf',
    sourceLabel: { fr: 'GBF audio', ar: 'مولد GBF صوتي' },
    sourceSpec: '20 Hz – 20 kHz',
    mediumKind: 'wave-tank',
    mediumLabel: { fr: 'Membrane vibrante / Diapason', ar: 'غشاء مهتز / رنانة' },
    mediumSpec: 'Vibration sonore',
    sensorKind: 'oscilloscope',
    sensorLabel: { fr: 'Microphone + Oscilloscope', ar: 'ميكروفون + راسم التذبذب' },
    sensorSpec: 'Visualisation T',
    rulerKind: 'chrono',
    rulerLabel: { fr: 'Fréquencemètre / Chrono', ar: 'مقياس التردد / ميقات' },
    rulerSpec: 'f = 1 / T',
  }),

  'sound-propagation-media': makeWaveBench({
    labId: 'sound-propagation-media',
    title: { fr: 'Montage : Propagation du son dans différents milieux', ar: 'التركيب: انتشار الصوت عبر أوساط مادية مختلفة' },
    instruction: {
      fr: 'Installez l’émetteur sonore, le tube/milieu de propagation, le récepteur sur oscilloscope et la règle.',
      ar: 'ركّب الباعث الصوتي، وسط الانتشار، المستقبل المرتبط براسم التذبذب والمسطرة.',
    },
    safetyTip: {
      fr: 'Alignez l’émetteur et le récepteur sur le même axe pour maximiser le signal reçu.',
      ar: 'حاذِ الباعث والمستقبل على نفس المحور للحصول على إشارة واضحة.',
    },
    successMessage: {
      fr: 'Banc de célérité du son prêt ! Comparez v_air, v_eau et v_solide.',
      ar: 'منصة سرعة انتشار الصوت جاهزة! قارن بين سرعة الصوت في الهواء والماء والصلب.',
    },
    sourceKind: 'gbf',
    sourceLabel: { fr: 'Émetteur ultrasonore / GBF', ar: 'باعث صوتي / GBF' },
    sourceSpec: '40 kHz / salves',
    mediumKind: 'wave-tank',
    mediumLabel: { fr: 'Milieu (Air / Eau / Métal)', ar: 'وسط الانتشار (هواء / ماء / فلز)' },
    mediumSpec: 'L = 1 m',
    sensorKind: 'oscilloscope',
    sensorLabel: { fr: 'Récepteur + Oscilloscope', ar: 'مستقبل + راسم التذبذب' },
    sensorSpec: 'Mesure de Δt',
    rulerKind: 'ruler',
    rulerLabel: { fr: 'Règle graduée', ar: 'مسطرة مدرجة' },
    rulerSpec: 'Distance d',
  }),

  'em-waves-transmission': makeWaveBench({
    labId: 'em-waves-transmission',
    title: { fr: 'Montage : Ondes électromagnétiques et transmission', ar: 'التركيب: الموجات الكهرمغنطيسية ونقل المعلومات' },
    instruction: {
      fr: 'Connectez l’émetteur HF (GBF), l’antenne/canal de propagation, le récepteur sur oscilloscope et la règle.',
      ar: 'اربط الباعث عالي التردد (GBF)، قناة الانتشار، المستقبل المرتبط براسم التذبذب والمسطرة.',
    },
    safetyTip: {
      fr: 'Respectez les masses communes (fil noir) entre l’émetteur et l’oscilloscope.',
      ar: 'احترم ربط الهيكل المشترك (السلك الأسود) بين الباعث وراسم التذبذب.',
    },
    successMessage: {
      fr: 'Chaîne de transmission prête ! Visualisez le signal modulé et démodulé.',
      ar: 'سلسلة الإرسال جاهزة! عاين الإشارة المضمنة والمزالة التضمين.',
    },
    sourceKind: 'gbf',
    sourceLabel: { fr: 'Émetteur HF (GBF)', ar: 'باعث عالي التردد (GBF)' },
    sourceSpec: 'Porteuse HF',
    mediumKind: 'solenoid',
    mediumLabel: { fr: 'Antenne émettrice / Canal EM', ar: 'هوائي الإرسال / قناة كهرمغنطيسية' },
    mediumSpec: 'Onde EM',
    sensorKind: 'oscilloscope',
    sensorLabel: { fr: 'Récepteur + Oscilloscope', ar: 'مستقبل + راسم التذبذب' },
    sensorSpec: 'Double trace',
    rulerKind: 'ruler',
    rulerLabel: { fr: 'Règle de portée', ar: 'مسطرة المسافة' },
    rulerSpec: 'Distance d',
  }),

  'sound-decibel-noise': makeWaveBench({
    labId: 'sound-decibel-noise',
    title: { fr: 'Montage : Intensité sonore, décibels et protection', ar: 'التركيب: شدة الصوت، الديسيبل والوقاية من الضجيج' },
    instruction: {
      fr: 'Placez la source sonore, l’écran acoustique, le sonomètre/oscilloscope et la règle de distance.',
      ar: 'ضع المنبع الصوتي، الحاجز الصوتي، مقياس الشدة/راسم التذبذب ومسطرة المسافة.',
    },
    safetyTip: {
      fr: 'Un niveau sonore supérieur à 85 dB présente un danger pour l’oreille interne.',
      ar: 'مستوى الصوت الذي يفوق 85 dB يشكل خطراً على الأذن الداخلية.',
    },
    successMessage: {
      fr: 'Banc acoustique dB prêt ! Étudiez l’atténuation avec la distance et les matériaux isolants.',
      ar: 'منصة قياس الديسيبل جاهزة! ادرس توهين الصوت مع المسافة والمواد العازلة.',
    },
    sourceKind: 'gbf',
    sourceLabel: { fr: 'Source sonore calibrée', ar: 'منبع صوتي معياري' },
    sourceSpec: '1000 Hz',
    mediumKind: 'screen',
    mediumLabel: { fr: 'Écran isolant acoustique', ar: 'حاجز عازل للصوت' },
    mediumSpec: 'Mousse / Verre',
    sensorKind: 'oscilloscope',
    sensorLabel: { fr: 'Sonomètre / Oscilloscope', ar: 'مقياس الديسيبل / راسم التذبذب' },
    sensorSpec: '30–120 dB',
    rulerKind: 'ruler',
    rulerLabel: { fr: 'Règle graduée', ar: 'مسطرة مدرجة' },
    rulerSpec: '0–200 cm',
  }),

  'progressive-wave-delay': makeWaveBench({
    labId: 'progressive-wave-delay',
    title: { fr: 'Montage : Onde mécanique progressive et retard temporel τ', ar: 'التركيب: الموجة الميكانيكية المتوالية والتأخر الزمني τ' },
    instruction: {
      fr: 'Reliez le vibreur à la corde/cuve, placez les deux capteurs sur l’oscilloscope et la règle pour mesurer τ = d / v.',
      ar: 'اربط الهزاز بالحبل/الحوض، ضع المستقبلين على راسم التذبذب والمسطرة لقياس التأخر الزمني τ = d / v.',
    },
    safetyTip: {
      fr: 'Réglez la base de temps de l’oscilloscope pour lire précisément le décalage τ entre M₁ et M₂.',
      ar: 'اضبط قاعدة الزمن لراسم التذبذب لقراءة التأخر الزمني τ بين M₁ و M₂ بدقة.',
    },
    successMessage: {
      fr: 'Banc de retard temporel prêt ! Vérifiez y_M₂(t) = y_M₁(t − τ).',
      ar: 'منصة التأخر الزمني جاهزة! تحقق من y_M₂(t) = y_M₁(t − τ).',
    },
    sourceKind: 'gbf',
    sourceLabel: { fr: 'Vibreur / Émetteur', ar: 'هزاز / باعث' },
    sourceSpec: 'Impulsion / Périodique',
    mediumKind: 'wave-tank',
    mediumLabel: { fr: 'Corde vibrante / Cuve', ar: 'حبل مهتز / حوض موجات' },
    mediumSpec: 'Milieu 1D / 2D',
    sensorKind: 'oscilloscope',
    sensorLabel: { fr: 'Oscilloscope bicourbe', ar: 'راسم التذبذب ثنائي المدخل' },
    sensorSpec: 'Mesure de τ',
    rulerKind: 'ruler',
    rulerLabel: { fr: 'Règle graduée', ar: 'مسطرة مدرجة' },
    rulerSpec: 'Distance M₁M₂',
  }),

  // =========================================================================
  // NUCLÉAIRE (3 labs)
  // =========================================================================

  'radioactive-decay': buildBlueprint({
    labId: 'radioactive-decay',
    domain: 'Nucléaire',
    title: { fr: 'Montage : Décroissance radioactive et demi-vie t₁/₂', ar: 'التركيب: التناقص الإشعاعي وعمر النصف t₁/₂' },
    instruction: {
      fr: 'Disposez la source radioactive blindée, l’écran de protection en plomb, le compteur Geiger-Müller et le chronomètre.',
      ar: 'ضع المنبع الإشعاعي المحمي، حاجز الوقاية من الرصاص، عداد غايغر-مولر والميقات.',
    },
    safetyTip: {
      fr: 'Manipulez toujours les sources scellées à distance avec l’écran en plomb (règle TDS : Temps, Distance, Écran).',
      ar: 'تعامل دائماً مع المنابع المختومة عن بُعد مع حاجز الرصاص (قاعدة الزمن، المسافة، الحاجز).',
    },
    successMessage: {
      fr: 'Banc de comptage Geiger prêt ! Mesurez l’activité A(t) et déterminez t₁/₂.',
      ar: 'منصة عداد غايغر جاهزة! قِس النشاط الإشعاعي A(t) وحدد عمر النصف t₁/₂.',
    },
    items: [
      {
        id: 'slot-source',
        partId: 'part-source',
        kind: 'mass',
        label: { fr: 'Source radioactive scellée', ar: 'منبع إشعاعي مختوم' },
        symbol: '☢',
        spec: 'Faible activité',
        slotLabel: { fr: 'Échantillon radioactif', ar: 'العينة الإشعاعية' },
        role: { fr: 'Émet des rayonnements α, β ou γ selon N(t) = N₀·e^(−λt)', ar: 'تبعث إشعاعات α أو β أو γ وفق قانون التناقص' },
        x: 18,
        y: 50,
        position3D: [-2.6, 0, 0],
      },
      {
        id: 'slot-shield',
        partId: 'part-shield',
        kind: 'screen',
        label: { fr: 'Écran de protection (plomb)', ar: 'حاجز وقاية من الرصاص' },
        symbol: 'Pb',
        spec: 'Blindage radioprotection',
        slotLabel: { fr: 'Blindage Pb', ar: 'درع الرصاص' },
        role: { fr: 'Protège l’opérateur et teste l’absorption des rayonnements', ar: 'يحمي المجرب ويختبر امتصاص الإشعاعات' },
        x: 46,
        y: 50,
        position3D: [-0.4, 0, 0],
      },
      {
        id: 'slot-geiger',
        partId: 'part-geiger',
        kind: 'geiger',
        label: { fr: 'Compteur Geiger-Müller', ar: 'عداد غايغر-مولر' },
        symbol: 'GM',
        spec: 'cps / Bq',
        slotLabel: { fr: 'Détecteur GM', ar: 'كاشف غايغر' },
        role: { fr: 'Compte les désintégrations par seconde', ar: 'يعدّ التفتتات في الثانية' },
        x: 74,
        y: 42,
        position3D: [2.0, 0, -0.3],
      },
      {
        id: 'slot-chrono',
        partId: 'part-chrono',
        kind: 'chrono',
        label: { fr: 'Chronomètre', ar: 'ميقات رقمي' },
        symbol: 't₁/₂',
        spec: 'Base de temps',
        slotLabel: { fr: 'Chronomètre', ar: 'الميقات' },
        role: { fr: 'Suit l’évolution temporelle de l’activité A(t)', ar: 'يتتبع تطور النشاط الإشعاعي A(t) بدلالة الزمن' },
        x: 74,
        y: 74,
        position3D: [2.0, 0, 1.0],
      },
    ],
    distractors: [
      {
        id: 'dist-burette',
        kind: 'burette',
        label: { fr: 'Burette graduée', ar: 'سحاحة مدرجة' },
        spec: 'Chimie',
        hint: {
          fr: 'Une burette sert en titrage chimique, pas pour détecter la radioactivité.',
          ar: 'السحاحة تُستعمل في المعايرة الكيميائية وليس لقياس النشاط الإشعاعي.',
        },
      },
    ],
    connections: [
      { from: 'slot-source', to: 'slot-shield', kind: 'optical-ray', label: { fr: 'Rayonnement', ar: 'إشعاع' } },
      { from: 'slot-shield', to: 'slot-geiger', kind: 'optical-ray', label: { fr: 'Comptage', ar: 'عدّ' } },
      { from: 'slot-geiger', to: 'slot-chrono', kind: 'wire-blue', label: { fr: 'A(t)', ar: 'A(t)' } },
    ],
  }),

  'nuclear-mass-energy': buildBlueprint({
    labId: 'nuclear-mass-energy',
    domain: 'Nucléaire',
    title: { fr: 'Montage : Défaut de masse et relation d’Einstein ΔE = Δm·c²', ar: 'التركيب: النقص الكتلي وعلاقة أينشتاين ΔE = Δm·c²' },
    instruction: {
      fr: 'Assemblez l’échantillon nucléaire, le spectromètre/balance de masse, l’écran blindé et le compteur Geiger.',
      ar: 'ركّب العينة النووية، ميزان/مطياف الكتلة، الحاجز الواقي وعداد غايغر.',
    },
    safetyTip: {
      fr: 'Convertissez soigneusement les unités atomiques (u) en MeV/c² (1 u = 931,5 MeV/c²).',
      ar: 'حوّل بدقة وحدة الكتلة الذرية (u) إلى MeV/c² (1 u = 931,5 MeV/c²).',
    },
    successMessage: {
      fr: 'Banc masse-énergie prêt ! Calculez l’énergie de liaison E_l et le bilan de fission/fusion.',
      ar: 'منصة الكتلة-الطاقة جاهزة! احسب طاقة الربط E_l وحصيلة الانشطار والاندماج.',
    },
    items: [
      {
        id: 'slot-sample',
        partId: 'part-sample',
        kind: 'mass',
        label: { fr: 'Noyaux / Échantillon', ar: 'نوى / عينة نووية' },
        symbol: 'A/Z',
        spec: 'Isotopes',
        slotLabel: { fr: 'Échantillon', ar: 'العينة' },
        role: { fr: 'Noyaux dont on compare la masse à celle des nucléons', ar: 'نوى نقارن كتلتها بكتلة النويات المكونة لها' },
        x: 20,
        y: 48,
        position3D: [-2.4, 0, 0],
      },
      {
        id: 'slot-balance',
        partId: 'part-balance',
        kind: 'balance',
        label: { fr: 'Spectromètre / Balance de masse', ar: 'مطياف / ميزان الكتلة' },
        symbol: 'Δm',
        spec: 'Précision 10⁻⁴ u',
        slotLabel: { fr: 'Mesure de Δm', ar: 'قياس Δm' },
        role: { fr: 'Détermine le défaut de masse Δm', ar: 'يحدد النقص الكتلي Δm' },
        x: 50,
        y: 34,
        position3D: [0, 0, -0.6],
      },
      {
        id: 'slot-shield',
        partId: 'part-shield',
        kind: 'screen',
        label: { fr: 'Écran de radioprotection', ar: 'حاجز الوقاية الإشعاعية' },
        symbol: 'Pb',
        spec: 'Blindage',
        slotLabel: { fr: 'Blindage', ar: 'الحاجز الواقي' },
        role: { fr: 'Absorbe les photons γ émis lors de la réaction', ar: 'يمتص فوتونات γ المنبعثة خلال التفاعل' },
        x: 50,
        y: 72,
        position3D: [0, 0, 1.0],
      },
      {
        id: 'slot-geiger',
        partId: 'part-geiger',
        kind: 'geiger',
        label: { fr: 'Détecteur Geiger / Énergie', ar: 'كاشف غايغر / الطاقة' },
        symbol: 'ΔE',
        spec: 'MeV',
        slotLabel: { fr: 'Détecteur', ar: 'الكاشف' },
        role: { fr: 'Détecte l’énergie libérée ΔE = |Δm|·c²', ar: 'يكشف الطاقة المحررة ΔE = |Δm|·c²' },
        x: 80,
        y: 48,
        position3D: [2.4, 0, 0],
      },
    ],
    distractors: [
      {
        id: 'dist-spring',
        kind: 'spring',
        label: { fr: 'Ressort mécanique', ar: 'نابض ميكانيكي' },
        spec: 'Mécanique',
        hint: {
          fr: 'Un ressort ne mesure pas un défaut de masse nucléaire.',
          ar: 'النابض الميكانيكي لا يقيس النقص الكتلي النووي.',
        },
      },
    ],
    connections: [
      { from: 'slot-sample', to: 'slot-balance', kind: 'mechanical-link', label: { fr: 'Masse m', ar: 'الكتلة m' } },
      { from: 'slot-sample', to: 'slot-shield', kind: 'optical-ray', label: { fr: 'Photons γ', ar: 'فوتونات γ' } },
      { from: 'slot-balance', to: 'slot-geiger', kind: 'wire-red', label: { fr: 'Bilan ΔE', ar: 'الحصيلة ΔE' } },
    ],
  }),

  'bohr-atom-levels': buildBlueprint({
    labId: 'bohr-atom-levels',
    domain: 'Nucléaire',
    title: { fr: 'Montage : Niveaux d’énergie de Bohr et spectres de raies', ar: 'التركيب: مستويات الطاقة لذرة بور وأطياف الحزات' },
    instruction: {
      fr: 'Placez la lampe spectrale (hydrogène), le prisme disperseur, l’écran de spectre et le détecteur.',
      ar: 'ضع المصباح الطيفي (الهيدروجين)، الموشور المبدد، شاشة الطيف والكاشف.',
    },
    safetyTip: {
      fr: 'Ne regardez jamais directement une lampe spectrale à haute tension sans protection.',
      ar: 'لا تنظر مباشرة إلى المصباح الطيفي عالي التوتر دون وقاية.',
    },
    successMessage: {
      fr: 'Spectroscope atomique prêt ! Reliez chaque raie à une transition ΔE = h·ν = h·c/λ.',
      ar: 'المطياف الذري جاهز! اربط كل حزة بانتقال طاقي ΔE = h·ν = h·c/λ.',
    },
    items: [
      {
        id: 'slot-lamp',
        partId: 'part-lamp',
        kind: 'lamp-source',
        label: { fr: 'Lampe spectrale (H / Hg)', ar: 'مصباح طيفي (هيدروجين / زئبق)' },
        symbol: 'hν',
        spec: 'Émission atomique',
        slotLabel: { fr: 'Source atomique', ar: 'المنبع الذري' },
        role: { fr: 'Excite les atomes pour émettre des photons discrets', ar: 'يثير الذرات لبعث فوتونات مكمّاة' },
        x: 18,
        y: 50,
        position3D: [-2.6, 0, 0],
      },
      {
        id: 'slot-prism',
        partId: 'part-prism',
        kind: 'prism',
        label: { fr: 'Prisme / Réseau disperseur', ar: 'موشور / شبكة تبديد' },
        symbol: 'λ',
        spec: 'Dispersion',
        slotLabel: { fr: 'Disperseur', ar: 'المبدد' },
        role: { fr: 'Sépare les différentes longueurs d’onde λ', ar: 'يفصل مختلف أطوال الموجات λ' },
        x: 48,
        y: 44,
        position3D: [-0.2, 0, -0.3],
      },
      {
        id: 'slot-screen',
        partId: 'part-screen',
        kind: 'screen',
        label: { fr: 'Écran de spectre de raies', ar: 'شاشة طيف الحزات' },
        spec: 'Série de Balmer',
        slotLabel: { fr: 'Spectre', ar: 'الطيف' },
        role: { fr: 'Affiche les raies caractéristiques quantifiées', ar: 'تعرض الحزات المميزة المكمّاة' },
        x: 80,
        y: 44,
        position3D: [2.4, 0, -0.3],
      },
      {
        id: 'slot-geiger',
        partId: 'part-geiger',
        kind: 'geiger',
        label: { fr: 'Spectromètre / Photodétecteur', ar: 'مطياف / كاشف فوتونات' },
        symbol: 'ΔE',
        spec: 'eV / nm',
        slotLabel: { fr: 'Mesure de ΔE', ar: 'قياس ΔE' },
        role: { fr: 'Mesure l’énergie des photons émis', ar: 'يقيس طاقة الفوتونات المنبعثة' },
        x: 50,
        y: 76,
        position3D: [0, 0, 1.0],
      },
    ],
    distractors: [
      {
        id: 'dist-pulley',
        kind: 'pulley',
        label: { fr: 'Poulie mécanique', ar: 'بكرة ميكانيكية' },
        spec: 'Mécanique',
        hint: {
          fr: 'Une poulie ne sert pas à analyser un spectre atomique.',
          ar: 'البكرة لا تُستعمل لتحليل الطيف الذري.',
        },
      },
    ],
    connections: [
      { from: 'slot-lamp', to: 'slot-prism', kind: 'optical-ray', label: { fr: 'Lumière émise', ar: 'ضوء منبعث' } },
      { from: 'slot-prism', to: 'slot-screen', kind: 'optical-ray', label: { fr: 'Raies λ', ar: 'حزات λ' } },
      { from: 'slot-screen', to: 'slot-geiger', kind: 'wire-blue', label: { fr: 'Analyse ΔE', ar: 'تحليل ΔE' } },
    ],
  }),
};
