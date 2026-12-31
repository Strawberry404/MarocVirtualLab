import { LabDefinition, LabMode } from '../types/lab';
import { ELECTRIC_LABS } from './electric/electricLabs';
import { OPTICS_LABS } from './optics/opticsLabs';
import { MECHANICS_LABS } from './mechanics/mechanicsLabs';
import { CHEMISTRY_LABS } from './chemistry/chemistryLabs';
import { WAVES_NUCLEAR_LABS } from './waves-nuclear/wavesNuclearLabs';
import { EXTRA_LABS } from './extraLabs';
import { EXTENDED_LABS } from './extendedLabs';
import { WAVE2_LABS } from './wave2Labs';
import { COMPLETE_A_LABS } from './completeALabs';
import { COMPLETE_B_LABS } from './completeBLabs';
import { COMPLETE_C_LABS } from './completeCLabs';
import { COMPLETE_D_LABS } from './completeDLabs';
import { WAVE3_PRIMAIRE_LABS } from './wave3PrimaireLabs';
import { WAVE3_LYCEE_LABS } from './wave3LyceeLabs';
import { WAVE4_PRIMAIRE_LABS } from './wave4PrimaireLabs';
import { WAVE4_COLLEGE_LABS } from './wave4CollegeLabs';
import { WAVE5_LYCEE_A_LABS } from './wave5LyceeALabs';
import { WAVE5_LYCEE_B_LABS } from './wave5LyceeBLabs';
import { WAVE6_PRIMAIRE_LABS } from './wave6PrimaireLabs';
import { WAVE6_COLLEGE_LABS } from './wave6CollegeLabs';
import { WAVE6_TC_LABS } from './wave6TCLabs';
import { WAVE6_BAC_LABS } from './wave6BacLabs';
import { WAVE7_A_LABS } from './wave7A_Labs';
import { WAVE7_B_LABS } from './wave7B_Labs';
import { WAVE7_C_LABS } from './wave7C_Labs';
import { WAVE8_A_LABS } from './wave8A_Labs';
import { WAVE8_B_LABS } from './wave8B_Labs';
import { WAVE8_C_LABS } from './wave8C_Labs';
import { WAVE9_A_LABS } from './wave9A_Labs';
import { WAVE9_B_LABS } from './wave9B_Labs';
import { WAVE9_C_LABS } from './wave9C_Labs';
import { WAVE9_D_LABS } from './wave9D_Labs';

const EXTRA_IDS = new Set(EXTRA_LABS.map((l) => l.id));
const EXTENDED_IDS = new Set(EXTENDED_LABS.map((l) => l.id));
const WAVE2_IDS = new Set(WAVE2_LABS.map((l) => l.id));
const COMPLETE_A_IDS = new Set(COMPLETE_A_LABS.map((l) => l.id));
const COMPLETE_B_IDS = new Set(COMPLETE_B_LABS.map((l) => l.id));
const COMPLETE_C_IDS = new Set(COMPLETE_C_LABS.map((l) => l.id));
const COMPLETE_D_IDS = new Set(COMPLETE_D_LABS.map((l) => l.id));
const WAVE3_PRIMAIRE_IDS = new Set(WAVE3_PRIMAIRE_LABS.map((l) => l.id));
const WAVE3_LYCEE_IDS = new Set(WAVE3_LYCEE_LABS.map((l) => l.id));
const WAVE4_PRIMAIRE_IDS = new Set(WAVE4_PRIMAIRE_LABS.map((l) => l.id));
const WAVE4_COLLEGE_IDS = new Set(WAVE4_COLLEGE_LABS.map((l) => l.id));
const WAVE5_LYCEE_A_IDS = new Set(WAVE5_LYCEE_A_LABS.map((l) => l.id));
const WAVE5_LYCEE_B_IDS = new Set(WAVE5_LYCEE_B_LABS.map((l) => l.id));
const WAVE6_PRIMAIRE_IDS = new Set(WAVE6_PRIMAIRE_LABS.map((l) => l.id));
const WAVE6_COLLEGE_IDS = new Set(WAVE6_COLLEGE_LABS.map((l) => l.id));
const WAVE6_TC_IDS = new Set(WAVE6_TC_LABS.map((l) => l.id));
const WAVE6_BAC_IDS = new Set(WAVE6_BAC_LABS.map((l) => l.id));
const WAVE7_A_IDS = new Set(WAVE7_A_LABS.map((l) => l.id));
const WAVE7_B_IDS = new Set(WAVE7_B_LABS.map((l) => l.id));
const WAVE7_C_IDS = new Set(WAVE7_C_LABS.map((l) => l.id));
const WAVE8_A_IDS = new Set(WAVE8_A_LABS.map((l) => l.id));
const WAVE8_B_IDS = new Set(WAVE8_B_LABS.map((l) => l.id));
const WAVE8_C_IDS = new Set(WAVE8_C_LABS.map((l) => l.id));
const WAVE9_A_IDS = new Set(WAVE9_A_LABS.map((l) => l.id));
const WAVE9_B_IDS = new Set(WAVE9_B_LABS.map((l) => l.id));
const WAVE9_C_IDS = new Set(WAVE9_C_LABS.map((l) => l.id));
const WAVE9_D_IDS = new Set(WAVE9_D_LABS.map((l) => l.id));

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
  ...WAVE4_PRIMAIRE_LABS,
  ...WAVE4_COLLEGE_LABS,
  ...WAVE5_LYCEE_A_LABS,
  ...WAVE5_LYCEE_B_LABS,
  ...WAVE6_PRIMAIRE_LABS,
  ...WAVE6_COLLEGE_LABS,
  ...WAVE6_TC_LABS,
  ...WAVE6_BAC_LABS,
  ...WAVE7_A_LABS,
  ...WAVE7_B_LABS,
  ...WAVE7_C_LABS,
  ...WAVE8_A_LABS,
  ...WAVE8_B_LABS,
  ...WAVE8_C_LABS,
  ...WAVE9_A_LABS,
  ...WAVE9_B_LABS,
  ...WAVE9_C_LABS,
  ...WAVE9_D_LABS,
];

const RAW_LABS: LabDefinition[] = [1, 2, 3, 4, 5].flatMap((b) =>
  ALL_SOURCE.filter((l) => l.batch === b)
);

export const ALL_LABS: LabDefinition[] = RAW_LABS.map((l) => ({
  ...l,
  streams: l.streams ?? LAB_STREAMS[l.id] ?? ['Commun'],
}));

export async function createSceneForLab(lab: LabDefinition, labMode: LabMode = 'lab') {
  if (WAVE9_A_IDS.has(lab.id)) {
    const { createWave9AScene } = await import('./wave9A_Scene');
    return createWave9AScene(lab.id, labMode);
  }
  if (WAVE9_B_IDS.has(lab.id)) {
    const { createWave9BScene } = await import('./wave9B_Scene');
    return createWave9BScene(lab.id, labMode);
  }
  if (WAVE9_C_IDS.has(lab.id)) {
    const { createWave9CScene } = await import('./wave9C_Scene');
    return createWave9CScene(lab.id, labMode);
  }
  if (WAVE9_D_IDS.has(lab.id)) {
    const { createWave9DScene } = await import('./wave9D_Scene');
    return createWave9DScene(lab.id, labMode);
  }
  if (WAVE8_A_IDS.has(lab.id)) {
    const { createWave8AScene } = await import('./wave8A_Scene');
    return createWave8AScene(lab.id, labMode);
  }
  if (WAVE8_B_IDS.has(lab.id)) {
    const { createWave8BScene } = await import('./wave8B_Scene');
    return createWave8BScene(lab.id, labMode);
  }
  if (WAVE8_C_IDS.has(lab.id)) {
    const { createWave8CScene } = await import('./wave8C_Scene');
    return createWave8CScene(lab.id, labMode);
  }
  if (WAVE7_A_IDS.has(lab.id)) {
    const { createWave7AScene } = await import('./wave7A_Scene');
    return createWave7AScene(lab.id, labMode);
  }
  if (WAVE7_B_IDS.has(lab.id)) {
    const { createWave7BScene } = await import('./wave7B_Scene');
    return createWave7BScene(lab.id, labMode);
  }
  if (WAVE7_C_IDS.has(lab.id)) {
    const { createWave7CScene } = await import('./wave7C_Scene');
    return createWave7CScene(lab.id, labMode);
  }
  if (WAVE6_PRIMAIRE_IDS.has(lab.id)) {
    const { createWave6PrimaireScene } = await import('./wave6PrimaireScene');
    return createWave6PrimaireScene(lab.id, labMode);
  }
  if (WAVE6_COLLEGE_IDS.has(lab.id)) {
    const { createWave6CollegeScene } = await import('./wave6CollegeScene');
    return createWave6CollegeScene(lab.id, labMode);
  }
  if (WAVE6_TC_IDS.has(lab.id)) {
    const { createWave6TCScene } = await import('./wave6TCScene');
    return createWave6TCScene(lab.id, labMode);
  }
  if (WAVE6_BAC_IDS.has(lab.id)) {
    const { createWave6BacScene } = await import('./wave6BacScene');
    return createWave6BacScene(lab.id, labMode);
  }
  if (WAVE4_PRIMAIRE_IDS.has(lab.id)) {
    const { createWave4PrimaireScene } = await import('./wave4PrimaireScene');
    return createWave4PrimaireScene(lab.id, labMode);
  }
  if (WAVE4_COLLEGE_IDS.has(lab.id)) {
    const { createWave4CollegeScene } = await import('./wave4CollegeScene');
    return createWave4CollegeScene(lab.id, labMode);
  }
  if (WAVE5_LYCEE_A_IDS.has(lab.id)) {
    const { createWave5LyceeAScene } = await import('./wave5LyceeAScene');
    return createWave5LyceeAScene(lab.id, labMode);
  }
  if (WAVE5_LYCEE_B_IDS.has(lab.id)) {
    const { createWave5LyceeBScene } = await import('./wave5LyceeBScene');
    return createWave5LyceeBScene(lab.id, labMode);
  }
  if (WAVE3_PRIMAIRE_IDS.has(lab.id)) {
    const { createWave3PrimaireScene } = await import('./wave3PrimaireScene');
    return createWave3PrimaireScene(lab.id, labMode);
  }
  if (WAVE3_LYCEE_IDS.has(lab.id)) {
    const { createWave3LyceeScene } = await import('./wave3LyceeScene');
    return createWave3LyceeScene(lab.id, labMode);
  }
  if (COMPLETE_A_IDS.has(lab.id)) {
    const { createCompleteAScene } = await import('./completeAScene');
    return createCompleteAScene(lab.id, labMode);
  }
  if (COMPLETE_B_IDS.has(lab.id)) {
    const { createCompleteBScene } = await import('./completeBScene');
    return createCompleteBScene(lab.id, labMode);
  }
  if (COMPLETE_C_IDS.has(lab.id)) {
    const { createCompleteCScene } = await import('./completeCScene');
    return createCompleteCScene(lab.id, labMode);
  }
  if (COMPLETE_D_IDS.has(lab.id)) {
    const { createCompleteDScene } = await import('./completeDScene');
    return createCompleteDScene(lab.id, labMode);
  }
  if (WAVE2_IDS.has(lab.id)) {
    const { createWave2Scene } = await import('./wave2Scene');
    return createWave2Scene(lab.id, labMode);
  }
  if (EXTENDED_IDS.has(lab.id)) {
    const { createExtendedScene } = await import('./extendedScene');
    return createExtendedScene(lab.id, labMode);
  }
  if (EXTRA_IDS.has(lab.id)) {
    const { createExtraScene } = await import('./extraScene');
    return createExtraScene(lab.id, labMode);
  }
  switch (lab.batch) {
    case 1: {
      const { createElectricScene } = await import('./electric/electricScene');
      return createElectricScene(lab.id, labMode);
    }
    case 2: {
      const { createOpticsScene } = await import('./optics/opticsScene');
      return createOpticsScene(lab.id, labMode);
    }
    case 3: {
      const { createMechanicsScene } = await import('./mechanics/mechanicsScene');
      return createMechanicsScene(lab.id, labMode);
    }
    case 4: {
      const { createChemistryScene } = await import('./chemistry/chemistryScene');
      return createChemistryScene(lab.id, labMode);
    }
    case 5:
    default: {
      const { createWavesNuclearScene } = await import('./waves-nuclear/wavesNuclearScene');
      return createWavesNuclearScene(lab.id, labMode);
    }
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
