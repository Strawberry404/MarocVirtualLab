import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { ALL_LABS } from '../labs';
import { OFFICIAL_COURSES } from '../data/courseCatalog';
import { ALL_COURSE_SHEETS, ALL_REAL_WORLD } from '../labs/pedagogyData';
import { BilingualText, LabDefinition, LabParamDef, RealWorldApp } from '../types/lab';

const ROOT_DIR = path.resolve(__dirname, '../..');

function expectBilingualNonEmpty(text: BilingualText | undefined, context: string) {
  expect(text, `${context}: texte bilingue manquant`).toBeDefined();
  expect(text!.fr.trim().length, `${context}: texte FR vide`).toBeGreaterThan(0);
  expect(text!.ar.trim().length, `${context}: texte AR vide`).toBeGreaterThan(0);
}

function getDefaultParams(lab: LabDefinition): Record<string, number> {
  const params: Record<string, number> = {};
  for (const p of lab.params) {
    params[p.key] = p.defaultValue;
  }
  return params;
}

function getMinParams(lab: LabDefinition): Record<string, number> {
  const params: Record<string, number> = {};
  for (const p of lab.params) {
    params[p.key] = p.type === 'select' && p.options?.length ? p.options[0].value : p.min;
  }
  return params;
}

function getMaxParams(lab: LabDefinition): Record<string, number> {
  const params: Record<string, number> = {};
  for (const p of lab.params) {
    params[p.key] =
      p.type === 'select' && p.options?.length ? p.options[p.options.length - 1].value : p.max;
  }
  return params;
}

function getValidDiscreteValues(p: LabParamDef, maxSamples = 60): number[] {
  if (p.type === 'select' && p.options && p.options.length > 0) {
    return p.options.map((o) => o.value);
  }
  const step = p.step > 0 ? p.step : (p.max - p.min) / 20 || 1;
  const totalSteps = Math.floor((p.max - p.min) / step + 1e-9);
  const values: number[] = [];

  if (totalSteps <= maxSamples) {
    for (let i = 0; i <= totalSteps; i++) {
      const v = Number((p.min + i * step).toFixed(8));
      if (v >= p.min - 1e-9 && v <= p.max + 1e-9) {
        values.push(Math.min(p.max, Math.max(p.min, v)));
      }
    }
  } else {
    const stride = Math.max(1, Math.floor(totalSteps / maxSamples));
    for (let i = 0; i <= totalSteps; i += stride) {
      const v = Number((p.min + i * step).toFixed(8));
      values.push(Math.min(p.max, Math.max(p.min, v)));
    }
  }

  if (!values.includes(p.max)) values.push(p.max);
  if (!values.includes(p.defaultValue)) values.push(p.defaultValue);
  return Array.from(new Set(values)).sort((a, b) => a - b);
}

function snapToStep(p: LabParamDef, rawValue: number): number {
  if (p.type === 'select' && p.options && p.options.length > 0) {
    const idx = Math.min(p.options.length - 1, Math.max(0, Math.floor(rawValue)));
    return p.options[idx].value;
  }
  const step = p.step > 0 ? p.step : 1;
  const steps = Math.round((rawValue - p.min) / step);
  const snapped = Number((p.min + steps * step).toFixed(8));
  return Math.min(p.max, Math.max(p.min, snapped));
}

function isChallengeSolvable(lab: LabDefinition, realWorld: RealWorldApp): boolean {
  const checkGoal = realWorld.checkGoal;
  if (!checkGoal) return false;

  const baseParams: Record<string, number> = {
    ...getDefaultParams(lab),
    ...realWorld.presetParams,
  };

  // 1. Tester les valeurs par défaut et les scénarios du TP
  const directCandidates: Record<string, number>[] = [
    getDefaultParams(lab),
    ...lab.scenarios.map((s) => ({ ...baseParams, ...s.params })),
  ];
  for (const cand of directCandidates) {
    if (checkGoal(cand).passed) return true;
  }

  // 2. Variation d'un seul paramètre à la fois depuis presetParams
  const paramGrids = lab.params.map((p) => ({
    param: p,
    values: getValidDiscreteValues(p, 80),
  }));

  for (const { param, values } of paramGrids) {
    for (const v of values) {
      const cand = { ...baseParams, [param.key]: v };
      if (checkGoal(cand).passed) return true;
    }
  }

  // 3. Variation de 2 paramètres simultanément depuis presetParams
  const coarseGrids = lab.params.map((p) => ({
    param: p,
    values: getValidDiscreteValues(p, 20),
  }));

  for (let i = 0; i < coarseGrids.length; i++) {
    for (let j = i + 1; j < coarseGrids.length; j++) {
      for (const vi of coarseGrids[i].values) {
        for (const vj of coarseGrids[j].values) {
          const cand = {
            ...baseParams,
            [coarseGrids[i].param.key]: vi,
            [coarseGrids[j].param.key]: vj,
          };
          if (checkGoal(cand).passed) return true;
        }
      }
    }
  }

  // 4. Échantillonnage déterministe multi-paramètres dans [min, max]
  let seed = 42;
  const nextRand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 0x100000000;
  };

  for (let iter = 0; iter < 4000; iter++) {
    const cand: Record<string, number> = { ...baseParams };
    for (const p of lab.params) {
      if (p.type === 'select' && p.options && p.options.length > 0) {
        cand[p.key] = p.options[Math.floor(nextRand() * p.options.length)].value;
      } else {
        const raw = p.min + nextRand() * (p.max - p.min);
        cand[p.key] = snapToStep(p, raw);
      }
    }
    if (checkGoal(cand).passed) return true;
  }

  return false;
}

function assertComputeStable(
  lab: LabDefinition,
  params: Record<string, number>,
  label: string
) {
  for (const simTime of [0, 1.5, 10]) {
    const res = lab.compute(params, simTime);
    expect(Array.isArray(res.outputs), `${lab.id} (${label}, t=${simTime}): outputs invalide`).toBe(
      true
    );
    expect(res.outputs.length, `${lab.id} (${label}, t=${simTime}): aucun output`).toBeGreaterThan(
      0
    );

    for (const out of res.outputs) {
      expect(
        out.value.includes('NaN'),
        `${lab.id} (${label}, t=${simTime}): NaN détecté dans "${out.symbol}" = "${out.value}"`
      ).toBe(false);
      expect(
        out.value.includes('Infinity'),
        `${lab.id} (${label}, t=${simTime}): Infinity détecté dans "${out.symbol}" = "${out.value}"`
      ).toBe(false);
      expect(
        out.value.includes('undefined'),
        `${lab.id} (${label}, t=${simTime}): undefined détecté dans "${out.symbol}" = "${out.value}"`
      ).toBe(false);
    }

    if (res.graph) {
      expect(
        Number.isFinite(res.graph.xMin),
        `${lab.id} (${label}): graph.xMin non fini`
      ).toBe(true);
      expect(
        Number.isFinite(res.graph.xMax),
        `${lab.id} (${label}): graph.xMax non fini`
      ).toBe(true);
      expect(
        Number.isFinite(res.graph.yMin),
        `${lab.id} (${label}): graph.yMin non fini`
      ).toBe(true);
      expect(
        Number.isFinite(res.graph.yMax),
        `${lab.id} (${label}): graph.yMax non fini`
      ).toBe(true);

      for (const s of res.graph.series) {
        for (const pt of s.data) {
          expect(
            Number.isFinite(pt.x) && Number.isFinite(pt.y),
            `${lab.id} (${label}, t=${simTime}): point non fini (${pt.x}, ${pt.y}) dans série "${s.label}"`
          ).toBe(true);
        }
      }

      if (res.graph.markers) {
        for (const m of res.graph.markers) {
          if (m.x !== undefined) {
            expect(
              Number.isFinite(m.x),
              `${lab.id} (${label}): marker.x non fini dans "${m.label}"`
            ).toBe(true);
          }
          if (m.y !== undefined) {
            expect(
              Number.isFinite(m.y),
              `${lab.id} (${label}): marker.y non fini dans "${m.label}"`
            ).toBe(true);
          }
        }
      }
    }
  }
}

describe('Catalogue ALL_LABS — Intégrité générale', () => {
  it('contient exactement 144 TP avec des identifiants uniques', () => {
    expect(ALL_LABS).toHaveLength(144);
    const ids = ALL_LABS.map((lab) => lab.id);
    expect(new Set(ids).size).toBe(ALL_LABS.length);
  });

  it('100 % des cours officiels de OFFICIAL_COURSES (1AP–2BAC) possèdent au moins une simulation 3D valide', () => {
    const validIds = new Set(ALL_LABS.map((l) => l.id));
    expect(OFFICIAL_COURSES.length).toBeGreaterThanOrEqual(165);
    const coveredLevels = new Set(OFFICIAL_COURSES.map((c) => c.level));
    for (const lvl of ['1AP', '2AP', '3AP', '4AP', '5AP', '6AP', '1AC', '2AC', '3AC', 'TC', '1BAC', '2BAC']) {
      expect(coveredLevels.has(lvl), `Niveau manquant dans OFFICIAL_COURSES : ${lvl}`).toBe(true);
    }
    for (const c of OFFICIAL_COURSES) {
      expect(c.labIds.length, `Cours vide : [${c.level}] ${c.curriculumId}`).toBeGreaterThan(0);
      for (const lid of c.labIds) {
        expect(validIds.has(lid), `labId inconnu "${lid}" dans ${c.curriculumId}`).toBe(true);
      }
    }
  });
});

describe('Références officielles (docs/curriculum/...)', () => {
  for (const lab of ALL_LABS) {
    it(`[${lab.id}] curriculumId "${lab.curriculumId}" existe dans son officialFile sur disque`, () => {
      const sheet = ALL_COURSE_SHEETS[lab.id];
      expect(sheet, `ALL_COURSE_SHEETS["${lab.id}"] manquant`).toBeDefined();
      expect(sheet.officialFile.startsWith('docs/curriculum/')).toBe(true);

      const absPath = path.resolve(ROOT_DIR, sheet.officialFile);
      expect(fs.existsSync(absPath), `Fichier introuvable : ${absPath}`).toBe(true);

      const content = fs.readFileSync(absPath, 'utf-8');
      expect(
        content.includes(lab.curriculumId),
        `curriculumId "${lab.curriculumId}" introuvable dans ${sheet.officialFile}`
      ).toBe(true);
    });
  }
});

describe('Fiches de cours sur-mesure (ALL_COURSE_SHEETS)', () => {
  for (const lab of ALL_LABS) {
    it(`[${lab.id}] possède une fiche bilingue complète (FR/AR)`, () => {
      const sheet = ALL_COURSE_SHEETS[lab.id];
      expect(sheet, `Fiche de cours manquante pour "${lab.id}"`).toBeDefined();
      expect(sheet.officialFile.trim().length).toBeGreaterThan(0);
      expect(sheet.stream.trim().length).toBeGreaterThan(0);

      expectBilingualNonEmpty(sheet.summary, `${lab.id}.summary`);

      expect(sheet.objectives.length, `${lab.id}.objectives >= 2`).toBeGreaterThanOrEqual(2);
      sheet.objectives.forEach((o, i) =>
        expectBilingualNonEmpty(o, `${lab.id}.objectives[${i}]`)
      );

      expect(sheet.keyPoints.length, `${lab.id}.keyPoints >= 1`).toBeGreaterThanOrEqual(1);
      sheet.keyPoints.forEach((k, i) =>
        expectBilingualNonEmpty(k, `${lab.id}.keyPoints[${i}]`)
      );

      expect(sheet.observations.length, `${lab.id}.observations >= 2`).toBeGreaterThanOrEqual(2);
      sheet.observations.forEach((o, i) =>
        expectBilingualNonEmpty(o, `${lab.id}.observations[${i}]`)
      );

      expect(sheet.interpretations.length, `${lab.id}.interpretations >= 1`).toBeGreaterThanOrEqual(
        1
      );
      sheet.interpretations.forEach((itp, i) =>
        expectBilingualNonEmpty(itp, `${lab.id}.interpretations[${i}]`)
      );

      expect(sheet.toTest.length, `${lab.id}.toTest >= 2`).toBeGreaterThanOrEqual(2);
      sheet.toTest.forEach((t, i) => expectBilingualNonEmpty(t, `${lab.id}.toTest[${i}]`));
    });
  }
});

describe('Applications réelles & défis interactifs (ALL_REAL_WORLD)', () => {
  for (const lab of ALL_LABS) {
    it(`[${lab.id}] presetParams dans [min, max], défi non résolu au départ et solvable`, () => {
      const realWorld = ALL_REAL_WORLD[lab.id];
      expect(realWorld, `ALL_REAL_WORLD["${lab.id}"] manquant`).toBeDefined();

      expectBilingualNonEmpty(realWorld.title, `${lab.id}.realWorld.title`);
      expectBilingualNonEmpty(realWorld.context, `${lab.id}.realWorld.context`);
      expectBilingualNonEmpty(realWorld.challenge, `${lab.id}.realWorld.challenge`);

      // Vérifier que presetParams couvre exactement tous les paramètres du TP dans [min, max]
      const paramMap = new Map(lab.params.map((p) => [p.key, p]));
      for (const p of lab.params) {
        expect(
          Object.prototype.hasOwnProperty.call(realWorld.presetParams, p.key),
          `${lab.id}: presetParams ne définit pas le paramètre "${p.key}"`
        ).toBe(true);
      }
      for (const [key, val] of Object.entries(realWorld.presetParams)) {
        const pDef = paramMap.get(key);
        expect(pDef, `${lab.id}: clé presetParams inconnue "${key}"`).toBeDefined();
        expect(
          val >= pDef!.min && val <= pDef!.max,
          `${lab.id}: presetParams.${key} = ${val} hors bornes [${pDef!.min}, ${pDef!.max}]`
        ).toBe(true);
        if (pDef!.type === 'select' && pDef!.options) {
          const validValues = pDef!.options.map((o) => o.value);
          expect(
            validValues.includes(val),
            `${lab.id}: presetParams.${key} = ${val} n'est pas dans les options [${validValues.join(', ')}]`
          ).toBe(true);
        }
      }

      // Vérifier que checkGoal est défini et que le défi démarre non résolu
      expect(typeof realWorld.checkGoal, `${lab.id}: checkGoal manquant`).toBe('function');
      const initialGoal = realWorld.checkGoal!(realWorld.presetParams);
      expect(
        initialGoal.passed,
        `${lab.id}: le défi démarre déjà résolu avec presetParams (${JSON.stringify(realWorld.presetParams)})`
      ).toBe(false);
      expectBilingualNonEmpty(initialGoal.message, `${lab.id}.checkGoal(preset).message`);
      expect(
        initialGoal.message.fr.includes('NaN') || initialGoal.message.ar.includes('NaN'),
        `${lab.id}: NaN dans le message checkGoal(presetParams)`
      ).toBe(false);

      // Vérifier que le défi est effectivement solvable dans [min, max]
      expect(
        isChallengeSolvable(lab, realWorld),
        `${lab.id}: aucune solution trouvée pour checkGoal dans les bornes [min, max]`
      ).toBe(true);
    });
  }
});

describe('Stabilité numérique de compute()', () => {
  for (const lab of ALL_LABS) {
    it(`[${lab.id}] aucun crash ni NaN aux défauts, bornes min/max, preset et scénarios`, () => {
      const defaultParams = getDefaultParams(lab);
      assertComputeStable(lab, defaultParams, 'default');
      assertComputeStable(lab, getMinParams(lab), 'min');
      assertComputeStable(lab, getMaxParams(lab), 'max');

      const realWorld = ALL_REAL_WORLD[lab.id];
      if (realWorld) {
        assertComputeStable(lab, realWorld.presetParams, 'realWorld.presetParams');
      }

      for (const scenario of lab.scenarios) {
        assertComputeStable(
          lab,
          { ...defaultParams, ...scenario.params },
          `scenario:${scenario.id}`
        );
      }
    });
  }
});
