import { describe, expect, it } from 'vitest';
import { ALL_LABS } from '../labs';
import {
  CoachToastMessage,
  evaluateCoachingToast,
  getLabObjectivePlan,
} from '../data/pedagogicalCoach';
import { LabDefinition } from '../types/lab';

function getDefaultParams(lab: LabDefinition): Record<string, number> {
  const params: Record<string, number> = {};
  for (const p of lab.params) {
    params[p.key] = p.defaultValue;
  }
  return params;
}

function assertValidToast(toast: CoachToastMessage | null, context: string) {
  expect(toast, `${context}: toast attendu`).not.toBeNull();
  expect(toast!.id.trim().length, `${context}: id vide`).toBeGreaterThan(0);
  expect(['tip', 'warn', 'discovery']).toContain(toast!.kind);
  expect(toast!.title.fr.trim().length, `${context}: title.fr vide`).toBeGreaterThan(0);
  expect(toast!.title.ar.trim().length, `${context}: title.ar vide`).toBeGreaterThan(0);
  expect(toast!.body.fr.trim().length, `${context}: body.fr vide`).toBeGreaterThan(0);
  expect(toast!.body.ar.trim().length, `${context}: body.ar vide`).toBeGreaterThan(0);
}

describe('Pedagogical Coach — Couverture des 144 TP', () => {
  it('couvre exactement 144 simulations dans ALL_LABS', () => {
    expect(ALL_LABS).toHaveLength(144);
  });

  for (const lab of ALL_LABS) {
    it(`[${lab.id}] getLabObjectivePlan retourne une mission FR/AR et exactement 3 étapes valides`, () => {
      const plan = getLabObjectivePlan(lab);
      expect(plan.mission.fr.trim().length, `${lab.id}: mission.fr vide`).toBeGreaterThan(0);
      expect(plan.mission.ar.trim().length, `${lab.id}: mission.ar vide`).toBeGreaterThan(0);
      expect(plan.steps, `${lab.id}: doit avoir 3 étapes`).toHaveLength(3);

      const defaultParams = getDefaultParams(lab);
      const emptySet = new Set<string>();
      const allKeys = new Set(lab.params.map((p) => p.key));
      const extremeSet = new Set(lab.params.map((p) => `${p.key}:high`));

      for (const step of plan.steps) {
        expect(step.id.trim().length, `${lab.id}: step.id vide`).toBeGreaterThan(0);
        expect(step.label.fr.trim().length, `${lab.id}/${step.id}: label.fr vide`).toBeGreaterThan(0);
        expect(step.label.ar.trim().length, `${lab.id}/${step.id}: label.ar vide`).toBeGreaterThan(0);
        expect(typeof step.check).toBe('function');

        expect(typeof step.check(defaultParams, emptySet, emptySet)).toBe('boolean');
        expect(typeof step.check(defaultParams, allKeys, extremeSet)).toBe('boolean');
      }
    });

    it(`[${lab.id}] evaluateCoachingToast ne plante jamais et renvoie des toasts bilingues valides aux extrêmes`, () => {
      const baseParams = getDefaultParams(lab);

      for (const p of lab.params) {
        if (p.type === 'select' && p.options) {
          for (const opt of p.options) {
            const toast = evaluateCoachingToast(
              lab,
              p.key,
              opt.value,
              { ...baseParams, [p.key]: opt.value }
            );
            if (toast) {
              assertValidToast(toast, `${lab.id}.${p.key}=${opt.value}`);
            }
          }
        } else if (p.max > p.min) {
          const lowToast = evaluateCoachingToast(
            lab,
            p.key,
            p.min,
            { ...baseParams, [p.key]: p.min }
          );
          assertValidToast(lowToast, `${lab.id}.${p.key}=min(${p.min})`);

          const highToast = evaluateCoachingToast(
            lab,
            p.key,
            p.max,
            { ...baseParams, [p.key]: p.max }
          );
          assertValidToast(highToast, `${lab.id}.${p.key}=max(${p.max})`);

          const defToast = evaluateCoachingToast(lab, p.key, p.defaultValue, baseParams);
          if (defToast) {
            assertValidToast(defToast, `${lab.id}.${p.key}=default`);
          }
        }
      }
    });
  }
});

describe('Pedagogical Coach — Règles physiques clés', () => {
  it('détecte solidification (0 °C) et ébullition (100 °C) dans states-of-matter', () => {
    const lab = ALL_LABS.find((l) => l.id === 'states-of-matter')!;
    const freeze = evaluateCoachingToast(lab, 'temp', 0, { temp: 0 });
    assertValidToast(freeze, 'states-of-matter freeze');
    expect(freeze!.kind).toBe('discovery');

    const boil = evaluateCoachingToast(lab, 'temp', 100, { temp: 100 });
    assertValidToast(boil, 'states-of-matter boil');
    expect(boil!.kind).toBe('discovery');
  });

  it('détecte l’angle optimal 45° dans projectile', () => {
    const lab = ALL_LABS.find((l) => l.id === 'projectile')!;
    const params = { ...getDefaultParams(lab), alpha: 45 };
    const toast = evaluateCoachingToast(lab, 'alpha', 45, params);
    assertValidToast(toast, 'projectile 45°');
    expect(toast!.kind).toBe('discovery');
  });

  it('détecte travail nul (90°) et travail résistant (> 95°) dans work-power-force', () => {
    const lab = ALL_LABS.find((l) => l.id === 'work-power-force')!;
    const base = getDefaultParams(lab);
    const zeroWork = evaluateCoachingToast(lab, 'angle', 90, { ...base, angle: 90 });
    assertValidToast(zeroWork, 'work-power-force 90°');
    expect(zeroWork!.kind).toBe('discovery');

    const resistWork = evaluateCoachingToast(lab, 'angle', 120, { ...base, angle: 120 });
    assertValidToast(resistWork, 'work-power-force 120°');
    expect(resistWork!.kind).toBe('warn');
  });

  it('détecte les options critiques (vide, cuivre, fuite terre, réfrigérant coupé, amortissement nul)', () => {
    const soundLab = ALL_LABS.find((l) => l.id === 'sound-propagation-media')!;
    const vacuumToast = evaluateCoachingToast(soundLab, 'medium', 0, {
      ...getDefaultParams(soundLab),
      medium: 0,
    });
    assertValidToast(vacuumToast, 'sound vacuum');
    expect(vacuumToast!.kind).toBe('discovery');

    const acidLab = ALL_LABS.find((l) => l.id === 'acid-metal-reaction')!;
    const cuToast = evaluateCoachingToast(acidLab, 'metal', 3, {
      ...getDefaultParams(acidLab),
      metal: 3,
    });
    assertValidToast(cuToast, 'acid copper');
    expect(cuToast!.kind).toBe('discovery');

    const panelLab = ALL_LABS.find((l) => l.id === 'home-electrical-panel')!;
    const earthToast = evaluateCoachingToast(panelLab, 'earthFault', 1, {
      ...getDefaultParams(panelLab),
      earthFault: 1,
    });
    assertValidToast(earthToast, 'panel earthFault');
    expect(earthToast!.kind).toBe('warn');

    const hydroLab = ALL_LABS.find((l) => l.id === 'extraction-hydrodistillation')!;
    const coolToast = evaluateCoachingToast(hydroLab, 'coolingWater', 0, {
      ...getDefaultParams(hydroLab),
      coolingWater: 0,
    });
    assertValidToast(coolToast, 'hydro cooling off');
    expect(coolToast!.kind).toBe('warn');

    const oscLab = ALL_LABS.find((l) => l.id === 'oscillation-energy-diagram')!;
    const idealToast = evaluateCoachingToast(oscLab, 'damping', 0, {
      ...getDefaultParams(oscLab),
      damping: 0,
    });
    assertValidToast(idealToast, 'oscillation damping 0');
    expect(idealToast!.kind).toBe('discovery');
  });
});
