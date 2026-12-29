import { describe, expect, it } from 'vitest';
import { evaluateLatex, formatResult } from '../utils/calculator';

const calc = (latex: string, ans = 0) => {
  const value = evaluateLatex(latex, ans);
  return value === null ? 'Err' : formatResult(value);
};

describe('Calculatrice scientifique', () => {
  it.each([
    // Trigonométrie (degrés)
    ['\\sin\\left(30\\right)', '0.5'],
    ['\\sin(15+15)', '0.5'],
    ['\\sin30', '0.5'],
    ['\\cos\\left(-90\\right)', '0'],
    ['\\sin(180)', '0'],
    ['\\tan(45)', '1'],
    ['\\sin^{-1}\\left(0.5\\right)', '30'],
    ['\\tan^{-1}(1)', '45'],
    ['\\arccos(0)', '90'],
    ['\\sin^2(30)+\\cos^{2}(30)', '1'],
    ['\\sin(30)^2', '0.25'],
    // Logarithmes et exponentielles
    ['\\ln\\left(2\\right)', '0.6931472'],
    ['\\ln(\\exponentialE^{3})', '3'],
    ['\\log\\left(100\\right)', '2'],
    ['\\log_{2}\\left(8\\right)', '3'],
    ['\\log_28', '3'],
    ['\\log_{10}(1000)', '3'],
    ['\\exponentialE^{2}', '7.389056'],
    ['e^2', '7.389056'],
    ['10^{-2}', '0.01'],
    // Fractions, puissances, racines, valeur absolue
    ['\\frac{12}{220}', '0.05454545'],
    ['\\frac12', '0.5'],
    ['\\frac{1}{\\frac{1}{100}+\\frac{1}{200}}', '66.66667'],
    ['2^{3^2}', '512'],
    ['2^{23}', '8.388608e6'],
    ['-2^2', '-4'],
    ['\\left(-2\\right)^2', '4'],
    ['\\sqrt9', '3'],
    ['\\sqrt{3^2+4^2}', '5'],
    ['\\sqrt[3]{-8}', '-2'],
    ['2\\pi\\sqrt{\\frac{1}{g}}', '2.006067'],
    ['\\left|3-5\\right|', '2'],
    // Opérations, produit implicite, constantes
    ['2+3\\times4', '14'],
    ['10-4-3', '3'],
    ['100\\div10\\div2', '5'],
    ['2\\times-3', '-6'],
    ['2(3)(4)', '24'],
    ['3\\sin(30)', '1.5'],
    ['2g', '19.62'],
    ['2\\times9,81', '19.62'],
    ['2\\times9{,}81', '19.62'],
    ['\\frac{1}{\\mu_0}', '795774.7'],
    ['0.1+0.2-0.3', '0'],
    ['c', '3e8'],
    ['3e8', '3e8'],
    ['1.6\\times10^{-19}', '1.6e-19'],
  ])('%s = %s', (latex, expected) => {
    expect(calc(latex)).toBe(expected);
  });

  it('réutilise le dernier résultat (Ans)', () => {
    expect(calc('2\\mathrm{ans}+1', 5)).toBe('11');
  });

  it.each([
    '',
    '\\frac{1}{0}',
    '\\tan(90)',
    '\\sqrt{-1}',
    '\\ln(0)',
    '\\log_1(5)',
    '\\sin^{-1}(2)',
    '2+',
    '(2',
    '2)',
    '1.2.3',
    '2^10',
    '\\pi2',
    '\\frac{1}{\\placeholder{}}',
    'x+1',
    '\\foo(1)',
    'constructor(1)',
  ])('%s → Err', (latex) => {
    expect(calc(latex)).toBe('Err');
  });
});
