import { describe, expect, it } from 'vitest';
import katex from 'katex';
import { BAC_ANNALES_PROBLEMS } from '../data/bacAnnalesData';
import {
  REGIONAL_3AC_DOMAINS,
  REGIONAL_3AC_PROBLEMS,
} from '../data/regionalAnnales3ACData';
import { buildPrintableExamHtml } from '../components/BacAnnalesModal';
import { ALL_LABS } from '../labs';
import { tokenizeMathText, toScientificLatex } from '../components/MathFormula';

describe('Moroccan 3AC Regional Exam Annales (regionalAnnales3ACData)', () => {
  const labsById = new Map(ALL_LABS.map((lab) => [lab.id, lab]));

  it('contains 10 unique 3AC problems covering Chimie (3), Mécanique (4), and Électricité (3), without ID clashes with 2BAC', () => {
    expect(REGIONAL_3AC_PROBLEMS.length).toBe(10);
    expect(BAC_ANNALES_PROBLEMS.length + REGIONAL_3AC_PROBLEMS.length).toBeGreaterThanOrEqual(22);

    const regIds = new Set(REGIONAL_3AC_PROBLEMS.map((p) => p.id));
    expect(regIds.size).toBe(10);

    const bacIds = new Set(BAC_ANNALES_PROBLEMS.map((p) => p.id));
    for (const id of regIds) {
      expect(bacIds.has(id), `ID "${id}" collides with BAC_ANNALES_PROBLEMS`).toBe(false);
    }

    for (const dom of REGIONAL_3AC_DOMAINS) {
      const count = REGIONAL_3AC_PROBLEMS.filter((p) => p.domain === dom).length;
      expect(count, `Domain "${dom}" should have at least 3 3AC exams`).toBeGreaterThanOrEqual(3);
    }

    expect(REGIONAL_3AC_PROBLEMS.filter((p) => p.domain === 'Chimie').length).toBe(3);
    expect(REGIONAL_3AC_PROBLEMS.filter((p) => p.domain === 'Mécanique').length).toBe(4);
    expect(REGIONAL_3AC_PROBLEMS.filter((p) => p.domain === 'Électricité').length).toBe(3);

    for (const p of REGIONAL_3AC_PROBLEMS) {
      expect(p.streams).toEqual(['3AC']);
      expect(p.region.fr.trim().length).toBeGreaterThan(0);
      expect(p.region.ar.trim().length).toBeGreaterThan(0);
    }
  });

  it('links every 3AC problem to a real 3AC lab in ALL_LABS with valid within-bounds linkedLabPreset parameters', () => {
    const usedLabs = new Set<string>();

    for (const problem of REGIONAL_3AC_PROBLEMS) {
      const lab = labsById.get(problem.linkedLabId);
      expect(
        lab,
        `Problem "${problem.id}" references unknown linkedLabId "${problem.linkedLabId}"`
      ).toBeDefined();

      if (lab) {
        usedLabs.add(lab.id);
        expect(
          lab.levels.includes('3AC'),
          `Lab "${lab.id}" linked by "${problem.id}" does not include level '3AC'`
        ).toBe(true);
      }

      expect(
        problem.linkedLabPreset,
        `Problem "${problem.id}" must define linkedLabPreset`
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

            if (def.type === 'select' && def.options) {
              const validValues = def.options.map((o) => o.value);
              expect(
                validValues,
                `Problem "${problem.id}" select preset "${key}"=${val} not in options [${validValues.join(', ')}]`
              ).toContain(val);
            }
          }
        }
      }
    }

    // All 10 regional problems cover 10 distinct 3AC labs
    expect(usedLabs.size).toBe(10);
  });

  it('has coherent years (2021–2025), 4–8 pt bareme totals, 3–4 questions, and complete FR & AR bilingual text', () => {
    for (const problem of REGIONAL_3AC_PROBLEMS) {
      expect(problem.year).toBeGreaterThanOrEqual(2021);
      expect(problem.year).toBeLessThanOrEqual(2025);
      expect(problem.durationMin).toBeGreaterThanOrEqual(25);
      expect(problem.points).toBeGreaterThanOrEqual(4);
      expect(problem.points).toBeLessThanOrEqual(8);

      expect(problem.title.fr.trim().length).toBeGreaterThan(0);
      expect(problem.title.ar.trim().length).toBeGreaterThan(0);
      expect(problem.context.fr.trim().length).toBeGreaterThan(0);
      expect(problem.context.ar.trim().length).toBeGreaterThan(0);

      expect(problem.questions.length).toBeGreaterThanOrEqual(3);
      expect(problem.questions.length).toBeLessThanOrEqual(4);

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

  it('renders EVERY 3AC question formula cleanly with KaTeX throwOnError: true', () => {
    const failures: { problemId: string; qId: string; formula: string; latex: string; err: string }[] = [];

    for (const problem of REGIONAL_3AC_PROBLEMS) {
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

    for (const p of REGIONAL_3AC_PROBLEMS) {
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

  it('generates clean printable MEN exam HTML with and without solutions for both FR and AR', () => {
    const sample = REGIONAL_3AC_PROBLEMS[0];

    const studentFr = buildPrintableExamHtml(sample, '3AC', 'fr', false, false);
    expect(studentFr).toContain('Examen Régional Normalisé 3AC');
    expect(studentFr).toContain('FEUILLE ÉLÈVE');
    expect(studentFr).toContain('class="answer-lines"');
    expect(studentFr).not.toContain('class="solution-box"');

    const teacherFr = buildPrintableExamHtml(sample, '3AC', 'fr', true, false);
    expect(teacherFr).toContain('CORRIGÉ DÉTAILLÉ');
    expect(teacherFr).toContain('class="solution-box"');
    expect(teacherFr).not.toContain('class="answer-lines"');
    expect(teacherFr).toContain('katex');

    const teacherAr = buildPrintableExamHtml(sample, '3AC', 'ar', true, false);
    expect(teacherAr).toContain('dir="rtl"');
    expect(teacherAr).toContain('الامتحان الجهوي الموحد');
    expect(teacherAr).toContain('class="solution-box"');
  });
});
