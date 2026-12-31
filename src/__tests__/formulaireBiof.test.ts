import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import katex from 'katex';
import {
  BIOF_GLOSSARY_TERMS,
  FORMULAIRE_DOMAINS,
  OFFICIAL_FORMULAS,
  PHYSICAL_CONSTANTS,
  SI_PREFIXES,
} from '../data/formulaireBiofData';
import {
  buildPrintableFormulaireHtml,
  FormulaireBiofModal,
} from '../components/FormulaireBiofModal';
import { toScientificLatex } from '../components/MathFormula';
import { ALL_LABS } from '../labs';

describe('Moroccan BIOF Formulaire SI & Bilingual Glossary', () => {
  const labsById = new Map(ALL_LABS.map((lab) => [lab.id, lab]));

  it('contains >= 80 bilingual BIOF glossary terms with unique IDs and non-empty FR/AR', () => {
    expect(BIOF_GLOSSARY_TERMS.length).toBeGreaterThanOrEqual(80);

    const ids = new Set<string>();
    const domainSet = new Set<string>();

    for (const term of BIOF_GLOSSARY_TERMS) {
      expect(ids.has(term.id), `Duplicate glossary term id "${term.id}"`).toBe(false);
      ids.add(term.id);

      expect(term.fr.trim().length, `Empty FR label for "${term.id}"`).toBeGreaterThan(0);
      expect(term.ar.trim().length, `Empty AR label for "${term.id}"`).toBeGreaterThan(0);
      expect(term.definition.fr.trim().length, `Empty FR definition for "${term.id}"`).toBeGreaterThan(0);
      expect(term.definition.ar.trim().length, `Empty AR definition for "${term.id}"`).toBeGreaterThan(0);
      expect(term.level.trim().length, `Empty level for "${term.id}"`).toBeGreaterThan(0);
      expect(FORMULAIRE_DOMAINS).toContain(term.domain);
      domainSet.add(term.domain);
    }

    for (const domain of FORMULAIRE_DOMAINS) {
      expect(domainSet.has(domain), `Missing glossary terms for domain "${domain}"`).toBe(true);
    }
  });

  it('contains >= 40 official MEN SI formulas covering all 6 domains with valid KaTeX and valid linkedLabId', () => {
    expect(OFFICIAL_FORMULAS.length).toBeGreaterThanOrEqual(40);

    const ids = new Set<string>();
    const domainSet = new Set<string>();
    const katexFailures: { id: string; formula: string; latex: string; err: string }[] = [];

    for (const f of OFFICIAL_FORMULAS) {
      expect(ids.has(f.id), `Duplicate formula id "${f.id}"`).toBe(false);
      ids.add(f.id);

      expect(f.name.fr.trim().length).toBeGreaterThan(0);
      expect(f.name.ar.trim().length).toBeGreaterThan(0);
      expect(f.units.trim().length).toBeGreaterThan(0);
      expect(f.level.trim().length).toBeGreaterThan(0);
      expect(FORMULAIRE_DOMAINS).toContain(f.domain);
      domainSet.add(f.domain);

      if (f.linkedLabId) {
        expect(
          labsById.has(f.linkedLabId),
          `Formula "${f.id}" references unknown linkedLabId "${f.linkedLabId}"`
        ).toBe(true);
      }

      const latex = toScientificLatex(f.formula);
      try {
        katex.renderToString(latex, { throwOnError: true, strict: false });
      } catch (err) {
        katexFailures.push({
          id: f.id,
          formula: f.formula,
          latex,
          err: err instanceof Error ? err.message : String(err),
        });
      }
    }

    for (const domain of FORMULAIRE_DOMAINS) {
      expect(domainSet.has(domain), `Missing formulas for domain "${domain}"`).toBe(true);
    }

    if (katexFailures.length > 0) {
      throw new Error(
        `${katexFailures.length} KaTeX formula failures:\n` +
          katexFailures
            .map((f) => `${f.id} | ${f.formula} => ${f.latex} | ${f.err}`)
            .join('\n')
      );
    }
  });

  it('contains exactly 12 official physical constants and 9 SI prefixes', () => {
    expect(PHYSICAL_CONSTANTS).toHaveLength(12);
    expect(SI_PREFIXES).toHaveLength(9);

    const constIds = new Set<string>();
    for (const c of PHYSICAL_CONSTANTS) {
      expect(constIds.has(c.id)).toBe(false);
      constIds.add(c.id);
      expect(c.name.fr.trim().length).toBeGreaterThan(0);
      expect(c.name.ar.trim().length).toBeGreaterThan(0);
      expect(c.value.trim().length).toBeGreaterThan(0);
      expect(c.unit.trim().length).toBeGreaterThan(0);
      expect(() =>
        katex.renderToString(toScientificLatex(c.latexSymbol), { throwOnError: true, strict: false })
      ).not.toThrow();
    }

    expect(SI_PREFIXES.map((p) => p.symbol)).toEqual(['G', 'M', 'k', 'd', 'c', 'm', 'µ', 'n', 'p']);
  });

  it('renders FormulaireBiofModal via SSR in both FR (LTR) and AR (RTL) without error', () => {
    const htmlFr = renderToStaticMarkup(
      createElement(FormulaireBiofModal, {
        lang: 'fr',
        onClose: () => {},
        onOpenLab: () => {},
      })
    );
    expect(htmlFr).toContain('dir="ltr"');
    expect(htmlFr).toContain('Formulaire SI &amp; Glossaire BIOF');
    expect(htmlFr).toContain('Imprimer le Formulaire (PDF)');
    expect(htmlFr).toContain('katex');

    const htmlAr = renderToStaticMarkup(
      createElement(FormulaireBiofModal, {
        lang: 'ar',
        onClose: () => {},
        onOpenLab: () => {},
      })
    );
    expect(htmlAr).toContain('dir="rtl"');
    expect(htmlAr).toContain('استمارة العلاقات SI ومعجم المصطلحات BIOF');
    expect(htmlAr).toContain('طباعة الاستمارة (PDF)');
    expect(htmlAr).toContain('katex');
  });

  it('builds valid printable A4 HTML cheat-sheets in FR and AR', () => {
    const printFr = buildPrintableFormulaireHtml('fr', false);
    expect(printFr).toContain('lang="fr" dir="ltr"');
    expect(printFr).toContain('Formulaire Officiel SI');
    expect(printFr).toContain('katex');

    const printAr = buildPrintableFormulaireHtml('ar', false);
    expect(printAr).toContain('lang="ar" dir="rtl"');
    expect(printAr).toContain('الاستمارة الرسمية للعلاقات الفيزيائية والكيميائية');
    expect(printAr).toContain('katex');
  });
});
