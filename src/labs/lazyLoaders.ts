import type { CourseSheet, LabDefinition, LabMode, RealWorldApp } from '../types/lab';
import type { CreatedScene } from '../components/LabViewport';
import type { LabPedagogy } from './pedagogyData';

export type { LabPedagogy };

export const LAB_MODULE_KEYS = [
  'electric',
  'optics',
  'mechanics',
  'chemistry',
  'wavesNuclear',
  'extra',
  'extended',
  'wave2',
  'completeA',
  'completeB',
  'completeC',
  'completeD',
  'wave3Primaire',
  'wave3Lycee',
  'wave4Primaire',
  'wave4College',
  'wave5LyceeA',
  'wave5LyceeB',
  'wave6Primaire',
  'wave6College',
  'wave6TC',
  'wave6Bac',
  'wave7A',
  'wave7B',
  'wave7C',
  'wave8A',
  'wave8B',
  'wave8C',
  'wave9A',
  'wave9B',
  'wave9C',
  'wave9D',
] as const;

export type LabModuleKey = (typeof LAB_MODULE_KEYS)[number];

type CoreLabModuleKey = 'electric' | 'optics' | 'mechanics' | 'chemistry' | 'wavesNuclear' | 'extra';
type PedagogyChunkKey = 'core' | Exclude<LabModuleKey, CoreLabModuleKey>;

const CORE_MODULE_KEY_SET: ReadonlySet<LabModuleKey> = new Set<CoreLabModuleKey>([
  'electric',
  'optics',
  'mechanics',
  'chemistry',
  'wavesNuclear',
  'extra',
]);

const MODULE_LAB_IDS: Record<LabModuleKey, readonly string[]> = {
  electric: ['ohm-law', 'dipole-rc', 'dipole-rl', 'circuit-rlc'],
  optics: ['thin-lens', 'diffraction'],
  mechanics: ['projectile', 'elastic-pendulum', 'simple-pendulum'],
  chemistry: ['acid-base-titration', 'daniell-cell'],
  wavesNuclear: ['mechanical-wave', 'radioactive-decay', 'primary-circuit', 'states-of-matter'],
  extra: [
    'resistor-association',
    'amplitude-modulation',
    'prism-dispersion',
    'vertical-fall',
    'weight-mass',
    'chemical-kinetics',
    'laplace-force',
  ],
  extended: [
    'levers-balance',
    'combustion-reaction',
    'work-kinetic-energy',
    'magnetic-field-solenoid',
    'kepler-satellites',
    'electrolysis',
  ],
  wave2: [
    'light-shadows',
    'density-buoyancy',
    'solutions-ph-scale',
    'hooke-equilibrium',
    'molar-concentration',
    'esterification-hydrolysis',
  ],
  completeA: [
    'magnet-properties',
    'thermometer-heat',
    'matter-mixtures',
    'mixture-separation',
    'air-pressure',
    'atoms-molecules',
    'ion-tests',
  ],
  completeB: [
    'chemical-conservation',
    'organic-molecules',
    'chemical-equilibrium',
    'nuclear-mass-energy',
  ],
  completeC: ['kirchhoff-nodes', 'ac-sinusoidal', 'electric-power-energy'],
  completeD: [
    'forces-machines',
    'average-speed',
    'inertia-principle',
    'torque-equilibrium',
    'fixed-axis-rotation',
    'mechanical-energy',
  ],
  wave3Primaire: ['push-pull-gravity', 'hot-cold-states', 'sound-vibrations'],
  wave3Lycee: [
    'universal-gravitation',
    'electrostatic-field',
    'thermal-energy',
    'plane-mirror',
    'lorentz-charged-particle',
  ],
  wave4Primaire: [
    'thermal-conduction',
    'bicycle-dynamo',
    'dissolution-factors',
    'home-electricity-meter',
  ],
  wave4College: [
    'volume-displacement',
    'dc-ammeter-current',
    'eye-optics-loupe',
    'home-electrical-panel',
    'acid-metal-reaction',
  ],
  wave5LyceeA: [
    'three-forces-equilibrium',
    'active-dipole-pouillet',
    'vsepr-molecular-geometry',
    'conductimetry-solution',
    'redox-reactions',
  ],
  wave5LyceeB: [
    'uniform-electric-capacitor',
    'oscillation-energy-diagram',
    'spontaneous-evolution-qr',
    'newton-second-law-cart',
  ],
  wave6Primaire: [
    'water-solid-properties',
    'sound-propagation-media',
    'vertical-up-down-motion',
    'wind-water-turbine',
    'air-matter-properties',
  ],
  wave6College: [
    'balance-mass-measurement',
    'voltage-voltmeter',
    'pinhole-camera-obscura',
    'iron-rust-oxidation',
    'motion-relativity-frame',
  ],
  wave6TC: [
    'transistor-switch-amp',
    'op-amp-amplifier',
    'extraction-hydrodistillation',
    'periodic-table-3d',
    'chemical-stoichiometry-bilan',
  ],
  wave6Bac: [
    'work-power-force',
    'circuit-energy-joule',
    'microscope-optics',
    'bohr-atom-levels',
    'em-waves-transmission',
  ],
  wave7A: [
    'water-cycle-environment',
    'pure-substance-boiling',
    'short-circuit-safety',
    'sound-decibel-noise',
  ],
  wave7B: [
    'atmosphere-layers-3d',
    'materials-identification-lab',
    'mechanical-force-vector',
    'voltage-additivity-series',
  ],
  wave7C: [
    'reflux-synthesis-ester',
    'progressive-wave-delay',
    'fast-slow-kinetics',
    'weak-strong-acid-tau',
  ],
  wave8A: [
    'solid-rotation-dynamics',
    'acid-base-pka-predominance',
    'anhydride-esterification-control',
    'magnetic-field-superposition',
  ],
  wave8B: [
    'mole-avogadro-counter',
    'chemical-species-tests',
    'circuit-global-behavior',
    'chemistry-gas-pressure-measure',
  ],
  wave8C: [
    'object-fall-discovery',
    'particle-model-states',
    'chemical-dangers-recycling',
    'electric-energy-billing',
  ],
  wave9A: [
    'three-physical-states',
    'homogeneous-heterogeneous-mix',
    'aqueous-dissolution-mass',
    'conductors-insulators-bench',
    'two-forces-equilibrium-3ac',
  ],
  wave9B: [
    'air-composition-volume',
    'chemical-reaction-intro',
    'natural-synthetic-materials',
    'light-sources-receptors',
    'converging-lens-image-2ac',
  ],
  wave9C: [
    'mechanical-actions-types',
    'motion-trajectories-tc',
    'dc-current-electrons-tc',
    'voltage-oscilloscope-tc',
    'object-visibility-cones',
  ],
  wave9D: [
    'reaction-advancement-1bac',
    'acid-base-bronsted-1bac',
    'organic-chemistry-expansion',
    'carbon-skeletons-isomers',
    'carbon-skeleton-cracking',
  ],
};

// Exact stream enrichment parity with ALL_LABS in src/labs/index.ts
const LAB_STREAMS: Record<string, string[]> = {
  'ohm-law': ['Commun', 'TCS', 'TCT'],
  'dipole-rc': ['PC', 'SVT', 'SM'],
  'dipole-rl': ['PC', 'SVT', 'SM'],
  'circuit-rlc': ['PC', 'SVT', 'SM'],
  'resistor-association': ['Commun', 'TCS', 'TCT'],
  'amplitude-modulation': ['PC', 'SM'],
  'thin-lens': ['Commun', 'Sc. Ex', 'SM'],
  diffraction: ['PC', 'SVT', 'SM'],
  'prism-dispersion': ['Commun', 'PC', 'SVT', 'SM'],
  'light-shadows': ['Commun'],
  projectile: ['PC', 'SVT', 'SM'],
  'elastic-pendulum': ['PC', 'SVT', 'SM'],
  'simple-pendulum': ['TCS', 'TCT', 'PC', 'SM'],
  'vertical-fall': ['PC', 'SVT', 'SM'],
  'weight-mass': ['Commun', 'TCS', 'TCT'],
  'levers-balance': ['Commun'],
  'work-kinetic-energy': ['Sc. Ex', 'SM'],
  'kepler-satellites': ['PC', 'SM'],
  'hooke-equilibrium': ['TCS', 'TCT'],
  'acid-base-titration': ['Sc. Ex', 'SM', 'PC', 'SVT'],
  'daniell-cell': ['PC', 'SVT', 'SM'],
  'chemical-kinetics': ['PC', 'SVT', 'SM'],
  'combustion-reaction': ['Commun'],
  electrolysis: ['PC', 'SM'],
  'density-buoyancy': ['Commun'],
  'solutions-ph-scale': ['Commun'],
  'molar-concentration': ['TCS', 'TCT', 'Sc. Ex', 'SM'],
  'esterification-hydrolysis': ['PC', 'SVT', 'SM'],
  'mechanical-wave': ['PC', 'SVT', 'SM'],
  'radioactive-decay': ['PC', 'SVT', 'SM'],
  'primary-circuit': ['Commun'],
  'states-of-matter': ['Commun'],
  'laplace-force': ['Sc. Ex', 'SM'],
  'magnetic-field-solenoid': ['Sc. Ex', 'SM'],
};

const LAB_ID_TO_MODULE = new Map<string, LabModuleKey>();
const LAB_ID_LOWER_TO_MODULE = new Map<string, LabModuleKey>();

for (const key of LAB_MODULE_KEYS) {
  for (const id of MODULE_LAB_IDS[key]) {
    LAB_ID_TO_MODULE.set(id, key);
    LAB_ID_LOWER_TO_MODULE.set(id.toLowerCase(), key);
  }
}

export const TOTAL_LABS_COUNT = LAB_ID_TO_MODULE.size;

/**
 * Deterministically maps a labId to the lazy chunk key owning its definition.
 * Returns null if the labId is unknown.
 */
export function getLabChunkKey(labId: string): LabModuleKey | null {
  if (!labId) return null;
  return LAB_ID_TO_MODULE.get(labId) ?? LAB_ID_LOWER_TO_MODULE.get(labId.toLowerCase()) ?? null;
}

const LAB_CHUNK_IMPORTERS: Record<LabModuleKey, () => Promise<LabDefinition[]>> = {
  electric: () => import('./electric/electricLabs').then((m) => m.ELECTRIC_LABS),
  optics: () => import('./optics/opticsLabs').then((m) => m.OPTICS_LABS),
  mechanics: () => import('./mechanics/mechanicsLabs').then((m) => m.MECHANICS_LABS),
  chemistry: () => import('./chemistry/chemistryLabs').then((m) => m.CHEMISTRY_LABS),
  wavesNuclear: () => import('./waves-nuclear/wavesNuclearLabs').then((m) => m.WAVES_NUCLEAR_LABS),
  extra: () => import('./extraLabs').then((m) => m.EXTRA_LABS),
  extended: () => import('./extendedLabs').then((m) => m.EXTENDED_LABS),
  wave2: () => import('./wave2Labs').then((m) => m.WAVE2_LABS),
  completeA: () => import('./completeALabs').then((m) => m.COMPLETE_A_LABS),
  completeB: () => import('./completeBLabs').then((m) => m.COMPLETE_B_LABS),
  completeC: () => import('./completeCLabs').then((m) => m.COMPLETE_C_LABS),
  completeD: () => import('./completeDLabs').then((m) => m.COMPLETE_D_LABS),
  wave3Primaire: () => import('./wave3PrimaireLabs').then((m) => m.WAVE3_PRIMAIRE_LABS),
  wave3Lycee: () => import('./wave3LyceeLabs').then((m) => m.WAVE3_LYCEE_LABS),
  wave4Primaire: () => import('./wave4PrimaireLabs').then((m) => m.WAVE4_PRIMAIRE_LABS),
  wave4College: () => import('./wave4CollegeLabs').then((m) => m.WAVE4_COLLEGE_LABS),
  wave5LyceeA: () => import('./wave5LyceeALabs').then((m) => m.WAVE5_LYCEE_A_LABS),
  wave5LyceeB: () => import('./wave5LyceeBLabs').then((m) => m.WAVE5_LYCEE_B_LABS),
  wave6Primaire: () => import('./wave6PrimaireLabs').then((m) => m.WAVE6_PRIMAIRE_LABS),
  wave6College: () => import('./wave6CollegeLabs').then((m) => m.WAVE6_COLLEGE_LABS),
  wave6TC: () => import('./wave6TCLabs').then((m) => m.WAVE6_TC_LABS),
  wave6Bac: () => import('./wave6BacLabs').then((m) => m.WAVE6_BAC_LABS),
  wave7A: () => import('./wave7A_Labs').then((m) => m.WAVE7_A_LABS),
  wave7B: () => import('./wave7B_Labs').then((m) => m.WAVE7_B_LABS),
  wave7C: () => import('./wave7C_Labs').then((m) => m.WAVE7_C_LABS),
  wave8A: () => import('./wave8A_Labs').then((m) => m.WAVE8_A_LABS),
  wave8B: () => import('./wave8B_Labs').then((m) => m.WAVE8_B_LABS),
  wave8C: () => import('./wave8C_Labs').then((m) => m.WAVE8_C_LABS),
  wave9A: () => import('./wave9A_Labs').then((m) => m.WAVE9_A_LABS),
  wave9B: () => import('./wave9B_Labs').then((m) => m.WAVE9_B_LABS),
  wave9C: () => import('./wave9C_Labs').then((m) => m.WAVE9_C_LABS),
  wave9D: () => import('./wave9D_Labs').then((m) => m.WAVE9_D_LABS),
};

interface PedagogyChunkData {
  courseSheets: Record<string, CourseSheet>;
  realWorld: Record<string, RealWorldApp>;
}

const PEDAGOGY_CHUNK_IMPORTERS: Record<PedagogyChunkKey, () => Promise<PedagogyChunkData>> = {
  core: () =>
    Promise.all([import('./courseSheetsData'), import('./realWorldData')]).then(([cs, rw]) => ({
      courseSheets: cs.COURSE_SHEETS_DATA,
      realWorld: rw.REAL_WORLD_DATA,
    })),
  extended: () =>
    import('./extendedPedagogy').then((m) => ({
      courseSheets: m.EXTENDED_COURSE_SHEETS,
      realWorld: m.EXTENDED_REAL_WORLD,
    })),
  wave2: () =>
    import('./wave2Pedagogy').then((m) => ({
      courseSheets: m.WAVE2_COURSE_SHEETS,
      realWorld: m.WAVE2_REAL_WORLD,
    })),
  completeA: () =>
    import('./completeAPedagogy').then((m) => ({
      courseSheets: m.COMPLETE_A_COURSE_SHEETS,
      realWorld: m.COMPLETE_A_REAL_WORLD,
    })),
  completeB: () =>
    import('./completeBPedagogy').then((m) => ({
      courseSheets: m.COMPLETE_B_COURSE_SHEETS,
      realWorld: m.COMPLETE_B_REAL_WORLD,
    })),
  completeC: () =>
    import('./completeCPedagogy').then((m) => ({
      courseSheets: m.COMPLETE_C_COURSE_SHEETS,
      realWorld: m.COMPLETE_C_REAL_WORLD,
    })),
  completeD: () =>
    import('./completeDPedagogy').then((m) => ({
      courseSheets: m.COMPLETE_D_COURSE_SHEETS,
      realWorld: m.COMPLETE_D_REAL_WORLD,
    })),
  wave3Primaire: () =>
    import('./wave3PrimairePedagogy').then((m) => ({
      courseSheets: m.WAVE3_PRIMAIRE_COURSE_SHEETS,
      realWorld: m.WAVE3_PRIMAIRE_REAL_WORLD,
    })),
  wave3Lycee: () =>
    import('./wave3LyceePedagogy').then((m) => ({
      courseSheets: m.WAVE3_LYCEE_COURSE_SHEETS,
      realWorld: m.WAVE3_LYCEE_REAL_WORLD,
    })),
  wave4Primaire: () =>
    import('./wave4PrimairePedagogy').then((m) => ({
      courseSheets: m.WAVE4_PRIMAIRE_COURSE_SHEETS,
      realWorld: m.WAVE4_PRIMAIRE_REAL_WORLD,
    })),
  wave4College: () =>
    import('./wave4CollegePedagogy').then((m) => ({
      courseSheets: m.WAVE4_COLLEGE_COURSE_SHEETS,
      realWorld: m.WAVE4_COLLEGE_REAL_WORLD,
    })),
  wave5LyceeA: () =>
    import('./wave5LyceeAPedagogy').then((m) => ({
      courseSheets: m.WAVE5_LYCEE_A_COURSE_SHEETS,
      realWorld: m.WAVE5_LYCEE_A_REAL_WORLD,
    })),
  wave5LyceeB: () =>
    import('./wave5LyceeBPedagogy').then((m) => ({
      courseSheets: m.WAVE5_LYCEE_B_COURSE_SHEETS,
      realWorld: m.WAVE5_LYCEE_B_REAL_WORLD,
    })),
  wave6Primaire: () =>
    import('./wave6PrimairePedagogy').then((m) => ({
      courseSheets: m.WAVE6_PRIMAIRE_COURSE_SHEETS,
      realWorld: m.WAVE6_PRIMAIRE_REAL_WORLD,
    })),
  wave6College: () =>
    import('./wave6CollegePedagogy').then((m) => ({
      courseSheets: m.WAVE6_COLLEGE_COURSE_SHEETS,
      realWorld: m.WAVE6_COLLEGE_REAL_WORLD,
    })),
  wave6TC: () =>
    import('./wave6TCPedagogy').then((m) => ({
      courseSheets: m.WAVE6_TC_COURSE_SHEETS,
      realWorld: m.WAVE6_TC_REAL_WORLD,
    })),
  wave6Bac: () =>
    import('./wave6BacPedagogy').then((m) => ({
      courseSheets: m.WAVE6_BAC_COURSE_SHEETS,
      realWorld: m.WAVE6_BAC_REAL_WORLD,
    })),
  wave7A: () =>
    import('./wave7A_Pedagogy').then((m) => ({
      courseSheets: m.WAVE7_A_COURSE_SHEETS,
      realWorld: m.WAVE7_A_REAL_WORLD,
    })),
  wave7B: () =>
    import('./wave7B_Pedagogy').then((m) => ({
      courseSheets: m.WAVE7_B_COURSE_SHEETS,
      realWorld: m.WAVE7_B_REAL_WORLD,
    })),
  wave7C: () =>
    import('./wave7C_Pedagogy').then((m) => ({
      courseSheets: m.WAVE7_C_COURSE_SHEETS,
      realWorld: m.WAVE7_C_REAL_WORLD,
    })),
  wave8A: () =>
    import('./wave8A_Pedagogy').then((m) => ({
      courseSheets: m.WAVE8_A_COURSE_SHEETS,
      realWorld: m.WAVE8_A_REAL_WORLD,
    })),
  wave8B: () =>
    import('./wave8B_Pedagogy').then((m) => ({
      courseSheets: m.WAVE8_B_COURSE_SHEETS,
      realWorld: m.WAVE8_B_REAL_WORLD,
    })),
  wave8C: () =>
    import('./wave8C_Pedagogy').then((m) => ({
      courseSheets: m.WAVE8_C_COURSE_SHEETS,
      realWorld: m.WAVE8_C_REAL_WORLD,
    })),
  wave9A: () =>
    import('./wave9A_Pedagogy').then((m) => ({
      courseSheets: m.WAVE9_A_COURSE_SHEETS,
      realWorld: m.WAVE9_A_REAL_WORLD,
    })),
  wave9B: () =>
    import('./wave9B_Pedagogy').then((m) => ({
      courseSheets: m.WAVE9_B_COURSE_SHEETS,
      realWorld: m.WAVE9_B_REAL_WORLD,
    })),
  wave9C: () =>
    import('./wave9C_Pedagogy').then((m) => ({
      courseSheets: m.WAVE9_C_COURSE_SHEETS,
      realWorld: m.WAVE9_C_REAL_WORLD,
    })),
  wave9D: () =>
    import('./wave9D_Pedagogy').then((m) => ({
      courseSheets: m.WAVE9_D_COURSE_SHEETS,
      realWorld: m.WAVE9_D_REAL_WORLD,
    })),
};

const SCENE_CREATORS: Record<LabModuleKey, (labId: string, labMode: LabMode) => Promise<CreatedScene>> = {
  electric: (id, mode) => import('./electric/electricScene').then((m) => m.createElectricScene(id, mode)),
  optics: (id, mode) => import('./optics/opticsScene').then((m) => m.createOpticsScene(id, mode)),
  mechanics: (id, mode) => import('./mechanics/mechanicsScene').then((m) => m.createMechanicsScene(id, mode)),
  chemistry: (id, mode) => import('./chemistry/chemistryScene').then((m) => m.createChemistryScene(id, mode)),
  wavesNuclear: (id, mode) =>
    import('./waves-nuclear/wavesNuclearScene').then((m) => m.createWavesNuclearScene(id, mode)),
  extra: (id, mode) => import('./extraScene').then((m) => m.createExtraScene(id, mode)),
  extended: (id, mode) => import('./extendedScene').then((m) => m.createExtendedScene(id, mode)),
  wave2: (id, mode) => import('./wave2Scene').then((m) => m.createWave2Scene(id, mode)),
  completeA: (id, mode) => import('./completeAScene').then((m) => m.createCompleteAScene(id, mode)),
  completeB: (id, mode) => import('./completeBScene').then((m) => m.createCompleteBScene(id, mode)),
  completeC: (id, mode) => import('./completeCScene').then((m) => m.createCompleteCScene(id, mode)),
  completeD: (id, mode) => import('./completeDScene').then((m) => m.createCompleteDScene(id, mode)),
  wave3Primaire: (id, mode) => import('./wave3PrimaireScene').then((m) => m.createWave3PrimaireScene(id, mode)),
  wave3Lycee: (id, mode) => import('./wave3LyceeScene').then((m) => m.createWave3LyceeScene(id, mode)),
  wave4Primaire: (id, mode) => import('./wave4PrimaireScene').then((m) => m.createWave4PrimaireScene(id, mode)),
  wave4College: (id, mode) => import('./wave4CollegeScene').then((m) => m.createWave4CollegeScene(id, mode)),
  wave5LyceeA: (id, mode) => import('./wave5LyceeAScene').then((m) => m.createWave5LyceeAScene(id, mode)),
  wave5LyceeB: (id, mode) => import('./wave5LyceeBScene').then((m) => m.createWave5LyceeBScene(id, mode)),
  wave6Primaire: (id, mode) => import('./wave6PrimaireScene').then((m) => m.createWave6PrimaireScene(id, mode)),
  wave6College: (id, mode) => import('./wave6CollegeScene').then((m) => m.createWave6CollegeScene(id, mode)),
  wave6TC: (id, mode) => import('./wave6TCScene').then((m) => m.createWave6TCScene(id, mode)),
  wave6Bac: (id, mode) => import('./wave6BacScene').then((m) => m.createWave6BacScene(id, mode)),
  wave7A: (id, mode) => import('./wave7A_Scene').then((m) => m.createWave7AScene(id, mode)),
  wave7B: (id, mode) => import('./wave7B_Scene').then((m) => m.createWave7BScene(id, mode)),
  wave7C: (id, mode) => import('./wave7C_Scene').then((m) => m.createWave7CScene(id, mode)),
  wave8A: (id, mode) => import('./wave8A_Scene').then((m) => m.createWave8AScene(id, mode)),
  wave8B: (id, mode) => import('./wave8B_Scene').then((m) => m.createWave8BScene(id, mode)),
  wave8C: (id, mode) => import('./wave8C_Scene').then((m) => m.createWave8CScene(id, mode)),
  wave9A: (id, mode) => import('./wave9A_Scene').then((m) => m.createWave9AScene(id, mode)),
  wave9B: (id, mode) => import('./wave9B_Scene').then((m) => m.createWave9BScene(id, mode)),
  wave9C: (id, mode) => import('./wave9C_Scene').then((m) => m.createWave9CScene(id, mode)),
  wave9D: (id, mode) => import('./wave9D_Scene').then((m) => m.createWave9DScene(id, mode)),
};

const labChunkCache = new Map<LabModuleKey, Promise<LabDefinition[]>>();
const pedagogyChunkCache = new Map<PedagogyChunkKey, Promise<PedagogyChunkData>>();

function enrichLab(lab: LabDefinition): LabDefinition {
  return {
    ...lab,
    streams: lab.streams ?? LAB_STREAMS[lab.id] ?? ['Commun'],
  };
}

function getOfficialFileFallback(lab: LabDefinition): string {
  const lv = lab.levels[lab.levels.length - 1]?.toLowerCase() || '2bac';
  if (['1ap', '2ap', '3ap', '4ap', '5ap', '6ap'].includes(lv)) return `docs/curriculum/primaire/${lv}.md`;
  if (['1ac', '2ac', '3ac'].includes(lv)) return `docs/curriculum/college/${lv}.md`;
  return `docs/curriculum/lycee/${lv}.md`;
}

function getDefaultParams(lab: LabDefinition): Record<string, number> {
  const out: Record<string, number> = {};
  for (const p of lab.params) {
    out[p.key] = p.defaultValue;
  }
  return out;
}

function getPedagogyChunkKey(moduleKey: LabModuleKey): PedagogyChunkKey {
  return CORE_MODULE_KEY_SET.has(moduleKey) ? 'core' : (moduleKey as Exclude<LabModuleKey, CoreLabModuleKey>);
}

function buildPedagogyWithFallback(
  lab: LabDefinition,
  chunk: PedagogyChunkData | null
): LabPedagogy {
  const defaultParams = getDefaultParams(lab);
  const fileFallback = getOfficialFileFallback(lab);

  const courseSheet: CourseSheet = chunk?.courseSheets[lab.id] ?? {
    officialFile: fileFallback,
    stream: lab.levels.join(' / '),
    objectives: [{ fr: lab.hypothesis.fr, ar: lab.hypothesis.ar }],
    summary: {
      fr: `Fiche officielle du cours « ${lab.title.fr} » (${lab.curriculumId}). ${lab.hypothesis.fr}`,
      ar: `البطاقة الرسمية لدرس « ${lab.title.ar} » (${lab.curriculumId}). ${lab.hypothesis.ar}`,
    },
    keyPoints: lab.equations.map((eq) => ({ fr: eq, ar: eq })),
    observations: [
      {
        fr: 'Observer la variation des grandeurs mesurables en modifiant un seul paramètre à la fois.',
        ar: 'ملاحظة تغير المقادير الفيزيائية بتغيير متغير واحد في كل مرة.',
      },
    ],
    interpretations: [{ fr: lab.hypothesis.fr, ar: lab.hypothesis.ar }],
    toTest: [
      {
        fr: 'Tester les scénarios préconfigurés et vérifier les lois en unités SI.',
        ar: 'اختبار السيناريوهات الجاهزة والتحقق من القوانين بالوحدات العالمية.',
      },
    ],
  };

  const realWorld: RealWorldApp = chunk?.realWorld[lab.id] ?? {
    title: { fr: `Application réelle : ${lab.title.fr}`, ar: `تطبيق واقعي : ${lab.title.ar}` },
    context: { fr: lab.hypothesis.fr, ar: lab.hypothesis.ar },
    challenge: {
      fr: 'Ajustez les paramètres pour tester le comportement en conditions réelles.',
      ar: 'اضبط المتغيرات لاختبار السلوك في ظروف واقعية.',
    },
    presetParams: defaultParams,
  };

  return { courseSheet, realWorld };
}

/**
 * Dynamically imports ONLY the single lab chunk containing `labId`, applies the
 * same `streams` enrichment as `ALL_LABS`, caches the module chunk in a Map,
 * and returns the matching LabDefinition (or null if `labId` is unknown).
 */
export async function loadLabDefinitionById(labId: string): Promise<LabDefinition | null> {
  const key = getLabChunkKey(labId);
  if (!key) return null;

  let promise = labChunkCache.get(key);
  if (!promise) {
    promise = LAB_CHUNK_IMPORTERS[key]()
      .then((labs) => labs.map(enrichLab))
      .catch((err) => {
        labChunkCache.delete(key);
        throw err;
      });
    labChunkCache.set(key, promise);
  }

  const labs = await promise;
  const lower = labId.toLowerCase();
  return labs.find((l) => l.id === labId || l.id.toLowerCase() === lower) ?? null;
}

/**
 * Dynamically imports ONLY the single pedagogy chunk containing `lab.id`,
 * caches the module chunk in a Map, and returns `{ courseSheet, realWorld }`
 * with the exact same fallback structure as `getLabPedagogy(...)`.
 */
export async function loadLabPedagogyById(lab: LabDefinition): Promise<LabPedagogy> {
  const moduleKey = getLabChunkKey(lab.id);
  if (!moduleKey) {
    return buildPedagogyWithFallback(lab, null);
  }

  const pedKey = getPedagogyChunkKey(moduleKey);
  let promise = pedagogyChunkCache.get(pedKey);
  if (!promise) {
    promise = PEDAGOGY_CHUNK_IMPORTERS[pedKey]().catch((err) => {
      pedagogyChunkCache.delete(pedKey);
      throw err;
    });
    pedagogyChunkCache.set(pedKey, promise);
  }

  const chunk = await promise;
  return buildPedagogyWithFallback(lab, chunk);
}

/**
 * Dynamically imports ONLY the single 3D scene chunk for `lab` without importing
 * the full `src/labs/index.ts` barrel.
 */
export async function createSceneForLabLazy(
  lab: LabDefinition,
  labMode: LabMode = 'lab'
): Promise<CreatedScene> {
  const key = getLabChunkKey(lab.id);
  if (key) {
    return SCENE_CREATORS[key](lab.id, labMode);
  }
  switch (lab.batch) {
    case 1:
      return SCENE_CREATORS.electric(lab.id, labMode);
    case 2:
      return SCENE_CREATORS.optics(lab.id, labMode);
    case 3:
      return SCENE_CREATORS.mechanics(lab.id, labMode);
    case 4:
      return SCENE_CREATORS.chemistry(lab.id, labMode);
    case 5:
    default:
      return SCENE_CREATORS.wavesNuclear(lab.id, labMode);
  }
}

/**
 * Clears in-memory lazy chunk caches (primarily for deterministic testing).
 */
export function clearLazyLoaderCaches(): void {
  labChunkCache.clear();
  pedagogyChunkCache.clear();
}
