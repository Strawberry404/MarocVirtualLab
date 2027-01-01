import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import katex from 'katex';
import {
  FLASHCARD_DOMAINS,
  FLASHCARD_LEVELS,
  STUDY_FLASHCARDS,
} from '../data/flashcardsData';
import { FlashcardsModal } from '../components/FlashcardsModal';
import { toScientificLatex } from '../components/MathFormula';
import { ALL_LABS } from '../labs';

describe('Spaced-Repetition Active Recall Flashcards', () => {
  const labsById = new Map(ALL_LABS.map((lab) => [lab.id, lab]));

  it('contains >= 60 unique flashcards covering all 6 levels and all 6 domains', () => {
    expect(STUDY_FLASHCARDS.length).toBeGreaterThanOrEqual(60);

    const ids = new Set<string>();
    const levelCounts = new Map<string, number>();
    const domainCounts = new Map<string, number>();

    for (const card of STUDY_FLASHCARDS) {
      expect(ids.has(card.id), `Duplicate flashcard id "${card.id}"`).toBe(false);
      ids.add(card.id);

      expect(FLASHCARD_LEVELS).toContain(card.level);
      expect(FLASHCARD_DOMAINS).toContain(card.domain);

      levelCounts.set(card.level, (levelCounts.get(card.level) ?? 0) + 1);
      domainCounts.set(card.domain, (domainCounts.get(card.domain) ?? 0) + 1);
    }

    for (const level of FLASHCARD_LEVELS) {
      expect(levelCounts.get(level) ?? 0, `Missing cards for level ${level}`).toBeGreaterThan(0);
    }
    for (const domain of FLASHCARD_DOMAINS) {
      expect(domainCounts.get(domain) ?? 0, `Missing cards for domain ${domain}`).toBeGreaterThan(0);
    }

    // Verify expected Moroccan curriculum distribution
    expect(levelCounts.get('1AC')).toBe(6);
    expect(levelCounts.get('2AC')).toBe(6);
    expect(levelCounts.get('3AC')).toBe(12);
    expect(levelCounts.get('TC')).toBe(10);
    expect(levelCounts.get('1BAC')).toBe(12);
    expect(levelCounts.get('2BAC')).toBe(14);
  });

  it('links every flashcard to a valid labId in ALL_LABS', () => {
    for (const card of STUDY_FLASHCARDS) {
      expect(
        labsById.has(card.linkedLabId),
        `Flashcard "${card.id}" references unknown linkedLabId "${card.linkedLabId}"`
      ).toBe(true);
    }
  });

  it('has non-empty FR and AR question, answer, and optional tip on every card', () => {
    for (const card of STUDY_FLASHCARDS) {
      expect(card.question.fr.trim().length, `Empty FR question for "${card.id}"`).toBeGreaterThan(0);
      expect(card.question.ar.trim().length, `Empty AR question for "${card.id}"`).toBeGreaterThan(0);
      expect(card.answer.fr.trim().length, `Empty FR answer for "${card.id}"`).toBeGreaterThan(0);
      expect(card.answer.ar.trim().length, `Empty AR answer for "${card.id}"`).toBeGreaterThan(0);
      if (card.tip) {
        expect(card.tip.fr.trim().length, `Empty FR tip for "${card.id}"`).toBeGreaterThan(0);
        expect(card.tip.ar.trim().length, `Empty AR tip for "${card.id}"`).toBeGreaterThan(0);
      }
    }
  });

  it('renders every flashcard formula cleanly with KaTeX (throwOnError: true)', () => {
    const failures: { id: string; formula: string; latex: string; err: string }[] = [];

    for (const card of STUDY_FLASHCARDS) {
      if (!card.formula) continue;
      const latex = toScientificLatex(card.formula);
      try {
        katex.renderToString(latex, { throwOnError: true, strict: false });
      } catch (err) {
        failures.push({
          id: card.id,
          formula: card.formula,
          latex,
          err: err instanceof Error ? err.message : String(err),
        });
      }
    }

    if (failures.length > 0) {
      throw new Error(
        `${failures.length} KaTeX formula failures:\n` +
          failures.map((f) => `${f.id} | ${f.formula} => ${f.latex} | ${f.err}`).join('\n')
      );
    }
  });

  it('renders FlashcardsModal via SSR in both FR (LTR) and AR (RTL) without error', () => {
    const htmlFr = renderToStaticMarkup(
      createElement(FlashcardsModal, {
        lang: 'fr',
        onClose: () => {},
        onOpenLab: () => {},
      })
    );
    expect(htmlFr).toContain('dir="ltr"');
    expect(htmlFr).toContain('Flashcards de Révision Active');
    expect(htmlFr).toContain('À revoir uniquement');
    expect(htmlFr).toContain('Je maîtrise');
    expect(htmlFr).toContain('0 / 60 maîtrisées');

    const htmlAr = renderToStaticMarkup(
      createElement(FlashcardsModal, {
        lang: 'ar',
        initialLevel: '2BAC',
        onClose: () => {},
        onOpenLab: () => {},
      })
    );
    expect(htmlAr).toContain('dir="rtl"');
    expect(htmlAr).toContain('بطاقات المراجعة النشطة');
    expect(htmlAr).toContain('للمراجعة فقط');
    expect(htmlAr).toContain('0 / 14 متقنة');
  });
});
