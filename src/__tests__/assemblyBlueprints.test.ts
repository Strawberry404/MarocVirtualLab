import { describe, expect, it } from 'vitest';
import { ALL_LABS } from '../labs';
import { ASSEMBLY_BLUEPRINTS_ELEC_OPT } from '../data/assemblyBlueprintsElecOpt';
import { ASSEMBLY_BLUEPRINTS_MECA_WAVES } from '../data/assemblyBlueprintsMecaWaves';
import { ASSEMBLY_BLUEPRINTS_CHIMIE_MAT } from '../data/assemblyBlueprintsChimieMat';
import { loadAssemblyBlueprint } from '../data/assemblyBlueprints';

const ALL_BLUEPRINTS = {
  ...ASSEMBLY_BLUEPRINTS_ELEC_OPT,
  ...ASSEMBLY_BLUEPRINTS_MECA_WAVES,
  ...ASSEMBLY_BLUEPRINTS_CHIMIE_MAT,
};

describe('Mode Montage 3D — 144 Assembly Blueprints Integrity', () => {
  it('covers 100% of ALL_LABS (144/144) with dedicated handcrafted blueprints', () => {
    expect(Object.keys(ALL_BLUEPRINTS).length).toBeGreaterThanOrEqual(ALL_LABS.length);
    for (const lab of ALL_LABS) {
      expect(ALL_BLUEPRINTS[lab.id], `Missing blueprint for lab ${lab.id}`).toBeDefined();
    }
  });

  it('validates slots, parts, connections, distractors, and FR/AR text on all 144 blueprints', () => {
    for (const lab of ALL_LABS) {
      const bp = ALL_BLUEPRINTS[lab.id];
      expect(bp.labId).toBe(lab.id);
      expect(bp.title.fr.trim().length, `${lab.id}: title.fr`).toBeGreaterThan(0);
      expect(bp.title.ar.trim().length, `${lab.id}: title.ar`).toBeGreaterThan(0);
      expect(bp.instruction.fr.trim().length, `${lab.id}: instruction.fr`).toBeGreaterThan(0);
      expect(bp.instruction.ar.trim().length, `${lab.id}: instruction.ar`).toBeGreaterThan(0);
      expect(bp.safetyTip.fr.trim().length, `${lab.id}: safetyTip.fr`).toBeGreaterThan(0);
      expect(bp.safetyTip.ar.trim().length, `${lab.id}: safetyTip.ar`).toBeGreaterThan(0);

      expect(bp.slots.length, `${lab.id}: >= 3 slots`).toBeGreaterThanOrEqual(3);
      expect(bp.connections.length, `${lab.id}: >= 2 connections`).toBeGreaterThanOrEqual(2);

      const partById = new Map(bp.parts.map((p) => [p.id, p]));
      expect(partById.size, `${lab.id}: unique part IDs`).toBe(bp.parts.length);

      const distractors = bp.parts.filter((p) => p.isDistractor);
      expect(distractors.length, `${lab.id}: >= 1 distractor`).toBeGreaterThanOrEqual(1);
      for (const d of distractors) {
        expect(d.distractorHint?.fr.trim().length, `${lab.id}/${d.id}: distractorHint.fr`).toBeGreaterThan(0);
        expect(d.distractorHint?.ar.trim().length, `${lab.id}/${d.id}: distractorHint.ar`).toBeGreaterThan(0);
      }

      const slotIds = new Set<string>();
      for (const s of bp.slots) {
        expect(slotIds.has(s.id), `${lab.id}: duplicate slot ${s.id}`).toBe(false);
        slotIds.add(s.id);
        const accepted = partById.get(s.acceptedPartId);
        expect(accepted, `${lab.id}/${s.id}: acceptedPartId ${s.acceptedPartId} missing`).toBeDefined();
        expect(accepted?.isDistractor, `${lab.id}/${s.id}: acceptedPart must not be distractor`).toBeFalsy();
        expect(s.x).toBeGreaterThanOrEqual(5);
        expect(s.x).toBeLessThanOrEqual(95);
        expect(s.y).toBeGreaterThanOrEqual(5);
        expect(s.y).toBeLessThanOrEqual(95);
      }

      for (const c of bp.connections) {
        expect(slotIds.has(c.fromSlotId), `${lab.id}/${c.id}: fromSlotId`).toBe(true);
        expect(slotIds.has(c.toSlotId), `${lab.id}/${c.id}: toSlotId`).toBe(true);
        expect(c.fromSlotId).not.toBe(c.toSlotId);
      }
    }
  });

  it('loadAssemblyBlueprint resolves dynamically for sample labs across all domains', async () => {
    const sampleIds = ['dipole-rc', 'thin-lens', 'projectile', 'acid-base-titration', 'radioactive-decay'];
    for (const id of sampleIds) {
      const lab = ALL_LABS.find((l) => l.id === id)!;
      const bp = await loadAssemblyBlueprint(lab);
      expect(bp.labId).toBe(id);
      expect(bp.slots.length).toBeGreaterThanOrEqual(3);
    }
  });
});
