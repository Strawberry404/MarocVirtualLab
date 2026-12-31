import { describe, expect, it } from 'vitest';
import { OFFICIAL_COURSES } from '../data/courseCatalog';
import { LAB_METADATA_INDEX } from '../data/labMetadataIndex';
import { ALL_LABS } from '../labs';

describe('LAB_METADATA_INDEX parity & coverage', () => {
  it('has exact 1:1 ID parity with ALL_LABS (all 144 labs)', () => {
    const indexIds = Object.keys(LAB_METADATA_INDEX).sort();
    const allLabIds = ALL_LABS.map((lab) => lab.id).sort();

    expect(indexIds).toHaveLength(144);
    expect(indexIds).toEqual(allLabIds);
  });

  it('matches every metadata field verbatim against ALL_LABS', () => {
    for (const lab of ALL_LABS) {
      const entry = LAB_METADATA_INDEX[lab.id];
      expect(entry, `Missing metadata entry for ${lab.id}`).toBeDefined();

      expect(entry.id).toBe(lab.id);
      expect(entry.curriculumId).toBe(lab.curriculumId);
      expect(entry.title).toEqual({ fr: lab.title.fr, ar: lab.title.ar });
      expect(entry.domain).toBe(lab.domain);
      expect(entry.semester).toBe(lab.semester);
      expect(entry.batch).toBe(lab.batch);
      expect(entry.levels).toEqual(lab.levels);
      expect(entry.streams).toEqual(lab.streams);

      // Ensure no heavy runtime fields leaked into the static index
      expect(Object.keys(entry).sort()).toEqual([
        'batch',
        'curriculumId',
        'domain',
        'id',
        'levels',
        'semester',
        'streams',
        'title',
      ]);
    }
  });

  it('contains every labId referenced in OFFICIAL_COURSES', () => {
    const missing: { course: string; labId: string }[] = [];
    for (const course of OFFICIAL_COURSES) {
      for (const labId of course.labIds) {
        if (!LAB_METADATA_INDEX[labId]) {
          missing.push({ course: `${course.level}:${course.curriculumId}`, labId });
        }
      }
    }
    expect(missing).toEqual([]);
  });
});
