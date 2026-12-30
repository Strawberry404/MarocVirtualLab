import { useMemo } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';

const ALREADY_LATEX_RE =
  /\\(?:frac|sqrt|vec|text|cdot|times|rightleftharpoons|rightarrow|leftarrow|implies|iff|sum|Delta|Sigma|alpha|beta|gamma|delta|omega|lambda|theta|pi|tau|rho|mu|varphi|phi|Omega|left|right|sin|cos|tan|ln|log|exp|le|ge|approx|neq|pm)\b/;

const SUPERSCRIPT_MAP: Record<string, string> = {
  '⁰': '0',
  '¹': '1',
  '²': '2',
  '³': '3',
  '⁴': '4',
  '⁵': '5',
  '⁶': '6',
  '⁷': '7',
  '⁸': '8',
  '⁹': '9',
  '⁺': '+',
  '⁻': '-',
  'ⁿ': 'n',
  'ⁱ': 'i',
  'ᵉ': 'e',
};

const SUBSCRIPT_MAP: Record<string, string> = {
  '₀': '0',
  '₁': '1',
  '₂': '2',
  '₃': '3',
  '₄': '4',
  '₅': '5',
  '₆': '6',
  '₇': '7',
  '₈': '8',
  '₉': '9',
  '₊': '+',
  '₋': '-',
  'ₙ': 'n',
  'ₐ': 'a',
  'ₑ': 'e',
  'ₒ': 'o',
  'ₓ': 'x',
  'ᵢ': 'i',
  'ₘ': 'm',
};

const MATH_SIGNAL_RE =
  /[=<>≤≥≈≠±√^_·×÷→⇌⇒⇔ΣΔλρωπταβγμΩℓ⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻₀₁₂₃₄₅₆₇₈₉½¼¾]|\\(?:frac|sqrt|vec)|\b(?:sin|cos|tan|ln|log|exp|sqrt)\s*\(/;

const UNIT_SLASH_PATTERNS = [
  'm/s',
  'km/h',
  'g/mol',
  'kg/mol',
  'mol/L',
  'g/L',
  'N/kg',
  'g/cm',
  'kg/m',
  'C/mol',
  'J/kg',
  'J/g',
  'MeV/c',
  'eV/c',
  'rad/s',
  'tr/min',
  'V/m',
  'N/m',
  'N/C',
  'A/m',
  'W/m',
  'Pa/m',
];

function escapeLatexText(text: string): string {
  return text
    .replace(/\\/g, '\\textbackslash ')
    .replace(/([{}$&#%_])/g, '\\$1')
    .replace(/\^/g, '\\^{}')
    .replace(/~/g, '\\~{}');
}

// French words inside a formula are swapped for one private-use character each while the maths is
// converted, then restored as upright \\text{...}: otherwise KaTeX sets "avec m₂" as glued italic letters.
const PROSE_START = 0xe000;
const PROSE_CHAR = '\uE000-\uF8FF';
const PROSE_CHAR_RE = /[\uE000-\uF8FF]/;
const NOT_PROSE = new Set(
  (
    'sin cos tan cosh sinh tanh log exp max min sqrt vec frac text Epp Req Umax Umin xmax vlim Cte cte ' +
    'alpha beta gamma delta Delta epsilon theta lambda rho sigma Sigma tau phi varphi omega Omega ell'
  ).split(' ')
);
const PROSE_WORD_RE =
  /(?<![\\_^{A-Za-zÀ-ÿœŒ])(?:[dlnsjqcDLNSJQC][’'])?[A-Za-zÀ-ÿœŒ][a-zà-ÿœ]{2,}(?:-[a-zà-ÿœ]{2,})*(?![A-Za-zÀ-ÿœ_0-9₀-₉⁰¹²³⁴-⁹⁺⁻\u20D7])/g;
const PROSE_LINK = '(?:À|Le|La|Les|et|ou|où|à|au|aux|de|du|des|en|la|le|les|un|une|si|il|on|ne|se|par|sur|est|sa|son|ses)';
const PROSE_RUN_RE = new RegExp(
  `(?:(?<![A-Za-zÀ-ÿ_\\\\{])${PROSE_LINK}\\s+)*[${PROSE_CHAR}](?:,?\\s+(?:[${PROSE_CHAR}]|${PROSE_LINK}(?![A-Za-zÀ-ÿ_(])))*`,
  'g'
);
const LONE_LINK_RE = new RegExp(`(?<=\\s)${PROSE_LINK}(?=\\s)`, 'g');

function maskProse(input: string): { masked: string; words: string[] } {
  const words: string[] = [];
  const store = (text: string) => String.fromCharCode(PROSE_START + words.push(text) - 1);
  const expand = (text: string) =>
    text.replace(new RegExp(`[${PROSE_CHAR}]`, 'g'), (c) => words[c.charCodeAt(0) - PROSE_START]);
  const masked = input
    .replace(PROSE_WORD_RE, (w) => (NOT_PROSE.has(w) ? w : store(w)))
    .replace(PROSE_RUN_RE, (run) => (run.length > 1 ? store(expand(run)) : run))
    .replace(LONE_LINK_RE, (w) => store(w));
  return { masked, words };
}

function unmaskProse(input: string, words: string[]): string {
  return input.replace(new RegExp(`(\\s*)([${PROSE_CHAR}])(\\s*)`, 'g'), (_m, before: string, c: string, after: string) => {
    const word = escapeLatexText(words[c.charCodeAt(0) - PROSE_START]);
    return `\\text{${before ? ' ' : ''}${word}${after ? ' ' : ''}}`;
  });
}

function isPureProse(segment: string): boolean {
  const s = segment.trim();
  if (!s) return true;
  if (MATH_SIGNAL_RE.test(s)) return false;
  // Contains words of 3+ letters and no math operators
  return /[A-Za-zÀ-ÿ]{3,}/.test(s);
}

/**
 * Splits a string by a separator token only when outside parentheses/brackets/braces.
 */
function splitTopLevel(input: string, separatorRegex: RegExp): { parts: string[]; seps: string[] } {
  const parts: string[] = [];
  const seps: string[] = [];
  let depthParen = 0;
  let depthBracket = 0;
  let depthBrace = 0;
  let lastIndex = 0;

  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    if (ch === '(') depthParen++;
    else if (ch === ')') depthParen = Math.max(0, depthParen - 1);
    else if (ch === '[') depthBracket++;
    else if (ch === ']') depthBracket = Math.max(0, depthBracket - 1);
    else if (ch === '{') depthBrace++;
    else if (ch === '}') depthBrace = Math.max(0, depthBrace - 1);

    if (depthParen === 0 && depthBracket === 0 && depthBrace === 0) {
      const slice = input.slice(i);
      const match = slice.match(separatorRegex);
      if (match && match.index === 0) {
        parts.push(input.slice(lastIndex, i));
        seps.push(match[0]);
        i += match[0].length - 1;
        lastIndex = i + 1;
      }
    }
  }
  parts.push(input.slice(lastIndex));
  return { parts, seps };
}

/**
 * Finds the matching closing delimiter for an opening delimiter at openIdx.
 */
function findMatchingClose(str: string, openIdx: number, openChar: string, closeChar: string): number {
  let depth = 0;
  for (let i = openIdx; i < str.length; i++) {
    if (str[i] === openChar) depth++;
    else if (str[i] === closeChar) {
      depth--;
      if (depth === 0) return i;
    }
  }
  return -1;
}

/**
 * Finds the matching opening delimiter for a closing delimiter at closeIdx.
 */
function findMatchingOpen(str: string, closeIdx: number, openChar: string, closeChar: string): number {
  let depth = 0;
  for (let i = closeIdx; i >= 0; i--) {
    if (str[i] === closeChar) depth++;
    else if (str[i] === openChar) {
      depth--;
      if (depth === 0) return i;
    }
  }
  return -1;
}

/**
 * Converts sqrt(...) and √(...) with balanced parentheses to \sqrt{...}.
 */
function replaceBalancedSqrt(input: string): string {
  let out = input;
  const re = /(?:\\?sqrt|√)\s*\(/g;
  let guard = 0;

  while (guard++ < 25) {
    re.lastIndex = 0;
    const m = re.exec(out);
    if (!m) break;
    const openIdx = m.index + m[0].length - 1;
    const closeIdx = findMatchingClose(out, openIdx, '(', ')');
    if (closeIdx === -1) break;
    const inner = out.slice(openIdx + 1, closeIdx);
    const convertedInner = replaceBalancedSqrt(inner);
    out = out.slice(0, m.index) + `\\sqrt{${convertedInner}}` + out.slice(closeIdx + 1);
  }

  // Handle bare √2, √x, √(already converted)
  out = out.replace(/√([A-Za-z0-9]+(?:_[A-Za-z0-9{}]+)?)/g, '\\sqrt{$1}');
  return out;
}

/**
 * Converts e^(...) with balanced parentheses into e^{...}.
 */
function replaceCaretParens(input: string): string {
  let out = input;
  const re = /\^\(/g;
  let guard = 0;

  while (guard++ < 25) {
    re.lastIndex = 0;
    const m = re.exec(out);
    if (!m) break;
    const openIdx = m.index + 1;
    const closeIdx = findMatchingClose(out, openIdx, '(', ')');
    if (closeIdx === -1) break;
    const inner = out.slice(openIdx + 1, closeIdx);
    out = out.slice(0, m.index) + `^{${inner}}` + out.slice(closeIdx + 1);
  }
  return out;
}

function isUnitSlash(str: string, slashIdx: number): boolean {
  const before = str.slice(Math.max(0, slashIdx - 8), slashIdx);
  const after = str.slice(slashIdx + 1, Math.min(str.length, slashIdx + 8));
  const combined = `${before}/${after}`;
  for (const unit of UNIT_SLASH_PATTERNS) {
    if (combined.includes(unit)) return true;
  }
  // "0,87 g/mL", "1,10 MAD/kWh", "7,07 MeV/nucléon": a number, its unit, then "per" another unit
  if (/\d\s+[A-Za-zµ]{1,3}$/.test(before) && /^[A-Za-z\uE000-\uF8FF]/.test(after)) return true;
  if (PROSE_CHAR_RE.test(before.slice(-1)) && /^\S/.test(after)) return true;
  return false;
}

function stripOuterParens(expr: string): string {
  const trimmed = expr.trim();
  if (trimmed.length >= 2 && trimmed[0] === '(' && trimmed[trimmed.length - 1] === ')') {
    if (findMatchingClose(trimmed, 0, '(', ')') === trimmed.length - 1) {
      return trimmed.slice(1, -1).trim();
    }
  }
  return trimmed;
}

/**
 * Extracts the numerator range [start, end) ending at leftEnd (just before '/').
 */
function findNumeratorStart(str: string, leftEnd: number): number {
  let i = leftEnd - 1;
  while (i >= 0 && str[i] === ' ') i--;
  if (i < 0) return leftEnd;

  // Walk backwards across a multiplicative chain (allowing \cdot, \times, parens, abs |...|, subscripts/superscripts)
  let start = i + 1;
  let prevWasOp = false;

  while (i >= 0) {
    // Skip spaces
    while (i >= 0 && str[i] === ' ') i--;
    if (i < 0) break;

    const ch = str[i];

    // Stop at relation / additive / comma / semicolon / opening delimiters
    if (
      ch === '=' ||
      ch === '+' ||
      ch === '-' ||
      ch === ',' ||
      ch === ';' ||
      ch === '(' ||
      ch === '[' ||
      ch === '{' ||
      ch === '<' ||
      ch === '>'
    ) {
      break;
    }

    // Stop at LaTeX relation/arrow/separator commands
    const beforeSlice = str.slice(0, i + 1);
    if (/(?:\\implies|\\iff|\\rightarrow|\\rightleftharpoons|\\le|\\ge|\\approx|\\neq|\\pm|\\quad|\\mid|\\bullet)$/.test(beforeSlice)) {
      break;
    }

    // Handle closing delimiters
    if (ch === ')') {
      const open = findMatchingOpen(str, i, '(', ')');
      if (open === -1) break;
      start = open;
      i = open - 1;
      // Include preceding function name like \sin, \cos, \ln, f, m
      const funcMatch = str.slice(0, i + 1).match(/(?:\\[A-Za-z]+|[A-Za-z]+(?:_\{[^}]+\}|_[A-Za-z0-9])?)$/);
      if (funcMatch) {
        start = i + 1 - funcMatch[0].length;
        i = start - 1;
      }
      prevWasOp = false;
      continue;
    }

    if (ch === '}') {
      const open = findMatchingOpen(str, i, '{', '}');
      if (open === -1) break;
      start = open;
      i = open - 1;
      // Include command or ^ / _ before brace
      const cmdMatch = str.slice(0, i + 1).match(/(?:\\[A-Za-z]+|\^|_)$/);
      if (cmdMatch) {
        start = i + 1 - cmdMatch[0].length;
        i = start - 1;
      }
      prevWasOp = false;
      continue;
    }

    if (ch === ']') {
      const open = findMatchingOpen(str, i, '[', ']');
      if (open === -1) break;
      start = open;
      i = open - 1;
      prevWasOp = false;
      continue;
    }

    if (ch === '|') {
      const prevBar = str.lastIndexOf('|', i - 1);
      if (prevBar !== -1) {
        start = prevBar;
        i = prevBar - 1;
        prevWasOp = false;
        continue;
      }
    }

    // Handle multiplicative operators \cdot or \times
    const mulOpMatch = beforeSlice.match(/(?:\\cdot|\\times)$/);
    if (mulOpMatch) {
      i -= mulOpMatch[0].length;
      prevWasOp = true;
      continue;
    }

    // Handle atomic token (identifier, number, LaTeX command, prime, ^, _)
    const atomMatch = beforeSlice.match(/(?:\\[A-Za-z]+|[A-Za-z0-9',._^]+|[\uE000-\uF8FF])$/);
    if (atomMatch) {
      // A word is a numerator on its own ("distance / temps"), never part of a longer one
      if (PROSE_CHAR_RE.test(atomMatch[0]) && !prevWasOp && start <= i) break;
      // Do not consume standalone French words like "avec" or "pour"
      if (/^(?:avec|pour|et|ou|en|si|de|du|des|la|le|les)$/i.test(atomMatch[0])) {
        break;
      }
      start = i + 1 - atomMatch[0].length;
      i = start - 1;
      prevWasOp = false;
      continue;
    }

    break;
  }

  // If we ended on an operator, don't include it
  if (prevWasOp) {
    while (start < leftEnd && str[start] === ' ') start++;
  }
  return start;
}

/**
 * Extracts the denominator range [rightStart, end) starting after '/'.
 */
function findDenominatorEnd(str: string, rightStart: number): number {
  let i = rightStart;
  while (i < str.length && str[i] === ' ') i++;
  if (i >= str.length) return rightStart;

  const ch = str[i];

  // Balanced (...) or [...] or {...}
  if (ch === '(') {
    const close = findMatchingClose(str, i, '(', ')');
    if (close !== -1) {
      i = close + 1;
      // Optional trailing superscript like (...)^2
      const sup = str.slice(i).match(/^(?:\^\{[^}]+\}|\^[A-Za-z0-9]+)/);
      if (sup) i += sup[0].length;
      return i;
    }
  }
  if (ch === '[') {
    const close = findMatchingClose(str, i, '[', ']');
    if (close !== -1) {
      i = close + 1;
      const sup = str.slice(i).match(/^(?:\^\{[^}]+\}|\^[A-Za-z0-9]+)/);
      if (sup) i += sup[0].length;
      return i;
    }
  }

  // Single atomic expression (e.g. \sin(i_2), \sqrt{2}, d^2, R_1, OA', f', \Delta t, 2\pi, 3,6)
  // First check for \sqrt{...} or \text{...} or \vec{...}
  const cmdBrace = str.slice(i).match(/^\\(?:sqrt|text|vec|mathrm)\{/);
  if (cmdBrace) {
    const braceStart = i + cmdBrace[0].length - 1;
    const braceClose = findMatchingClose(str, braceStart, '{', '}');
    if (braceClose !== -1) {
      i = braceClose + 1;
      const sup = str.slice(i).match(/^(?:\^\{[^}]+\}|\^[A-Za-z0-9]+)/);
      if (sup) i += sup[0].length;
      return i;
    }
  }

  // Function call like \sin(i_2), \cos(\theta), \ln(2)
  const funcCall = str.slice(i).match(/^\\(?:sinh|cosh|tanh|sin|cos|tan|ln|log|exp|max|min)(?:_\{[^}]+\}|_[0-9]+)?\s*\(/);
  if (funcCall) {
    const openIdx = i + funcCall[0].length - 1;
    const closeIdx = findMatchingClose(str, openIdx, '(', ')');
    if (closeIdx !== -1) {
      i = closeIdx + 1;
      const sup = str.slice(i).match(/^(?:\^\{[^}]+\}|\^[A-Za-z0-9]+)/);
      if (sup) i += sup[0].length;
      return i;
    }
  }

  // \Delta t, \Delta x, etc.
  const deltaVar = str.slice(i).match(/^\\Delta\s+[A-Za-z](?:_\{[^}]+\}|_[A-Za-z0-9])?(?:\^\{[^}]+\}|\^[A-Za-z0-9]+)?/);
  if (deltaVar) {
    return i + deltaVar[0].length;
  }

  if (PROSE_CHAR_RE.test(ch)) return i + 1;

  // Standard atomic term: optional coefficient + symbol/Greek + optional sub/sup/prime
  const atom = str
    .slice(i)
    .match(
      /^(?:[0-9]+(?:[.,][0-9]+)?(?:\s*\\(?:pi|lambda|omega|tau|theta|alpha|beta|gamma|rho|mu|Delta))?|(?:\\[A-Za-z]+|[A-Za-z]+)'?(?:_\{[^}]+\}|_[A-Za-z0-9]+)?(?:\^\{[^}]+\}|\^[A-Za-z0-9]+)?'?)+/
    );
  if (atom) {
    return i + atom[0].length;
  }

  return rightStart;
}

/**
 * Recursively converts mathematical '/' divisions into \frac{num}{den},
 * skipping slashes inside units (m/s, g/mol, ...) and inside subscripts ({A/B}, {1/2}).
 */
function convertFractions(input: string): string {
  let out = input;
  let guard = 0;

  while (guard++ < 30) {
    let foundSlash = -1;
    let braceDepth = 0;

    for (let i = 0; i < out.length; i++) {
      const ch = out[i];
      if (ch === '{') braceDepth++;
      else if (ch === '}') braceDepth = Math.max(0, braceDepth - 1);

      if (ch === '/') {
        // Skip if inside a subscript/superscript brace like _{A/B} or _{1/2} or ^{...}
        // Check if the enclosing '{' was preceded by '_' or '^' or '\text'
        let skip = false;
        if (braceDepth > 0) {
          // Find nearest enclosing '{'
          let d = 0;
          for (let k = i - 1; k >= 0; k--) {
            if (out[k] === '}') d++;
            else if (out[k] === '{') {
              if (d === 0) {
                const prefix = out.slice(Math.max(0, k - 6), k);
                if (/(?:_|\^|\\text)$/.test(prefix)) {
                  skip = true;
                }
                break;
              }
              d--;
            }
          }
        }
        if (skip || isUnitSlash(out, i)) continue;
        foundSlash = i;
        break;
      }
    }

    if (foundSlash === -1) break;

    const numStart = findNumeratorStart(out, foundSlash);
    const denEnd = findDenominatorEnd(out, foundSlash + 1);

    const rawNum = out.slice(numStart, foundSlash).trim();
    const rawDen = out.slice(foundSlash + 1, denEnd).trim();

    if (!rawNum || !rawDen) {
      // Cannot safely parse; break to avoid infinite loop
      break;
    }

    const cleanNum = stripOuterParens(rawNum);
    const cleanDen = stripOuterParens(rawDen);

    out = out.slice(0, numStart) + `\\frac{${cleanNum}}{${cleanDen}}` + out.slice(denEnd);
  }

  return out;
}

/**
 * Converts a single math/chemistry expression (without top-level separators or labels) to LaTeX.
 */
function convertMathSegment(rawExpr: string): string {
  let s = rawExpr.trim();
  if (!s) return '';
  if (isPureProse(s)) {
    return `\\text{${escapeLatexText(s)}}`;
  }

  // 0. Plain-text vectors: vec(F_{A/B}) -> \\vec{F_{A/B}}, and French words set aside until step 17
  // (the arrow sits over the letter only: vec(F_{A/B}) -> \\vec{F}_{A/B})
  s = s.replace(/(?<!\\)\bvec\(([A-Za-z])(_\{[^{}]+\})\)/g, '\\vec{$1}$2');
  s = s.replace(/(?<!\\)\bvec\(([^()]+)\)/g, '\\vec{$1}');
  const { masked, words } = maskProse(s);
  s = masked;

  // 1. Handle leading nuclear isotope mass numbers like ²³⁵U -> {}^{235}\text{U}
  s = s.replace(/([⁰¹²³⁴⁵⁶⁷⁸⁹]+)([A-Z][a-z]?)\b/g, (_m, sup: string, elem: string) => {
    const digits = sup
      .split('')
      .map((c) => SUPERSCRIPT_MAP[c] ?? c)
      .join('');
    return `{}^{${digits}}\\text{${elem}}`;
  });

  // 2. Special half-life t₁/₂ or t1/2 before generic subscript conversion
  s = s.replace(/\bt(?:₁\/₂|1\/2|_\{1\/2\})/g, 't_{1/2}');

  // 3. Unicode fractions
  s = s
    .replace(/½/g, '\\frac{1}{2}')
    .replace(/¼/g, '\\frac{1}{4}')
    .replace(/¾/g, '\\frac{3}{4}');

  // 4. Combining vector arrow \u20D7 and time derivatives \u0307 / \u0308 (e.g. F⃗, θ̈, θ̇)
  s = s
    .replace(/([A-Za-z0-9])\u20D7/g, '\\vec{$1}')
    .replace(/([A-Za-zθφωαβγ])\u0308/g, '\\ddot{$1}')
    .replace(/([A-Za-zθφωαβγ])\u0307/g, '\\dot{$1}');

  // 5. Convert contiguous Unicode subscripts & superscripts into LaTeX _{...} / ^{...}
  s = s.replace(/[₀₁₂₃₄₅₆₇₈₉₊₋ₙₐₑₒₓᵢₘ]+/g, (run) => {
    const mapped = run
      .split('')
      .map((c) => SUBSCRIPT_MAP[c] ?? c)
      .join('');
    return `_{${mapped}}`;
  });
  s = s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿⁱᵉ]+/g, (run) => {
    const mapped = run
      .split('')
      .map((c) => SUPERSCRIPT_MAP[c] ?? c)
      .join('');
    return `^{${mapped}}`;
  });

  // 6. Chemical ions & common inorganic/organic formulas
  s = s
    .replace(/\bH3O\+/g, '\\text{H}_3\\text{O}^+')
    .replace(/\bH(?:_\{3\}|_3)O(?:\^\{\+\}|\^\+)/g, '\\text{H}_3\\text{O}^+')
    .replace(/\bOH-/g, '\\text{OH}^-')
    .replace(/\bOH(?:\^\{-\}|\^-)/g, '\\text{OH}^-')
    .replace(/\bHO-/g, '\\text{HO}^-')
    .replace(/\bHO(?:\^\{-\}|\^-)/g, '\\text{HO}^-')
    .replace(/\bCu2\+/g, '\\text{Cu}^{2+}')
    .replace(/\bCu\^\{2\+\}/g, '\\text{Cu}^{2+}')
    .replace(/\bZn2\+/g, '\\text{Zn}^{2+}')
    .replace(/\bZn\^\{2\+\}/g, '\\text{Zn}^{2+}')
    .replace(/\bFe2\+/g, '\\text{Fe}^{2+}')
    .replace(/\bFe\^\{2\+\}/g, '\\text{Fe}^{2+}')
    .replace(/\bFe3\+/g, '\\text{Fe}^{3+}')
    .replace(/\bFe\^\{3\+\}/g, '\\text{Fe}^{3+}')
    .replace(/\bH(?:_\{2\}|_2)O\b/g, '\\text{H}_2\\text{O}')
    .replace(/\bCO(?:_\{2\}|_2\b)/g, '\\text{CO}_2')
    .replace(/\bO(?:_\{2\}|_2\b)/g, '\\text{O}_2')
    .replace(/\bHCl\b/g, '\\text{HCl}')
    .replace(/\bCaCO(?:_\{3\}|_3\b)/g, '\\text{CaCO}_3')
    .replace(/\bCaCl(?:_\{2\}|_2\b)/g, '\\text{CaCl}_2')
    .replace(/\bCuSO(?:_\{4\}|_4\b)/g, '\\text{CuSO}_4')
    .replace(/\bC(?:_\{4\}|_4)H_\{10\}/g, '\\text{C}_4\\text{H}_{10}')
    .replace(/\bCu\(OH\)(?:_\{2\}|_2\b)/g, '\\text{Cu(OH)}_2')
    .replace(/\bFe\(OH\)(?:_\{2\}|_2\b)/g, '\\text{Fe(OH)}_2')
    .replace(/\bFe\(OH\)(?:_\{3\}|_3\b)/g, '\\text{Fe(OH)}_3')
    .replace(/\b(aq|s|l|g)\)/g, (m, st: string, offset: number, full: string) => {
      // Only wrap state annotations like (aq), (s), (l), (g)
      if (offset > 0 && full[offset - 1] === '(') {
        return `\\text{${st}})`;
      }
      return m;
    });

  // 7. Arrows & chemical equilibrium
  s = s
    .replace(/<=>|⇌/g, ' \\rightleftharpoons ')
    .replace(/=>|⇒/g, ' \\implies ')
    .replace(/<->|⇔/g, ' \\iff ')
    .replace(/->|→/g, ' \\rightarrow ')
    .replace(/↓/g, '\\downarrow')
    .replace(/↑/g, '\\uparrow');

  // 8. Primes, minus signs, comparisons, multiplication
  s = s
    .replace(/[′’]/g, "'")
    .replace(/−/g, '-')
    .replace(/–/g, '-')
    .replace(/(?<!\\)%/g, '\\%')
    .replace(/>>|≫/g, '\\gg ')
    .replace(/<<|≪/g, '\\ll ')
    .replace(/≤/g, '\\le ')
    .replace(/≥/g, '\\ge ')
    .replace(/≈/g, '\\approx ')
    .replace(/≠/g, '\\neq ')
    .replace(/±/g, '\\pm ')
    .replace(/∞/g, '\\infty ')
    .replace(/°C/g, '^\\circ\\text{C}')
    .replace(/°/g, '^\\circ')
    .replace(/×/g, ' \\times ')
    .replace(/[·*]/g, ' \\cdot ');

  // 9. Greek letters & constants (both Unicode and ASCII names, avoiding double-backslashing)
  s = s
    .replace(/(?<!\\)\bomega_?\{?0\}?\b|ω_?\{?0\}?/g, '\\omega_0')
    .replace(/(?<!\\)\bmu_?\{?0\}?\b|μ_?\{?0\}?/g, '\\mu_0')
    .replace(/(?<!\\)\bDelta_([A-Za-z0-9]+)/g, '\\Delta $1')
    .replace(/Δ/g, '\\Delta ')
    .replace(/(?<!\\)\bDelta\b/g, '\\Delta ')
    .replace(/Σ/g, '\\Sigma ')
    .replace(/π/g, '\\pi ')
    .replace(/(?<!\\)\bpi\b/g, '\\pi ')
    .replace(/τ/g, '\\tau ')
    .replace(/(?<!\\)\btau\b/g, '\\tau ')
    .replace(/ω/g, '\\omega ')
    .replace(/(?<!\\)\bomega\b/g, '\\omega ')
    .replace(/λ/g, '\\lambda ')
    .replace(/(?<!\\)\blambda\b/g, '\\lambda ')
    .replace(/θ/g, '\\theta ')
    .replace(/(?<!\\)\btheta\b/g, '\\theta ')
    .replace(/ρ/g, '\\rho ')
    .replace(/(?<!\\)\brho\b/g, '\\rho ')
    .replace(/μ/g, '\\mu ')
    .replace(/(?<!\\)\bmu\b/g, '\\mu ')
    .replace(/α/g, '\\alpha ')
    .replace(/(?<!\\)\balpha\b/g, '\\alpha ')
    .replace(/β/g, '\\beta ')
    .replace(/(?<!\\)\bbeta\b/g, '\\beta ')
    .replace(/γ/g, '\\gamma ')
    .replace(/(?<!\\)\bgamma\b/g, '\\gamma ')
    .replace(/φ/g, '\\varphi ')
    .replace(/(?<!\\)\bphi\b/g, '\\varphi ')
    .replace(/Ω/g, '\\Omega ')
    .replace(/(?<!\\)\bOmega\b/g, '\\Omega ')
    .replace(/ℓ/g, '\\ell ');

  // 10. Powers like 10^-7, e^(-t/τ)
  s = replaceCaretParens(s);
  s = s.replace(/\^(-?\d+)/g, (_m, exp: string) => (exp.length > 1 ? `^{${exp}}` : `^${exp}`));

  // 11. Named subscripts with underscore (including Greek commands like \rho _eau, \lambda _0, R_eq, Q_cédée, F_frott, E_pp, U_max)
  s = s.replace(
    /(\\(?:alpha|beta|gamma|delta|Delta|epsilon|theta|lambda|mu|pi|rho|sigma|Sigma|tau|phi|varphi|omega|Omega|ell)\s*|[A-Za-z])_([A-Za-zÀ-ÿœ0-9]+)/g,
    (_m, rawBase: string, sub: string) => {
      const base = rawBase.trim();
      if (sub.length === 1) return `${base}_${sub}`;
      if (/^[0-9]+$/.test(sub)) return `${base}_{${sub}}`;
      if (sub === 'max' || sub === 'min') return `${base}_{\\${sub}}`;
      if (sub.length <= 2 && /^[a-zA-Z]+$/.test(sub) && !/^(?:eq|th|en)$/i.test(sub)) {
        return `${base}_{${sub}}`;
      }
      return `${base}_{\\text{${sub}}}`;
    }
  );

  // 12. Common plain identifiers without underscore: Req, Umax, Umin, xmax, vlim, v0, m1, m2, q1, q2, i1, i2, etc.
  s = s
    .replace(/\bReq\b/g, 'R_{\\text{eq}}')
    .replace(/\bUmax\b/g, 'U_{\\max}')
    .replace(/\bUmin\b/g, 'U_{\\min}')
    .replace(/\bxmax\b/g, 'x_{\\max}')
    .replace(/\bvlim\b/g, 'v_{\\text{lim}}')
    .replace(/\bCte\b/g, '\\text{Cte}')
    .replace(/\bcte\b/g, '\\text{cte}')
    .replace(/(?<!\\)\blog_?(?:10\b|\{10\})/g, '\\log_{10}')
    .replace(/\b([vmqRIUTnidrFEPVNLx])([0-9])\b/g, '$1_$2');

  // 13. Standard mathematical functions (only outside \text{...} braces)
  s = s.replace(/\\text\{[^}]*\}|(?<!\\)\b(sinh|cosh|tanh|sin|cos|tan|ln|log|exp|max|min)\b/g, (match, fn?: string) => {
    if (!fn) return match; // Matched a \text{...} block — preserve untouched
    return `\\${fn}`;
  });

  // 14. Square roots (balanced parens)
  s = replaceBalancedSqrt(s);

  // 15. Mathematical fractions (balanced tokens, skipping units & subscripts)
  s = convertFractions(s);

  // 16. Clean up excessive whitespace
  s = s.replace(/\s{2,}/g, ' ').trim();

  // 17. Put the French words back as upright text
  return unmaskProse(s, words);
}

/**
 * Converts a single clause (may have a leading "Label : " or trailing "  (note)" or " ⇒ " split).
 */
function convertClause(clause: string): string {
  let working = clause.trim();
  if (!working) return '';

  // Check for top-level implication/equivalence arrows first
  const arrowSplit = splitTopLevel(working, /\s+(?:⇒|⇔|=>|<->)\s+/);
  if (arrowSplit.parts.length > 1) {
    const renderedParts = arrowSplit.parts.map((p) => convertClause(p));
    let joined = renderedParts[0];
    for (let i = 0; i < arrowSplit.seps.length; i++) {
      const sep = arrowSplit.seps[i].trim();
      const latexArrow = sep === '⇔' || sep === '<->' ? '\\iff' : '\\implies';
      joined += ` \\; ${latexArrow} \\; ${renderedParts[i + 1]}`;
    }
    return joined;
  }

  // Extract trailing parenthetical annotation separated by 2+ spaces, e.g. "F = m·g   (g = 9,81 N/kg)"
  let trailingNoteLatex = '';
  const trailingMatch = working.match(/^(.*?)\s{2,}(\([^()]*(?:\([^()]*\)[^()]*)*\))\s*$/);
  if (trailingMatch) {
    const mainPart = trailingMatch[1].trim();
    const notePart = trailingMatch[2].trim();
    if (mainPart) {
      working = mainPart;
      const innerNote = notePart.slice(1, -1).trim();
      // If innerNote looks like French prose (has 4+ letter words that aren't math functions), render as \text{(...)}
      const hasProseWord =
        /(?:^|\s)(?:en|avec|pour|sens|loi|nombre|période|fréquence|distance|résistance|puissance|avantage|précipité|alcool|groupe|réseau|référence|constante|rapport|mise|spires|sec|mouillé|Thalès|Cauchy|Descartes|Kirchhoff|glace|solide|liquide|repos|défaut|suie|max)\b/i.test(
          innerNote
        );
      if (hasProseWord || isPureProse(innerNote)) {
        trailingNoteLatex = ` \\quad \\text{(${escapeLatexText(innerNote)})}`;
      } else {
        trailingNoteLatex = ` \\quad (${convertMathSegment(innerNote)})`;
      }
    }
  }

  // Extract leading label before " : " (e.g. "Série : Req = R₁ + R₂", "Loi de Hooke : T = k·Δℓ")
  let leadingLabelLatex = '';
  const colonIdx = working.indexOf(' : ');
  if (colonIdx > 0) {
    const maybeLabel = working.slice(0, colonIdx).trim();
    const rest = working.slice(colonIdx + 3).trim();
    // Only treat as a label if it contains letters and isn't a pure comparison like "f < 300 Hz"
    if (/[A-Za-zÀ-ÿ]{2,}/.test(maybeLabel) && !/[=<>≤≥]/.test(maybeLabel)) {
      leadingLabelLatex = `\\text{${escapeLatexText(maybeLabel)} : }\\,`;
      working = rest;
    } else if (/[=<>≤≥]/.test(maybeLabel) && isPureProse(rest)) {
      // e.g. "f < 300 Hz : son grave"
      return `${convertMathSegment(maybeLabel)} \\; : \\; \\text{${escapeLatexText(rest)}}${trailingNoteLatex}`;
    }
  }

  // Handle "avec" connector inside an equation like "λ = c / f   avec c = 340 m/s dans l'air"
  const avecMatch = working.match(/^(.*?)\s+avec\s+(.*)$/i);
  if (avecMatch && !isPureProse(avecMatch[1])) {
    const left = convertMathSegment(avecMatch[1]);
    const right = isPureProse(avecMatch[2])
      ? `\\text{${escapeLatexText(avecMatch[2])}}`
      : convertMathSegment(avecMatch[2]);
    return `${leadingLabelLatex}${left} \\quad \\text{avec } ${right}${trailingNoteLatex}`;
  }

  // Handle "et" connector between two equations like "I₁ = U / R₁   et   I₂ = U / R₂"
  const etMatch = working.match(/^(.*?)\s{2,}et\s{2,}(.*)$/i);
  if (etMatch) {
    return `${leadingLabelLatex}${convertMathSegment(etMatch[1])} \\quad \\text{et} \\quad ${convertMathSegment(etMatch[2])}${trailingNoteLatex}`;
  }

  // Handle "pour" connector like "P₀ = 1013 hPa  pour  V₀ = 60 mL"
  const pourMatch = working.match(/^(.*?)\s{2,}pour\s{2,}(.*)$/i);
  if (pourMatch) {
    return `${leadingLabelLatex}${convertMathSegment(pourMatch[1])} \\quad \\text{pour} \\quad ${convertMathSegment(pourMatch[2])}${trailingNoteLatex}`;
  }

  return `${leadingLabelLatex}${convertMathSegment(working)}${trailingNoteLatex}`;
}

/**
 * Pure helper that converts plain-text physics/chemistry equations from the 100 Maroc VirtualLab
 * labs into clean, publication-grade LaTeX suitable for KaTeX.
 */
export function toScientificLatex(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';

  // Already LaTeX: pass through gracefully
  if (ALREADY_LATEX_RE.test(trimmed)) {
    return trimmed;
  }

  // Split multiple top-level equations separated by `;`, ` | ` (whitespace-padded), or `•`
  const { parts, seps } = splitTopLevel(trimmed, /(?:\s*(?:;|•)\s*|\s+\|\s+)/);

  if (parts.length === 1) {
    return convertClause(parts[0]);
  }

  const rendered = parts.map((p) => convertClause(p));
  let result = rendered[0];
  for (let i = 0; i < seps.length; i++) {
    const sep = seps[i].trim();
    if (sep === ';') {
      result += ' \\quad ; \\quad ' + rendered[i + 1];
    } else if (sep === '|') {
      result += ' \\quad \\mid \\quad ' + rendered[i + 1];
    } else {
      result += ' \\quad \\bullet \\quad ' + rendered[i + 1];
    }
  }
  return result;
}

function escapeHtmlFallback(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Renders a plain-text or LaTeX scientific formula to an HTML string using KaTeX.
 * Useful for printable HTML/PDF templates (LabNotebook, TeacherPanel).
 */
export function renderMathToHtml(expression: string, displayMode = false): string {
  const latex = toScientificLatex(expression);
  try {
    return katex.renderToString(latex, {
      throwOnError: false,
      displayMode,
      strict: false,
      trust: false,
    });
  } catch {
    return escapeHtmlFallback(expression);
  }
}

/**
 * Heuristic to detect whether a quiz option or short string is a mathematical/chemical formula
 * that should be rendered with <MathFormula /> rather than plain text.
 */
export function isLikelyFormula(text: string): boolean {
  const s = text.trim();
  if (!s || s.length > 140) return false;
  // Arabic prose sentences should not be forced into KaTeX
  if (/[\u0600-\u06FF]/.test(s)) return false;
  // Long French prose sentences (more than 5 words of 4+ letters) are not bare formulas
  const longWords = s.match(/\b[A-Za-zÀ-ÿ]{4,}\b/g) ?? [];
  if (longWords.length > 4) return false;
  // A sentence around an equation needs wrapping text with inline maths, not one unbreakable formula
  if (maskProse(s).words.length > 2 || /[a-zà-ÿ)][.!?]$/.test(s)) return false;
  // Contains an equation/relation/chemical arrow or already LaTeX
  if (ALREADY_LATEX_RE.test(s)) return true;
  return /[=→⇌]/.test(s) && MATH_SIGNAL_RE.test(s);
}

export interface MathFormulaProps {
  expression: string;
  displayMode?: boolean;
  className?: string;
}

export function MathFormula({ expression, displayMode = false, className = '' }: MathFormulaProps) {
  const html = useMemo(() => renderMathToHtml(expression, displayMode), [expression, displayMode]);

  return (
    <span
      dir="ltr"
      className={`inline-block align-middle text-left ${className}`.trim()}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

export interface MathTextProps {
  text: string;
  className?: string;
}

const SUB_SUP_CHARS = '⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿⁱᵉ₀₁₂₃₄₅₆₇₈₉₊₋ₙₐₑₒₓᵢₘ½¼¾';
const GREEK_SYM = 'αβγδεζηθικλμνξπρστυφχψωΔΣΩℓ';
const IDENT_TAIL = `[A-Za-zà-ÿœ0-9_${SUB_SUP_CHARS}'′\\u20D7]`;
const EXP_TAIL = `(?:\\^(?:\\([^()]{1,20}\\)|[−\\-]?[A-Za-z0-9${GREEK_SYM}]+))?`;
const BRACKET_CONC = `\\[[A-Za-z0-9_${SUB_SUP_CHARS}+\\-−]+\\]`;
const ABS_EXPR = `\\|[A-Za-z${GREEK_SYM}${SUB_SUP_CHARS}'′\\u20D7]+\\|`;

// Matches unambiguous inline math/scientific tokens inside French or Arabic prose:
// 1) Compact equations/relations (e.g. "U = R · I", "ΣF⃗ = m·a⃗", "[H3O⁺] ≠ C", "N(t) = N0·e^(−λt)", "t ≈ 5τ", "I = 0 mA")
// 2) Absolute-value expressions (e.g. "|OA|", "|q|", "|Δm|", "|ΔpH|")
// 3) Chemical formulas / vector / subscripted / superscripted scientific tokens (e.g. "H₂O", "Cu²⁺", "Fe(OH)₃", "t₁/₂", "10⁻⁷", "T₀", "P⃗", "[H3O⁺]")
const INLINE_MATH_TOKEN_RE = new RegExp(
  [
    // (0) Plain-text vectors, alone or in a relation: "vec(F_{A/B}) = -vec(F_{B/A})"
    `\\bvec\\([^()]+\\)(?:\\s*=\\s*[−\\-]?\\s*(?:vec\\([^()]+\\)|[0-9]+))?`,
    // (0b) Braced subscripts, alone or in a relation: "F_{A/B} = F_{B/A}"
    `(?<![A-Za-zÀ-ÿ0-9_])[A-Za-z${GREEK_SYM}]_\\{[^{}]+\\}(?:\\s*=\\s*[−\\-]?\\s*[A-Za-z${GREEK_SYM}]_\\{[^{}]+\\})*`,
    // (1) Compact equation or relation (no Arabic, stops before prose words)
    `(?<![A-Za-zÀ-ÿ0-9\\u0600-\\u06FF])(?:${ABS_EXPR}|${BRACKET_CONC}|[A-Za-z${GREEK_SYM}]${IDENT_TAIL}*(?:\\([A-Za-z0-9, +\\-−/·*°${GREEK_SYM}${SUB_SUP_CHARS}'′\\u20D7]{1,12}\\))?)\\s*(?:=|≈|≤|≥|≠|→|⇌|>>|<<|≫|≪)\\s*(?:[−\\-+]?\\s*(?:${ABS_EXPR}|${BRACKET_CONC}|[0-9]+(?:[.,][0-9]+)?(?:\\s*[×x]\\s*10(?:\\^[−\\-]?[0-9]+|[${SUB_SUP_CHARS}]+))?|[A-Za-z${GREEK_SYM}]${IDENT_TAIL}*${EXP_TAIL}(?:\\([A-Za-z0-9., +\\-−/·*×^°${GREEK_SYM}${SUB_SUP_CHARS}'′\\u20D7]{1,24}\\))?|\\([A-Za-z0-9., +\\-−/·*×^°${GREEK_SYM}${SUB_SUP_CHARS}'′\\u20D7]{1,24}\\)${EXP_TAIL}))(?:\\s*(?:[·×*/+−\\-]|=|≈|≠)\\s*(?:${ABS_EXPR}|${BRACKET_CONC}|[0-9]+(?:[.,][0-9]+)?|[A-Za-z${GREEK_SYM}]${IDENT_TAIL}*${EXP_TAIL}(?:\\([A-Za-z0-9., +\\-−/·*×^°${GREEK_SYM}${SUB_SUP_CHARS}'′\\u20D7]{1,24}\\))?|\\([A-Za-z0-9., +\\-−/·*×^°${GREEK_SYM}${SUB_SUP_CHARS}'′\\u20D7]{1,24}\\)${EXP_TAIL}))*(?:\\s*(?:mA|kA|µA|mV|kV|mW|kW|MHz|kHz|Hz|nm|µm|mm|cm|km|mL|L|mg|kg|mol/L|g/mol|m/s|N/kg|°C|hPa|Pa|bar|mT|rad|mrad|Ω|kΩ|MΩ|µF|nF|mH|eV|MeV|Bq|V|A|W|J|N|s|g|m|T|C|F|H|δ)(?![A-Za-zÀ-ÿ]))?`,
    // (2) Absolute-value scientific tokens like |OA|, |q|, |Δm|, |I|, |ΔpH|
    `\\|[A-Za-z${GREEK_SYM}][A-Za-z0-9_${SUB_SUP_CHARS}'′\\u20D7]{0,6}\\|`,
    // (3) Chemical, vector, or scientific tokens containing Unicode subscripts/superscripts or combining vector arrow (e.g. H₂O, Cu²⁺, [H3O⁺], P⃗, t₁/₂, 10⁻⁷)
    `(?<![A-Za-zÀ-ÿ0-9\\u0600-\\u06FF])(?:${BRACKET_CONC}|[A-Za-z${GREEK_SYM}]\\u20D7|[A-Z][a-z]?(?:\\([A-Z][a-z]?[0-9${SUB_SUP_CHARS}]*\\))?[${SUB_SUP_CHARS}]+(?:[A-Z][a-z]?[${SUB_SUP_CHARS}]*)*|10[${SUB_SUP_CHARS}]+|[A-Za-z${GREEK_SYM}](?:[A-Za-z0-9]{0,2})[${SUB_SUP_CHARS}]+(?:/[${SUB_SUP_CHARS}0-9]+)?)(?![A-Za-zÀ-ÿ])`,
  ].join('|'),
  'g'
);

export interface MathTextSegment {
  type: 'text' | 'math';
  value: string;
}

/**
 * Splits bilingual (FR/AR) prose into plain text and inline math/scientific segments
 * so KaTeX renders formulas cleanly in LTR spans without breaking Arabic RTL flow.
 */
export function tokenizeMathText(text: string): MathTextSegment[] {
  if (!text) return [];
  const segments: MathTextSegment[] = [];
  let lastIdx = 0;
  INLINE_MATH_TOKEN_RE.lastIndex = 0;

  let match: RegExpExecArray | null;
  while ((match = INLINE_MATH_TOKEN_RE.exec(text)) !== null) {
    const start = match.index;
    const raw = match[0];
    // Trim any trailing sentence punctuation accidentally attached
    const cleaned = raw.replace(/[.,;:!?،؛]+$/, '');
    if (!cleaned) continue;

    if (start > lastIdx) {
      segments.push({ type: 'text', value: text.slice(lastIdx, start) });
    }
    segments.push({ type: 'math', value: cleaned });
    lastIdx = start + cleaned.length;
    INLINE_MATH_TOKEN_RE.lastIndex = lastIdx;
  }

  if (lastIdx < text.length) {
    segments.push({ type: 'text', value: text.slice(lastIdx) });
  }
  return segments;
}

/**
 * Renders pure formulas with KaTeX, and renders inline math/scientific tokens
 * inside French or Arabic prose inside isolated dir="ltr" KaTeX spans without breaking RTL text.
 */
export function MathText({ text, className = '' }: MathTextProps) {
  const isPure = useMemo(() => isLikelyFormula(text), [text]);
  const segments = useMemo(() => (isPure ? [] : tokenizeMathText(text)), [isPure, text]);

  if (isPure) {
    return <MathFormula expression={text} className={className} />;
  }

  if (segments.length === 0 || (segments.length === 1 && segments[0].type === 'text')) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={className}>
      {segments.map((seg, idx) =>
        seg.type === 'math' ? (
          <MathFormula key={idx} expression={seg.value} className="mx-0.5 align-baseline" />
        ) : (
          <span key={idx}>{seg.value}</span>
        )
      )}
    </span>
  );
}

export default MathFormula;
