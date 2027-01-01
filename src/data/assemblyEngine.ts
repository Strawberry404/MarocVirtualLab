import { BilingualText } from '../types/lab';

export type SandboxComponentType =
  | 'generator'
  | 'switch'
  | 'resistor'
  | 'capacitor'
  | 'inductor'
  | 'lamp'
  | 'ammeter'
  | 'voltmeter';

export interface SandboxNode {
  id: string;
  type: SandboxComponentType;
  label: string;
  value: number;
  unit: string;
  x: number;
  y: number;
  closed?: boolean;
}

export interface SandboxWire {
  id: string;
  fromId: string;
  toId: string;
  color: 'red' | 'blue' | 'black';
}

export interface SandboxCircuitResult {
  status:
    | 'empty'
    | 'no-generator'
    | 'open-circuit'
    | 'short-circuit'
    | 'closed-dc'
    | 'rc-transient'
    | 'rl-transient'
    | 'rlc-oscillator';
  statusLabel: BilingualText;
  diagnostic: BilingualText;
  voltageV: number;
  equivalentResistanceOhm: number;
  currentA: number;
  powerW: number;
  tauSeconds: number | null;
  f0Hz: number | null;
  lampBrightness: number;
  activeNodeIds: string[];
  warnings: BilingualText[];
}

export interface SandboxCatalogItem {
  type: SandboxComponentType;
  name: BilingualText;
  symbol: string;
  defaultLabel: string;
  defaultValue: number;
  unit: string;
  min: number;
  max: number;
  step: number;
  defaultClosed?: boolean;
  description: BilingualText;
}

export interface SandboxPreset {
  id: string;
  title: BilingualText;
  description: BilingualText;
  nodes: SandboxNode[];
  wires: SandboxWire[];
}

export const SANDBOX_CATALOG: SandboxCatalogItem[] = [
  {
    type: 'generator',
    name: { fr: 'Générateur DC', ar: 'مولد مستمر' },
    symbol: 'G',
    defaultLabel: 'E',
    defaultValue: 12,
    unit: 'V',
    min: 1,
    max: 24,
    step: 1,
    description: {
      fr: 'Source de tension continue réglable (force électromotrice E).',
      ar: 'مصدر توتر مستمر قابل للضبط (القوة الكهرمحركة E).',
    },
  },
  {
    type: 'switch',
    name: { fr: 'Interrupteur', ar: 'قاطع التيار' },
    symbol: 'K',
    defaultLabel: 'K',
    defaultValue: 0,
    unit: '',
    min: 0,
    max: 1,
    step: 1,
    defaultClosed: true,
    description: {
      fr: 'Ouvre ou ferme la maille électrique.',
      ar: 'يفتح أو يغلق الدارة الكهربائية.',
    },
  },
  {
    type: 'resistor',
    name: { fr: 'Conducteur ohmique', ar: 'موصل أومي' },
    symbol: 'R',
    defaultLabel: 'R',
    defaultValue: 100,
    unit: 'Ω',
    min: 1,
    max: 10000,
    step: 10,
    description: {
      fr: 'Résistance électrique limitant l’intensité du courant (U = R·I).',
      ar: 'مقاومة كهربائية تحد من شدة التيار (U = R·I).',
    },
  },
  {
    type: 'capacitor',
    name: { fr: 'Condensateur', ar: 'مكثف' },
    symbol: 'C',
    defaultLabel: 'C',
    defaultValue: 100,
    unit: 'µF',
    min: 1,
    max: 1000,
    step: 10,
    description: {
      fr: 'Dipôle capacitif stockant l’énergie électrostatique (τ = R·C).',
      ar: 'ثنائي قطب سعوي يخزن الطاقة الكهربائية (τ = R·C).',
    },
  },
  {
    type: 'inductor',
    name: { fr: 'Bobine', ar: 'وشيعة' },
    symbol: 'L',
    defaultLabel: 'L',
    defaultValue: 0.2,
    unit: 'H',
    min: 0.01,
    max: 2,
    step: 0.01,
    description: {
      fr: 'Bobine inductive stockant l’énergie magnétique (τ = L/R).',
      ar: 'وشيعة تحريضية تخزن الطاقة المغناطيسية (τ = L/R).',
    },
  },
  {
    type: 'lamp',
    name: { fr: 'Lampe', ar: 'مصباح' },
    symbol: 'Lmp',
    defaultLabel: 'L1',
    defaultValue: 24,
    unit: 'Ω',
    min: 4,
    max: 200,
    step: 2,
    description: {
      fr: 'Lampe à incandescence dont l’éclat dépend de la puissance reçue.',
      ar: 'مصباح متوهج تعتمد إضاءته على القدرة الكهربائية المستقبلة.',
    },
  },
  {
    type: 'ammeter',
    name: { fr: 'Ampèremètre', ar: 'أمبيرمتر' },
    symbol: 'A',
    defaultLabel: 'A',
    defaultValue: 0,
    unit: 'A',
    min: 0,
    max: 0,
    step: 1,
    description: {
      fr: 'Appareil de mesure d’intensité branché en série (R ≈ 0 Ω).',
      ar: 'جهاز قياس شدة التيار يركب على التوالي (R ≈ 0 Ω).',
    },
  },
  {
    type: 'voltmeter',
    name: { fr: 'Voltmètre', ar: 'فولطمتر' },
    symbol: 'V',
    defaultLabel: 'V',
    defaultValue: 0,
    unit: 'V',
    min: 0,
    max: 0,
    step: 1,
    description: {
      fr: 'Appareil de mesure de tension branché en dérivation (R → ∞).',
      ar: 'جهاز قياس التوتر يركب على التوازي (R → ∞).',
    },
  },
];

export const SANDBOX_PRESETS: SandboxPreset[] = [
  {
    id: 'lamp-switch',
    title: {
      fr: 'Circuit Lampe + Interrupteur',
      ar: 'دارة مصباح + قاطع التيار',
    },
    description: {
      fr: 'Montage de base en série : générateur 12 V, interrupteur K et lampe 24 Ω.',
      ar: 'تركيب أساسي على التوالي: مولد 12 V، قاطع التيار K ومصباح 24 Ω.',
    },
    nodes: [
      { id: 'gen-1', type: 'generator', label: 'E', value: 12, unit: 'V', x: 20, y: 50 },
      { id: 'sw-1', type: 'switch', label: 'K', value: 0, unit: '', x: 50, y: 20, closed: true },
      { id: 'lamp-1', type: 'lamp', label: 'L1', value: 24, unit: 'Ω', x: 80, y: 50 },
      { id: 'amp-1', type: 'ammeter', label: 'A', value: 0, unit: 'A', x: 50, y: 80 },
    ],
    wires: [
      { id: 'w-1', fromId: 'gen-1', toId: 'sw-1', color: 'red' },
      { id: 'w-2', fromId: 'sw-1', toId: 'lamp-1', color: 'red' },
      { id: 'w-3', fromId: 'lamp-1', toId: 'amp-1', color: 'blue' },
      { id: 'w-4', fromId: 'amp-1', toId: 'gen-1', color: 'black' },
    ],
  },
  {
    id: 'rc-free',
    title: {
      fr: 'Circuit RC libre',
      ar: 'دارة RC حرة',
    },
    description: {
      fr: 'Étude de la charge d’un condensateur : E = 12 V, R = 1000 Ω, C = 100 µF (τ = 0,1 s).',
      ar: 'دراسة شحن مكثف: E = 12 V، R = 1000 Ω، C = 100 µF (τ = 0.1 s).',
    },
    nodes: [
      { id: 'gen-1', type: 'generator', label: 'E', value: 12, unit: 'V', x: 20, y: 50 },
      { id: 'sw-1', type: 'switch', label: 'K', value: 0, unit: '', x: 40, y: 20, closed: true },
      { id: 'res-1', type: 'resistor', label: 'R', value: 1000, unit: 'Ω', x: 70, y: 20 },
      { id: 'cap-1', type: 'capacitor', label: 'C', value: 100, unit: 'µF', x: 70, y: 80 },
    ],
    wires: [
      { id: 'w-1', fromId: 'gen-1', toId: 'sw-1', color: 'red' },
      { id: 'w-2', fromId: 'sw-1', toId: 'res-1', color: 'red' },
      { id: 'w-3', fromId: 'res-1', toId: 'cap-1', color: 'blue' },
      { id: 'w-4', fromId: 'cap-1', toId: 'gen-1', color: 'black' },
    ],
  },
  {
    id: 'rlc-free',
    title: {
      fr: 'Circuit RLC libre',
      ar: 'دارة RLC حرة',
    },
    description: {
      fr: 'Oscillateur RLC série : R = 50 Ω, L = 0,1 H, C = 10 µF (f₀ ≈ 159,15 Hz).',
      ar: 'متذبذب RLC على التوالي: R = 50 Ω، L = 0.1 H، C = 10 µF (f₀ ≈ 159.15 Hz).',
    },
    nodes: [
      { id: 'gen-1', type: 'generator', label: 'E', value: 12, unit: 'V', x: 18, y: 50 },
      { id: 'res-1', type: 'resistor', label: 'R', value: 50, unit: 'Ω', x: 45, y: 20 },
      { id: 'ind-1', type: 'inductor', label: 'L', value: 0.1, unit: 'H', x: 80, y: 35 },
      { id: 'cap-1', type: 'capacitor', label: 'C', value: 10, unit: 'µF', x: 65, y: 80 },
    ],
    wires: [
      { id: 'w-1', fromId: 'gen-1', toId: 'res-1', color: 'red' },
      { id: 'w-2', fromId: 'res-1', toId: 'ind-1', color: 'red' },
      { id: 'w-3', fromId: 'ind-1', toId: 'cap-1', color: 'blue' },
      { id: 'w-4', fromId: 'cap-1', toId: 'gen-1', color: 'black' },
    ],
  },
];

interface AdjacencyEdge {
  to: string;
  wireId: string;
}

const SHORT_CIRCUIT_THRESHOLD_OHM = 0.5;
const MAX_ENUMERATED_CYCLES = 256;

function toOhms(value: number, unit: string): number {
  const normalized = unit.trim();
  if (normalized === 'kΩ' || normalized === 'kOhm') return value * 1e3;
  if (normalized === 'MΩ' || normalized === 'MOhm') return value * 1e6;
  return value;
}

function toFarads(value: number, unit: string): number {
  const normalized = unit.trim();
  if (normalized === 'F') return value;
  if (normalized === 'mF') return value * 1e-3;
  if (normalized === 'nF') return value * 1e-9;
  if (normalized === 'pF') return value * 1e-12;
  // Default microfarads (µF / uF)
  return value * 1e-6;
}

function toHenries(value: number, unit: string): number {
  const normalized = unit.trim();
  if (normalized === 'mH') return value * 1e-3;
  if (normalized === 'µH' || normalized === 'uH') return value * 1e-6;
  // Default Henries (H)
  return value;
}

function isConductingNode(node: SandboxNode, includeVoltmeter = false): boolean {
  if (node.type === 'switch' && node.closed === false) {
    return false;
  }
  if (node.type === 'voltmeter' && !includeVoltmeter) {
    return false;
  }
  return true;
}

function buildAdjacency(
  nodes: SandboxNode[],
  wires: SandboxWire[],
  includeVoltmeter = false
): Map<string, AdjacencyEdge[]> {
  const allowedIds = new Set(
    nodes.filter((n) => isConductingNode(n, includeVoltmeter)).map((n) => n.id)
  );
  const adj = new Map<string, AdjacencyEdge[]>();
  for (const id of allowedIds) {
    adj.set(id, []);
  }

  for (const wire of wires) {
    if (wire.fromId === wire.toId) continue;
    if (!allowedIds.has(wire.fromId) || !allowedIds.has(wire.toId)) continue;
    adj.get(wire.fromId)!.push({ to: wire.toId, wireId: wire.id });
    adj.get(wire.toId)!.push({ to: wire.fromId, wireId: wire.id });
  }

  return adj;
}

/**
 * Finds simple cycles starting and ending at `startId` using distinct wires.
 * Supports both 2-node loops (2 distinct wires) and general N-node loops.
 */
function findSimpleCyclesFrom(
  startId: string,
  adj: Map<string, AdjacencyEdge[]>
): string[][] {
  const cycles: string[][] = [];
  const startEdges = adj.get(startId) ?? [];
  if (startEdges.length < 2) {
    return cycles;
  }

  const visited = new Set<string>([startId]);
  const path: string[] = [startId];

  const dfs = (current: string, firstWireId: string, usedWireIds: Set<string>) => {
    if (cycles.length >= MAX_ENUMERATED_CYCLES) return;
    const neighbors = adj.get(current) ?? [];

    for (const edge of neighbors) {
      if (usedWireIds.has(edge.wireId)) continue;

      if (edge.to === startId) {
        if (edge.wireId !== firstWireId) {
          cycles.push([...path]);
          if (cycles.length >= MAX_ENUMERATED_CYCLES) return;
        }
        continue;
      }

      if (visited.has(edge.to)) continue;

      visited.add(edge.to);
      path.push(edge.to);
      usedWireIds.add(edge.wireId);

      dfs(edge.to, firstWireId, usedWireIds);

      usedWireIds.delete(edge.wireId);
      path.pop();
      visited.delete(edge.to);
    }
  };

  for (const firstEdge of startEdges) {
    if (cycles.length >= MAX_ENUMERATED_CYCLES) break;
    visited.add(firstEdge.to);
    path.push(firstEdge.to);
    const usedWireIds = new Set<string>([firstEdge.wireId]);

    dfs(firstEdge.to, firstEdge.wireId, usedWireIds);

    path.pop();
    visited.delete(firstEdge.to);
  }

  return cycles;
}

function getCycleResistance(cycleNodeIds: string[], nodeMap: Map<string, SandboxNode>): number {
  let rTotal = 0;
  for (const id of cycleNodeIds) {
    const node = nodeMap.get(id);
    if (!node) continue;
    if (node.type === 'resistor' || node.type === 'lamp') {
      rTotal += Math.max(0, toOhms(node.value, node.unit));
    }
  }
  return rTotal;
}

export function solveSandboxCircuit(
  nodes: SandboxNode[],
  wires: SandboxWire[]
): SandboxCircuitResult {
  if (nodes.length === 0) {
    return {
      status: 'empty',
      statusLabel: { fr: 'Paillasse vide', ar: 'طاولة فارغة' },
      diagnostic: {
        fr: 'Ajoutez un générateur et des dipôles depuis la boîte à outils pour construire votre circuit.',
        ar: 'أضف مولداً وثنائيات قطب من صندوق الأدوات لبناء دارتك الكهربائية.',
      },
      voltageV: 0,
      equivalentResistanceOhm: 0,
      currentA: 0,
      powerW: 0,
      tauSeconds: null,
      f0Hz: null,
      lampBrightness: 0,
      activeNodeIds: [],
      warnings: [],
    };
  }

  const generators = nodes.filter((n) => n.type === 'generator');
  if (generators.length === 0) {
    return {
      status: 'no-generator',
      statusLabel: { fr: 'Sans générateur', ar: 'بدون مولد' },
      diagnostic: {
        fr: 'Aucun générateur n’est présent sur la paillasse. Ajoutez une source de tension E.',
        ar: 'لا يوجد أي مولد على الطاولة. أضف مصدراً للتوتر الكهربائي E.',
      },
      voltageV: 0,
      equivalentResistanceOhm: 0,
      currentA: 0,
      powerW: 0,
      tauSeconds: null,
      f0Hz: null,
      lampBrightness: 0,
      activeNodeIds: [],
      warnings: [
        {
          fr: 'Un circuit électrique actif nécessite au moins un générateur.',
          ar: 'تتطلب الدارة الكهربائية النشيطة وجود مولد واحد على الأقل.',
        },
      ],
    };
  }

  const primaryGen = generators[0];
  const nodeMap = new Map<string, SandboxNode>(nodes.map((n) => [n.id, n]));
  const adj = buildAdjacency(nodes, wires, false);
  const cycles = findSimpleCyclesFrom(primaryGen.id, adj);

  const warnings: BilingualText[] = [];
  const hasOpenSwitch = nodes.some((n) => n.type === 'switch' && n.closed === false);

  if (cycles.length === 0) {
    if (hasOpenSwitch) {
      warnings.push({
        fr: 'Interrupteur ouvert : fermez l’interrupteur K pour fermer la maille.',
        ar: 'قاطع التيار مفتوح: أغلق القاطع K لإغلاق الدارة.',
      });
    }

    // Detect if a voltmeter was mistakenly wired in series blocking the loop
    const hasVoltmeter = nodes.some((n) => n.type === 'voltmeter');
    if (hasVoltmeter) {
      const adjWithVoltmeter = buildAdjacency(nodes, wires, true);
      const cyclesWithVoltmeter = findSimpleCyclesFrom(primaryGen.id, adjWithVoltmeter);
      if (cyclesWithVoltmeter.length > 0) {
        warnings.push({
          fr: 'Voltmètre en série détecté : sa résistance interne infinie (R → ∞) bloque le courant. Branchez-le en dérivation.',
          ar: 'تم رصد فولطمتر على التوالي: مقاومته الداخلية اللانهائية (R → ∞) تمنع مرور التيار. ركّبه على التوازي.',
        });
      }
    }

    return {
      status: 'open-circuit',
      statusLabel: { fr: 'Circuit ouvert', ar: 'دارة مفتوحة' },
      diagnostic: hasOpenSwitch
        ? {
            fr: 'Le circuit est ouvert à cause d’un interrupteur ouvert : I = 0 A.',
            ar: 'الدارة مفتوحة بسبب قاطع تيار مفتوح: I = 0 A.',
          }
        : {
            fr: 'Aucune maille fermée conductrice n’est reliée au générateur : I = 0 A.',
            ar: 'لا توجد حلقة موصلة مغلقة مرتبطة بالمولد: I = 0 A.',
          },
      voltageV: Math.max(0, primaryGen.value),
      equivalentResistanceOhm: 0,
      currentA: 0,
      powerW: 0,
      tauSeconds: null,
      f0Hz: null,
      lampBrightness: 0,
      activeNodeIds: [],
      warnings,
    };
  }

  // Collect all active nodes belonging to any closed conducting loop through the generator
  const activeNodeSet = new Set<string>();
  let minCycleResistance = Number.POSITIVE_INFINITY;
  let hasPureShortCycle = false;

  for (const cycle of cycles) {
    for (const id of cycle) {
      activeNodeSet.add(id);
    }
    const rCycle = getCycleResistance(cycle, nodeMap);
    const cycleHasCapacitor = cycle.some((id) => nodeMap.get(id)?.type === 'capacitor');
    if (rCycle < minCycleResistance) {
      minCycleResistance = rCycle;
    }
    if (rCycle < SHORT_CIRCUIT_THRESHOLD_OHM && !cycleHasCapacitor) {
      hasPureShortCycle = true;
    }
  }

  const activeNodeIds = Array.from(activeNodeSet);
  const activeNodes = activeNodeIds
    .map((id) => nodeMap.get(id))
    .filter((n): n is SandboxNode => Boolean(n));

  const voltageV = activeNodes
    .filter((n) => n.type === 'generator')
    .reduce((sum, n) => sum + Math.max(0, n.value), 0);

  const resistorsAndLamps = activeNodes.filter(
    (n) => n.type === 'resistor' || n.type === 'lamp'
  );
  const equivalentResistanceOhm = resistorsAndLamps.reduce(
    (sum, n) => sum + Math.max(0, toOhms(n.value, n.unit)),
    0
  );

  const capacitors = activeNodes.filter((n) => n.type === 'capacitor');
  const inductors = activeNodes.filter((n) => n.type === 'inductor');
  const lamps = activeNodes.filter((n) => n.type === 'lamp');
  const hasAmmeter = activeNodes.some((n) => n.type === 'ammeter');

  const hasCapacitor = capacitors.length > 0;
  const hasInductor = inductors.length > 0;

  if (hasPureShortCycle || (equivalentResistanceOhm < SHORT_CIRCUIT_THRESHOLD_OHM && !hasCapacitor)) {
    warnings.push({
      fr: 'DANGER COURT-CIRCUIT : résistance quasi nulle (R < 0,5 Ω) dans la maille ! Ajoutez un conducteur ohmique ou une lampe.',
      ar: 'خطر دارة قصيرة: مقاومة شبه منعدمة (R < 0.5 Ω) في الحلقة! أضف موصلاً أومياً أو مصباحاً.',
    });
    if (hasAmmeter) {
      warnings.push({
        fr: 'Sécurité ampèremètre : un ampèremètre en court-circuit risque de détruire son fusible.',
        ar: 'سلامة الأمبيرمتر: وجود الأمبيرمتر في دارة قصيرة يؤدي إلى إتلاف صهيرته.',
      });
    }

    const safeShortResistance = Math.max(0.05, minCycleResistance);
    const shortCurrentA = voltageV / safeShortResistance;

    return {
      status: 'short-circuit',
      statusLabel: { fr: 'Court-circuit !', ar: 'دارة قصيرة!' },
      diagnostic: {
        fr: 'Boucle fermée sans dipôle résistif : courant excessif dangereux pour le générateur.',
        ar: 'حلقة مغلقة بدون ثنائي قطب مقاوم: تيار مفرط يشكل خطراً على المولد.',
      },
      voltageV,
      equivalentResistanceOhm,
      currentA: shortCurrentA,
      powerW: voltageV * shortCurrentA,
      tauSeconds: null,
      f0Hz: null,
      lampBrightness: 0,
      activeNodeIds,
      warnings,
    };
  }

  // Series equivalent capacitance (1/Ceq = sum 1/Ci) and inductance (Leq = sum Li)
  let cEqFarads = 0;
  if (hasCapacitor) {
    const invSum = capacitors.reduce((sum, c) => {
      const f = toFarads(c.value, c.unit);
      return f > 0 ? sum + 1 / f : sum;
    }, 0);
    cEqFarads = invSum > 0 ? 1 / invSum : 0;
  }

  let lEqHenries = 0;
  if (hasInductor) {
    lEqHenries = inductors.reduce((sum, l) => sum + Math.max(0, toHenries(l.value, l.unit)), 0);
  }

  const currentA = equivalentResistanceOhm > 0 ? voltageV / equivalentResistanceOhm : 0;
  const powerW = voltageV * currentA;

  // Lamp brightness normalized to [0..1] based on lamp dissipated power (nominal 6 W)
  let lampBrightness = 0;
  if (lamps.length > 0 && currentA > 0) {
    const lampResistance = lamps.reduce(
      (sum, l) => sum + Math.max(0, toOhms(l.value, l.unit)),
      0
    );
    const lampPowerW = lampResistance * currentA * currentA;
    lampBrightness = Math.min(1, Math.max(0, Math.sqrt(lampPowerW / 6)));
  }

  if (hasInductor && hasCapacitor && lEqHenries > 0 && cEqFarads > 0) {
    const f0Hz = 1 / (2 * Math.PI * Math.sqrt(lEqHenries * cEqFarads));
    const tauSeconds =
      equivalentResistanceOhm >= SHORT_CIRCUIT_THRESHOLD_OHM
        ? (2 * lEqHenries) / equivalentResistanceOhm
        : null;

    if (equivalentResistanceOhm < SHORT_CIRCUIT_THRESHOLD_OHM) {
      warnings.push({
        fr: 'Circuit LC idéal sans résistance d’amortissement (R ≈ 0 Ω) : oscillations non amorties.',
        ar: 'دارة LC مثالية بدون مقاومة خمود (R ≈ 0 Ω): تذبذبات غير مخمدة.',
      });
    }

    return {
      status: 'rlc-oscillator',
      statusLabel: { fr: 'Oscillateur RLC', ar: 'متذبذب RLC' },
      diagnostic: {
        fr: `Circuit RLC fermé : fréquence propre f₀ = ${f0Hz.toFixed(2)} Hz.`,
        ar: `دارة RLC مغلقة: التردد الخاص f₀ = ${f0Hz.toFixed(2)} Hz.`,
      },
      voltageV,
      equivalentResistanceOhm,
      currentA,
      powerW,
      tauSeconds,
      f0Hz,
      lampBrightness,
      activeNodeIds,
      warnings,
    };
  }

  if (hasCapacitor && cEqFarads > 0) {
    const tauSeconds = equivalentResistanceOhm * cEqFarads;
    if (equivalentResistanceOhm < SHORT_CIRCUIT_THRESHOLD_OHM) {
      warnings.push({
        fr: 'Condensateur branché sans résistance de limitation : pic de courant élevé à la fermeture.',
        ar: 'مكثف مركب بدون مقاومة للحد من التيار: ذروة تيار مرتفعة عند الإغلاق.',
      });
    }
    return {
      status: 'rc-transient',
      statusLabel: { fr: 'Régime transitoire RC', ar: 'نظام انتقالي RC' },
      diagnostic: {
        fr: `Charge/décharge RC : constante de temps τ = R·C = ${tauSeconds.toFixed(4)} s.`,
        ar: `شحن/تفريغ RC: ثابتة الزمن τ = R·C = ${tauSeconds.toFixed(4)} s.`,
      },
      voltageV,
      equivalentResistanceOhm,
      currentA,
      powerW,
      tauSeconds,
      f0Hz: null,
      lampBrightness,
      activeNodeIds,
      warnings,
    };
  }

  if (hasInductor && lEqHenries > 0) {
    const tauSeconds = equivalentResistanceOhm > 0 ? lEqHenries / equivalentResistanceOhm : null;
    return {
      status: 'rl-transient',
      statusLabel: { fr: 'Régime transitoire RL', ar: 'نظام انتقالي RL' },
      diagnostic: {
        fr: `Établissement du courant RL : constante de temps τ = L/R = ${(tauSeconds ?? 0).toFixed(4)} s.`,
        ar: `إقامة التيار RL: ثابتة الزمن τ = L/R = ${(tauSeconds ?? 0).toFixed(4)} s.`,
      },
      voltageV,
      equivalentResistanceOhm,
      currentA,
      powerW,
      tauSeconds,
      f0Hz: null,
      lampBrightness,
      activeNodeIds,
      warnings,
    };
  }

  return {
    status: 'closed-dc',
    statusLabel: { fr: 'Circuit DC fermé', ar: 'دارة مستمرة مغلقة' },
    diagnostic: {
      fr: `Loi d’Ohm vérifiée : I = E / R = ${currentA.toFixed(3)} A, P = ${powerW.toFixed(2)} W.`,
      ar: `تحقق قانون أوم: I = E / R = ${currentA.toFixed(3)} A، P = ${powerW.toFixed(2)} W.`,
    },
    voltageV,
    equivalentResistanceOhm,
    currentA,
    powerW,
    tauSeconds: null,
    f0Hz: null,
    lampBrightness,
    activeNodeIds,
    warnings,
  };
}
