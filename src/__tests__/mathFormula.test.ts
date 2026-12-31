import { describe, expect, it } from 'vitest';
import katex from 'katex';
import { ALL_LABS } from '../labs';
import { isLikelyFormula, tokenizeMathText, toScientificLatex } from '../components/MathFormula';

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

  it('does NOT split absolute-value bars like |q|, |Δm|, |I|, |ΔpH| as clause separators', () => {
    const cases = [
      'F_L = |q| · v · B',
      'E = |Δm| · c²',
      'B = μ₀ · n · |I|',
      '|ΔpH| = 2.5',
    ];
    for (const raw of cases) {
      const latex = toScientificLatex(raw);
      expect(latex).not.toContain('\\quad \\mid \\quad');
      expect(() => katex.renderToString(latex, { throwOnError: true, strict: false })).not.toThrow();
    }
    expect(toScientificLatex('F_L = |q| · v · B')).toContain('|q|');
    expect(toScientificLatex('E = |Δm| · c²')).toContain('|\\Delta m|');
    expect(toScientificLatex('B = μ₀ · n · |I|')).toContain('|I|');
  });

  it('tokenizes inline math inside French and Arabic prose without breaking RTL text', () => {
    const ar = 'الموصل الأومي مميزته U = R · I ويحقق P = R · I² عند مرور التيار.';
    const arTokens = tokenizeMathText(ar);
    const arMath = arTokens.filter((t) => t.type === 'math').map((t) => t.value);
    expect(arMath.length).toBeGreaterThanOrEqual(2);
    for (const m of arMath) {
      expect(m).not.toMatch(/[\u0600-\u06FF]/);
      expect(() =>
        katex.renderToString(toScientificLatex(m), { throwOnError: true, strict: false })
      ).not.toThrow();
    }

    const fr = 'En présence de Cu²⁺ et H₂O, on observe τ = R·C et |OA| = 40 cm.';
    const frTokens = tokenizeMathText(fr);
    const frMath = frTokens.filter((t) => t.type === 'math').map((t) => t.value);
    expect(frMath).toContain('Cu²⁺');
    expect(frMath).toContain('H₂O');
    expect(frMath.some((m) => m.includes('τ = R·C'))).toBe(true);
  });

  it('detects formulas vs prose with isLikelyFormula', () => {
    expect(isLikelyFormula('U = R · I')).toBe(true);
    expect(isLikelyFormula('T₀ = 2π · √(L · C)')).toBe(true);
    expect(isLikelyFormula('Les grandeurs mesurées restent toujours constantes quels que soient les paramètres.')).toBe(false);
    expect(isLikelyFormula('تبقى جميع المقادير المقاسة ثابتة دائماً')).toBe(false);
  });

  it('keeps French words upright and separated inside a formula', () => {
    const latex = toScientificLatex('F = G·m₁·m₂ / d² avec m₁, m₂ en kg et d en m');
    expect(latex).toContain('\\text{ en }');
    expect(latex).toContain('\\text{ et }');
    expect(toScientificLatex('Solide ⇌ Liquide')).toMatch(/\\text\{Solide ?\}.*\\text\{ ?Liquide\}/);
    expect(toScientificLatex('v = distance / temps')).toContain('\\frac{\\text{distance}}{\\text{temps}}');
  });

  it('keeps a unit with its number, and the percent sign', () => {
    expect(toScientificLatex('ρ = 0,87 g/mL')).not.toContain('\\frac');
    expect(toScientificLatex('E = 7,07 MeV/nucléon')).toContain('nucléon');
    expect(toScientificLatex('τ = (h / C) × 100 %')).toContain('100 \\%');
  });

  it('renders plain-text vectors and very large comparisons', () => {
    expect(toScientificLatex('vec(F_{A/B}) = −vec(F_{B/A})')).toBe('\\vec{F}_{A/B} = -\\vec{F}_{B/A}');
    expect(toScientificLatex('m₁ >> m₂')).toBe('m_{1} \\gg m_{2}');
    const segs = tokenizeMathText('Actions réciproques : vec(F_{A/B}) = −vec(F_{B/A}), même si m₁ >> m₂.');
    expect(segs.filter((x) => x.type === 'math').map((x) => x.value)).toEqual([
      'vec(F_{A/B}) = −vec(F_{B/A})',
      'm₁ >> m₂',
    ]);
    const braced = tokenizeMathText('égalité stricte des intensités F_{A/B} = F_{B/A}.');
    expect(braced.filter((x) => x.type === 'math').map((x) => x.value)).toEqual(['F_{A/B} = F_{B/A}']);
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
