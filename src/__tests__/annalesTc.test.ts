import { describe, expect, it } from 'vitest';
import katex from 'katex';
import { BAC_ANNALES_PROBLEMS } from '../data/bacAnnalesData';
import { ANNALES_1BAC_PROBLEMS } from '../data/annales1BacData';
import { REGIONAL_3AC_PROBLEMS } from '../data/regionalAnnales3ACData';
import {
  ANNALES_TC_PROBLEMS,
  DOMAINS_TC,
  STREAMS_TC,
} from '../data/annalesTcData';
import { buildPrintableExamHtml } from '../components/BacAnnalesModal';
import { ALL_LABS } from '../labs';
import { tokenizeMathText, toScientificLatex } from '../components/MathFormula';

describe('Moroccan Tronc Commun (TC — TCS & TCT) Devoirs Surveillés Annales (annalesTcData)', () => {
  const labsById = new Map(ALL_LABS.map((lab) => [lab.id, lab]));

  it('contains 8 unique TC problems covering all 3 pillars (Mécanique 3, Électricité 2, Chimie 3) and brings total official exams to 38 with no ID clashes', () => {
    expect(ANNALES_TC_PROBLEMS.length).toBe(8);
    expect(
      BAC_ANNALES_PROBLEMS.length +
        ANNALES_1BAC_PROBLEMS.length +
        ANNALES_TC_PROBLEMS.length +
        REGIONAL_3AC_PROBLEMS.length
    ).toBe(38);

    const idsTc = new Set(ANNALES_TC_PROBLEMS.map((p) => p.id));
    expect(idsTc.size).toBe(8);

    const bacIds = new Set(BAC_ANNALES_PROBLEMS.map((p) => p.id));
    const oneBacIds = new Set(ANNALES_1BAC_PROBLEMS.map((p) => p.id));
    const regIds = new Set(REGIONAL_3AC_PROBLEMS.map((p) => p.id));
    for (const id of idsTc) {
      expect(bacIds.has(id), `ID "${id}" collides with BAC_ANNALES_PROBLEMS`).toBe(false);
      expect(oneBacIds.has(id), `ID "${id}" collides with ANNALES_1BAC_PROBLEMS`).toBe(false);
      expect(regIds.has(id), `ID "${id}" collides with REGIONAL_3AC_PROBLEMS`).toBe(false);
    }

    for (const stream of STREAMS_TC) {
      const count = ANNALES_TC_PROBLEMS.filter((p) => p.streams.includes(stream)).length;
      expect(count, `Stream "${stream}" should have TC exams`).toBeGreaterThan(0);
    }

    for (const dom of DOMAINS_TC) {
      const count = ANNALES_TC_PROBLEMS.filter((p) => p.domain === dom).length;
      expect(count, `Domain "${dom}" should have at least 1 TC exam`).toBeGreaterThanOrEqual(1);
    }

    expect(ANNALES_TC_PROBLEMS.filter((p) => p.domain === 'Mécanique').length).toBe(3);
    expect(ANNALES_TC_PROBLEMS.filter((p) => p.domain === 'Électricité').length).toBe(2);
    expect(ANNALES_TC_PROBLEMS.filter((p) => p.domain === 'Chimie').length).toBe(3);
  });

  it('links every TC problem to a real distinct TC lab in ALL_LABS with valid within-bounds linkedLabPreset parameters', () => {
    const usedLabs = new Set<string>();

    for (const problem of ANNALES_TC_PROBLEMS) {
      const lab = labsById.get(problem.linkedLabId);
      expect(
        lab,
        `Problem "${problem.id}" references unknown linkedLabId "${problem.linkedLabId}"`
      ).toBeDefined();

      if (lab) {
        usedLabs.add(lab.id);
        expect(
          lab.levels.includes('TC'),
          `Lab "${lab.id}" linked by "${problem.id}" does not include level 'TC'`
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

    expect(usedLabs.size).toBe(8);
  });

  it('has coherent years (2022–2025), 5–7 pt bareme totals, 4 questions per exam, and full FR & AR bilingual text', () => {
    for (const problem of ANNALES_TC_PROBLEMS) {
      expect(problem.year).toBeGreaterThanOrEqual(2022);
      expect(problem.year).toBeLessThanOrEqual(2025);
      expect(problem.durationMin).toBeGreaterThanOrEqual(30);
      expect(problem.points).toBeGreaterThanOrEqual(5);
      expect(problem.points).toBeLessThanOrEqual(7);
      expect(['S1', 'S2']).toContain(problem.semester);
      expect(problem.levelTag).toBe('TC');

      expect(problem.title.fr.trim().length).toBeGreaterThan(0);
      expect(problem.title.ar.trim().length).toBeGreaterThan(0);
      expect(problem.context.fr.trim().length).toBeGreaterThan(0);
      expect(problem.context.ar.trim().length).toBeGreaterThan(0);

      expect(problem.questions.length).toBe(4);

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

  it('renders EVERY TC question formula cleanly with KaTeX throwOnError: true', () => {
    const failures: { problemId: string; qId: string; formula: string; latex: string; err: string }[] = [];

    for (const problem of ANNALES_TC_PROBLEMS) {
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

    for (const p of ANNALES_TC_PROBLEMS) {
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

  it('generates clean printable MEN exam HTML for TC with and without solutions in FR and AR', () => {
    const sample = ANNALES_TC_PROBLEMS[0];

    const studentFr = buildPrintableExamHtml(sample, 'TC', 'fr', false, false);
    expect(studentFr).toContain('Tronc Commun TC');
    expect(studentFr).toContain('FEUILLE ÉLÈVE');
    expect(studentFr).toContain('class="answer-lines"');
    expect(studentFr).not.toContain('class="solution-box"');

    const teacherFr = buildPrintableExamHtml(sample, 'TC', 'fr', true, false);
    expect(teacherFr).toContain('CORRIGÉ DÉTAILLÉ');
    expect(teacherFr).toContain('class="solution-box"');
    expect(teacherFr).not.toContain('class="answer-lines"');
    expect(teacherFr).toContain('katex');

    const teacherAr = buildPrintableExamHtml(sample, 'TC', 'ar', true, false);
    expect(teacherAr).toContain('dir="rtl"');
    expect(teacherAr).toContain('للجذع المشترك');
    expect(teacherAr).toContain('class="solution-box"');
  });
});
