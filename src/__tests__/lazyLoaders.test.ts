import { describe, expect, it } from 'vitest';
import { ALL_LABS, getOfficialFileFallback } from '../labs';
import { getLabPedagogy } from '../labs/pedagogyData';
import {
  clearLazyLoaderCaches,
  getLabChunkKey,
  LAB_MODULE_KEYS,
  loadLabDefinitionById,
  loadLabPedagogyById,
  TOTAL_LABS_COUNT,
} from '../labs/lazyLoaders';
import type { LabDefinition } from '../types/lab';

describe('Per-lab lazy loaders (src/labs/lazyLoaders.ts)', () => {
  it('registers all 144 labs across all 32 deterministic chunk keys', () => {
    expect(ALL_LABS.length).toBe(144);
    expect(TOTAL_LABS_COUNT).toBe(144);
    expect(LAB_MODULE_KEYS.length).toBe(32);

    const seenKeys = new Set<string>();
    for (const lab of ALL_LABS) {
      const key = getLabChunkKey(lab.id);
      expect(key, `Missing chunk key for lab "${lab.id}"`).not.toBeNull();
      expect(LAB_MODULE_KEYS).toContain(key!);
      seenKeys.add(key!);
    }
    expect(seenKeys.size).toBe(LAB_MODULE_KEYS.length);
  });

  it('resolves every single one of the 144 lab IDs via loadLabDefinitionById with matching id, curriculumId, and streams', async () => {
    clearLazyLoaderCaches();
    for (const expected of ALL_LABS) {
      const loaded = await loadLabDefinitionById(expected.id);
      expect(loaded, `loadLabDefinitionById("${expected.id}") returned null`).not.toBeNull();
      expect(loaded!.id).toBe(expected.id);
      expect(loaded!.curriculumId).toBe(expected.curriculumId);
      expect(loaded!.streams).toEqual(expected.streams);
      expect(loaded!.batch).toBe(expected.batch);
      expect(loaded!.levels).toEqual(expected.levels);
    }
  });

  it('supports case-insensitive lookup and serves subsequent calls from cache', async () => {
    const first = await loadLabDefinitionById('OHM-LAW');
    const second = await loadLabDefinitionById('ohm-law');
    expect(first).not.toBeNull();
    expect(first!.id).toBe('ohm-law');
    expect(second).toBe(first);
  });

  it('resolves every single one of the 144 labs via loadLabPedagogyById with valid courseSheet (2 quiz questions) & realWorld (presetParams)', async () => {
    clearLazyLoaderCaches();
    for (const lab of ALL_LABS) {
      const pedagogy = await loadLabPedagogyById(lab);
      expect(pedagogy.courseSheet, `Missing courseSheet for "${lab.id}"`).toBeDefined();
      expect(pedagogy.courseSheet.officialFile.trim().length).toBeGreaterThan(0);
      expect(pedagogy.courseSheet.summary.fr.trim().length).toBeGreaterThan(0);
      expect(pedagogy.courseSheet.summary.ar.trim().length).toBeGreaterThan(0);
      expect(
        pedagogy.courseSheet.quiz?.length,
        `Expected 2 quiz questions for "${lab.id}"`
      ).toBe(2);

      expect(pedagogy.realWorld, `Missing realWorld for "${lab.id}"`).toBeDefined();
      expect(pedagogy.realWorld.title.fr.trim().length).toBeGreaterThan(0);
      expect(pedagogy.realWorld.title.ar.trim().length).toBeGreaterThan(0);
      expect(pedagogy.realWorld.presetParams).toBeDefined();
      expect(Object.keys(pedagogy.realWorld.presetParams).length).toBeGreaterThan(0);

      // Exact parity check against monolithic getLabPedagogy(...)
      const defaultParams: Record<string, number> = {};
      for (const p of lab.params) defaultParams[p.key] = p.defaultValue;
      const monolithic = getLabPedagogy(
        lab.id,
        lab.curriculumId,
        lab.title.fr,
        lab.title.ar,
        lab.hypothesis.fr,
        lab.hypothesis.ar,
        getOfficialFileFallback(lab),
        lab.levels,
        lab.equations,
        defaultParams
      );
      expect(pedagogy.courseSheet).toEqual(monolithic.courseSheet);
      expect(pedagogy.realWorld.title).toEqual(monolithic.realWorld.title);
      expect(pedagogy.realWorld.presetParams).toEqual(monolithic.realWorld.presetParams);
    }
  });

  it('safely handles unknown labIds without throwing', async () => {
    expect(getLabChunkKey('')).toBeNull();
    expect(getLabChunkKey('does-not-exist-xyz')).toBeNull();
    await expect(loadLabDefinitionById('')).resolves.toBeNull();
    await expect(loadLabDefinitionById('does-not-exist-xyz')).resolves.toBeNull();

    // Unknown lab passed to loadLabPedagogyById returns the deterministic fallback structure
    const syntheticLab: LabDefinition = {
      ...ALL_LABS[0],
      id: 'unknown-synthetic-lab',
    };
    const fallback = await loadLabPedagogyById(syntheticLab);
    expect(fallback.courseSheet.officialFile).toBe(getOfficialFileFallback(syntheticLab));
    expect(fallback.courseSheet.summary.fr).toContain(syntheticLab.title.fr);
    expect(fallback.realWorld.title.fr).toContain(syntheticLab.title.fr);
    expect(fallback.realWorld.presetParams).toBeDefined();
  });
});
