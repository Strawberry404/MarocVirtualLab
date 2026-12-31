import { describe, expect, it } from 'vitest';
import katex from 'katex';
import {
  BAC_ANNALES_PROBLEMS,
  BAC_DOMAINS,
  BAC_STREAMS,
} from '../data/bacAnnalesData';
import { ALL_LABS } from '../labs';
import { tokenizeMathText, toScientificLatex } from '../components/MathFormula';

describe('Moroccan 2BAC National Exam Annales (bacAnnalesData)', () => {
  const labsById = new Map(ALL_LABS.map((lab) => [lab.id, lab]));

  it('contains at least 12 unique problems covering PC, SVT, SM and all 5 official 2BAC domains', () => {
    expect(BAC_ANNALES_PROBLEMS.length).toBeGreaterThanOrEqual(12);

    const ids = new Set(BAC_ANNALES_PROBLEMS.map((p) => p.id));
    expect(ids.size).toBe(BAC_ANNALES_PROBLEMS.length);

    for (const stream of BAC_STREAMS) {
      const matching = BAC_ANNALES_PROBLEMS.filter((p) => p.streams.includes(stream));
      expect(matching.length).toBeGreaterThan(0);
    }

    for (const domain of BAC_DOMAINS) {
      const matching = BAC_ANNALES_PROBLEMS.filter((p) => p.domain === domain);
      expect(matching.length).toBeGreaterThan(0);
    }

    const sessions = new Set(BAC_ANNALES_PROBLEMS.map((p) => p.session));
    expect(sessions.has('normale')).toBe(true);
    expect(sessions.has('rattrapage')).toBe(true);
  });

  it('links every problem to a real lab in ALL_LABS and valid within-bounds linkedLabPreset parameters', () => {
    for (const problem of BAC_ANNALES_PROBLEMS) {
      const lab = labsById.get(problem.linkedLabId);
      expect(
        lab,
        `Problem "${problem.id}" references unknown linkedLabId "${problem.linkedLabId}"`
      ).toBeDefined();

      if (problem.linkedLabPreset && lab) {
        const paramByKey = new Map(lab.params.map((p) => [p.key, p]));
        for (const [key, val] of Object.entries(problem.linkedLabPreset)) {
          const def = paramByKey.get(key);
          expect(
            def,
            `Problem "${problem.id}" preset key "${key}" does not exist in lab "${lab.id}"`
          ).toBeDefined();

          if (def) {
            expect(
              val,
              `Problem "${problem.id}" preset "${key}"=${val} < min ${def.min} in lab "${lab.id}"`
            ).toBeGreaterThanOrEqual(def.min);
            expect(
              val,
              `Problem "${problem.id}" preset "${key}"=${val} > max ${def.max} in lab "${lab.id}"`
            ).toBeLessThanOrEqual(def.max);
          }
        }
      }
    }
  });

  it('has coherent question counts, bareme totals, years, durations, and full FR & AR bilingual text', () => {
    for (const problem of BAC_ANNALES_PROBLEMS) {
      expect(problem.year).toBeGreaterThanOrEqual(2020);
      expect(problem.year).toBeLessThanOrEqual(2026);
      expect(problem.durationMin).toBeGreaterThanOrEqual(20);
      expect(problem.points).toBeGreaterThan(0);

      expect(problem.title.fr.trim().length).toBeGreaterThan(0);
      expect(problem.title.ar.trim().length).toBeGreaterThan(0);
      expect(problem.context.fr.trim().length).toBeGreaterThan(0);
      expect(problem.context.ar.trim().length).toBeGreaterThan(0);

      expect(problem.questions.length).toBeGreaterThanOrEqual(3);
      expect(problem.questions.length).toBeLessThanOrEqual(5);

      const sumPts = problem.questions.reduce((acc, q) => acc + q.points, 0);
      expect(sumPts).toBeCloseTo(problem.points, 5);

      for (const q of problem.questions) {
        expect(q.points).toBeGreaterThan(0);
        expect(q.prompt.fr.trim().length).toBeGreaterThan(0);
        expect(q.prompt.ar.trim().length).toBeGreaterThan(0);
        expect(q.hint.fr.trim().length).toBeGreaterThan(0);
        expect(q.hint.ar.trim().length).toBeGreaterThan(0);
        expect(q.formula.trim().length).toBeGreaterThan(0);
        expect(q.solution.fr.trim().length).toBeGreaterThan(0);
        expect(q.solution.ar.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it('renders EVERY question formula cleanly with KaTeX throwOnError: true', () => {
    const failures: { problemId: string; qId: string; formula: string; latex: string; err: string }[] = [];

    for (const problem of BAC_ANNALES_PROBLEMS) {
      for (const q of problem.questions) {
        const latex = toScientificLatex(q.formula);
        try {
          katex.renderToString(latex, { throwOnError: true, strict: false });
        } catch (err) {
          failures.push({
            problemId: problem.id,
            qId: q.id,
            formula: q.formula,
            latex,
            err: err instanceof Error ? err.message : String(err),
          });
        }
      }
    }

    if (failures.length > 0) {
      throw new Error(
        `${failures.length} KaTeX formula failures:\n` +
          failures
            .map((f) => `${f.problemId}/${f.qId} | ${f.formula} => ${f.latex} | ${f.err}`)
            .join('\n')
      );
    }
  });

  it('renders EVERY inline math token in FR & AR context, prompts, hints, and solutions with KaTeX throwOnError: true', () => {
    const failures: { loc: string; token: string; latex: string; err: string }[] = [];

    const checkText = (loc: string, text: string) => {
      const segments = tokenizeMathText(text);
      for (const seg of segments) {
        if (seg.type !== 'math') continue;
        const latex = toScientificLatex(seg.value);
        try {
          katex.renderToString(latex, { throwOnError: true, strict: false });
        } catch (err) {
          failures.push({
            loc,
            token: seg.value,
            latex,
            err: err instanceof Error ? err.message : String(err),
          });
        }
      }
    };

    for (const p of BAC_ANNALES_PROBLEMS) {
      checkText(`${p.id}.context.fr`, p.context.fr);
      checkText(`${p.id}.context.ar`, p.context.ar);
      for (const q of p.questions) {
        checkText(`${p.id}.${q.id}.prompt.fr`, q.prompt.fr);
        checkText(`${p.id}.${q.id}.prompt.ar`, q.prompt.ar);
        checkText(`${p.id}.${q.id}.hint.fr`, q.hint.fr);
        checkText(`${p.id}.${q.id}.hint.ar`, q.hint.ar);
        checkText(`${p.id}.${q.id}.solution.fr`, q.solution.fr);
        checkText(`${p.id}.${q.id}.solution.ar`, q.solution.ar);
      }
    }

    if (failures.length > 0) {
      throw new Error(
        `${failures.length} inline KaTeX failures:\n` +
          failures.map((f) => `${f.loc} | "${f.token}" => "${f.latex}" | ${f.err}`).join('\n')
      );
    }
  });
});
