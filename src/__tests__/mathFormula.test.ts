import { describe, expect, it } from 'vitest';
import katex from 'katex';
import { ALL_LABS } from '../labs';
import { isLikelyFormula, toScientificLatex } from '../components/MathFormula';

describe('toScientificLatex', () => {
  it('passes through already-LaTeX strings gracefully', () => {
    const raw = '\\vec{F} = m \\cdot \\vec{a}';
    expect(toScientificLatex(raw)).toBe(raw);
    expect(toScientificLatex('\\frac{1}{f\'} = \\frac{1}{OA\'} - \\frac{1}{OA}')).toContain('\\frac');
  });

  it('converts common physics fractions cleanly', () => {
    expect(toScientificLatex('U / R')).toBe('\\frac{U}{R}');
    expect(toScientificLatex('n / V')).toBe('\\frac{n}{V}');
    expect(toScientificLatex('m / M')).toBe('\\frac{m}{M}');
    expect(toScientificLatex('G*m1*m2 / d^2')).toContain('\\frac{G \\cdot m_1 \\cdot m_2}{d^2}');
    expect(toScientificLatex('(m*v) / (|q|*B)')).toBe('\\frac{m \\cdot v}{|q| \\cdot B}');
    expect(toScientificLatex("1 / f' = 1 / OA' - 1 / OA")).toBe(
      "\\frac{1}{f'} = \\frac{1}{OA'} - \\frac{1}{OA}"
    );
    expect(toScientificLatex('sin(i1) / sin(i2)')).toBe('\\frac{\\sin(i_1)}{\\sin(i_2)}');
    expect(toScientificLatex('Delta_E / Delta_t')).toBe('\\frac{\\Delta E}{\\Delta t}');
  });

  it('converts square roots, Greek symbols, vectors, and powers', () => {
    const pendulum = toScientificLatex('2*pi*sqrt(L/g)');
    expect(pendulum).toContain('\\pi');
    expect(pendulum).toContain('\\sqrt{\\frac{L}{g}}');

    expect(toScientificLatex('F⃗ = m · a⃗')).toContain('\\vec{F}');
    expect(toScientificLatex('F⃗ = m · a⃗')).toContain('\\vec{a}');
    expect(toScientificLatex('μ₀ = 4π × 10⁻⁷ T·m·A⁻¹')).toContain('\\mu_0');
    expect(toScientificLatex('10^-7')).toBe('10^{-7}');
    expect(toScientificLatex('t1/2 = ln(2) / lambda')).toContain('t_{1/2}');
  });

  it('converts chemistry ions and reaction arrows', () => {
    const rxn = toScientificLatex('H3O+ + OH- <=> 2 H2O');
    expect(rxn).toContain('\\text{H}_3\\text{O}^+');
    expect(rxn).toContain('\\text{OH}^-');
    expect(rxn).toContain('\\rightleftharpoons');

    const redox = toScientificLatex('Cu2+ + Zn -> Cu + Zn2+');
    expect(redox).toContain('\\text{Cu}^{2+}');
    expect(redox).toContain('\\text{Zn}^{2+}');
    expect(redox).toContain('\\rightarrow');
  });

  it('splits multiple equations separated by ; or | or •', () => {
    expect(toScientificLatex('U = R*I ; P = U*I')).toContain('\\quad ; \\quad');
    expect(toScientificLatex('pH < 7 | pH = 7 | pH > 7')).toContain('\\quad \\mid \\quad');
  });

  it('detects formulas vs prose with isLikelyFormula', () => {
    expect(isLikelyFormula('U = R · I')).toBe(true);
    expect(isLikelyFormula('T₀ = 2π · √(L · C)')).toBe(true);
    expect(isLikelyFormula('Les grandeurs mesurées restent toujours constantes quels que soient les paramètres.')).toBe(false);
    expect(isLikelyFormula('تبقى جميع المقادير المقاسة ثابتة دائماً')).toBe(false);
  });

  it('renders EVERY equation across all labs in ALL_LABS with KaTeX throwOnError: true', () => {
    const failures: { labId: string; raw: string; latex: string; err: string }[] = [];
    for (const lab of ALL_LABS) {
      for (const eq of lab.equations) {
        const latex = toScientificLatex(eq);
        try {
          katex.renderToString(latex, { throwOnError: true, strict: false });
        } catch (err) {
          failures.push({
            labId: lab.id,
            raw: eq,
            latex,
            err: err instanceof Error ? err.message : String(err),
          });
        }
      }
    }
    if (failures.length > 0) {
      throw new Error(
        `${failures.length} KaTeX failures:\n` +
          failures.map((f) => `${f.labId} | ${f.raw} => ${f.latex} | ${f.err}`).join('\n')
      );
    }
  });
});
