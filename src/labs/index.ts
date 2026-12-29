import { LabDefinition, LabMode } from '../types/lab';
import { ELECTRIC_LABS } from './electric/electricLabs';
import { createElectricScene } from './electric/electricScene';
import { OPTICS_LABS } from './optics/opticsLabs';
import { createOpticsScene } from './optics/opticsScene';
import { MECHANICS_LABS } from './mechanics/mechanicsLabs';
import { createMechanicsScene } from './mechanics/mechanicsScene';
import { CHEMISTRY_LABS } from './chemistry/chemistryLabs';
import { createChemistryScene } from './chemistry/chemistryScene';
import { WAVES_NUCLEAR_LABS } from './waves-nuclear/wavesNuclearLabs';
import { createWavesNuclearScene } from './waves-nuclear/wavesNuclearScene';
import { EXTRA_LABS } from './extraLabs';
import { createExtraScene } from './extraScene';
import { EXTENDED_LABS } from './extendedLabs';
import { createExtendedScene } from './extendedScene';
import { WAVE2_LABS } from './wave2Labs';
import { createWave2Scene } from './wave2Scene';
import { COMPLETE_A_LABS } from './completeALabs';
import { createCompleteAScene } from './completeAScene';
import { COMPLETE_B_LABS } from './completeBLabs';
import { createCompleteBScene } from './completeBScene';
import { COMPLETE_C_LABS } from './completeCLabs';
import { createCompleteCScene } from './completeCScene';
import { COMPLETE_D_LABS } from './completeDLabs';
import { createCompleteDScene } from './completeDScene';
import { WAVE3_PRIMAIRE_LABS } from './wave3PrimaireLabs';
import { createWave3PrimaireScene } from './wave3PrimaireScene';
import { WAVE3_LYCEE_LABS } from './wave3LyceeLabs';
import { createWave3LyceeScene } from './wave3LyceeScene';

const EXTRA_IDS = new Set(EXTRA_LABS.map((l) => l.id));
const EXTENDED_IDS = new Set(EXTENDED_LABS.map((l) => l.id));
const WAVE2_IDS = new Set(WAVE2_LABS.map((l) => l.id));
const COMPLETE_A_IDS = new Set(COMPLETE_A_LABS.map((l) => l.id));
const COMPLETE_B_IDS = new Set(COMPLETE_B_LABS.map((l) => l.id));
const COMPLETE_C_IDS = new Set(COMPLETE_C_LABS.map((l) => l.id));
const COMPLETE_D_IDS = new Set(COMPLETE_D_LABS.map((l) => l.id));
const WAVE3_PRIMAIRE_IDS = new Set(WAVE3_PRIMAIRE_LABS.map((l) => l.id));
const WAVE3_LYCEE_IDS = new Set(WAVE3_LYCEE_LABS.map((l) => l.id));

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

const ALL_SOURCE = [
  ...ELECTRIC_LABS,
  ...OPTICS_LABS,
  ...MECHANICS_LABS,
  ...CHEMISTRY_LABS,
  ...WAVES_NUCLEAR_LABS,
  ...EXTRA_LABS,
  ...EXTENDED_LABS,
  ...WAVE2_LABS,
  ...COMPLETE_A_LABS,
  ...COMPLETE_B_LABS,
  ...COMPLETE_C_LABS,
  ...COMPLETE_D_LABS,
  ...WAVE3_PRIMAIRE_LABS,
  ...WAVE3_LYCEE_LABS,
];

const RAW_LABS: LabDefinition[] = [1, 2, 3, 4, 5].flatMap((b) =>
  ALL_SOURCE.filter((l) => l.batch === b)
);

export const ALL_LABS: LabDefinition[] = RAW_LABS.map((l) => ({
  ...l,
  streams: l.streams ?? LAB_STREAMS[l.id] ?? ['Commun'],
}));

export function createSceneForLab(lab: LabDefinition, labMode: LabMode = 'lab') {
  if (WAVE3_PRIMAIRE_IDS.has(lab.id)) return createWave3PrimaireScene(lab.id, labMode);
  if (WAVE3_LYCEE_IDS.has(lab.id)) return createWave3LyceeScene(lab.id, labMode);
  if (COMPLETE_A_IDS.has(lab.id)) return createCompleteAScene(lab.id, labMode);
  if (COMPLETE_B_IDS.has(lab.id)) return createCompleteBScene(lab.id, labMode);
  if (COMPLETE_C_IDS.has(lab.id)) return createCompleteCScene(lab.id, labMode);
  if (COMPLETE_D_IDS.has(lab.id)) return createCompleteDScene(lab.id, labMode);
  if (WAVE2_IDS.has(lab.id)) return createWave2Scene(lab.id, labMode);
  if (EXTENDED_IDS.has(lab.id)) return createExtendedScene(lab.id, labMode);
  if (EXTRA_IDS.has(lab.id)) return createExtraScene(lab.id, labMode);
  switch (lab.batch) {
    case 1:
      return createElectricScene(lab.id, labMode);
    case 2:
      return createOpticsScene(lab.id, labMode);
    case 3:
      return createMechanicsScene(lab.id, labMode);
    case 4:
      return createChemistryScene(lab.id, labMode);
    case 5:
    default:
      return createWavesNuclearScene(lab.id, labMode);
  }
}

export const BATCH_INFO: Record<number, { fr: string; ar: string }> = {
  1: { fr: 'Lot 1 — Banc Électrique 3D', ar: 'الدفعة 1 — المنصة الكهربائية 3D' },
  2: { fr: 'Lot 2 — Banc Optique 3D', ar: 'الدفعة 2 — المنصة البصرية 3D' },
  3: { fr: 'Lot 3 — Banc Mécanique 3D', ar: 'الدفعة 3 — المنصة الميكانيكية 3D' },
  4: { fr: 'Lot 4 — Verrerie & Chimie 3D', ar: 'الدفعة 4 — الزجاجيات والكيمياء 3D' },
  5: { fr: 'Lot 5 — Ondes, Nucléaire, EM & Primaire', ar: 'الدفعة 5 — الموجات والنووي والابتدائي' },
};

export function getOfficialFileFallback(lab: LabDefinition): string {
  const lv = lab.levels[lab.levels.length - 1]?.toLowerCase() || '2bac';
  if (['1ap', '2ap', '3ap', '4ap', '5ap', '6ap'].includes(lv)) return `docs/curriculum/primaire/${lv}.md`;
  if (['1ac', '2ac', '3ac'].includes(lv)) return `docs/curriculum/college/${lv}.md`;
  return `docs/curriculum/lycee/${lv}.md`;
}
