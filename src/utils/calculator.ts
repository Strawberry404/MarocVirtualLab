/**
 * Évaluateur de la calculatrice scientifique : lit le LaTeX produit par le champ
 * mathématique (fractions, exposants, racines, logarithmes…). Analyse récursive
 * descendante, aucune exécution de code. Angles en degrés.
 *
 *   somme    := produit (('+' | '-') produit)*
 *   produit  := unaire (('×' | '÷') unaire | puissance)*   → produit implicite : 2π, 3sin(30)
 *   unaire   := ('+' | '-') unaire | puissance             → -2^2 = -4
 *   puissance:= primaire ('^' argument)*
 */

const toRad = (deg: number) => (deg * Math.PI) / 180;
const toDeg = (rad: number) => (rad * 180) / Math.PI;

// Valeurs exactes aux multiples de 90° (évite sin(180) = 1.2e-16 ou tan(90) = 1.6e16)
const sinDeg = (d: number) => (d % 180 === 0 ? 0 : Math.sin(toRad(d)));
const cosDeg = (d: number) => (Math.abs(d % 180) === 90 ? 0 : Math.cos(toRad(d)));
const tanDeg = (d: number) => (cosDeg(d) === 0 ? NaN : sinDeg(d) / cosDeg(d));

type Fn = (x: number) => number;

const INVERSES = new Map<string, Fn>([
  ['\\sin', (x) => toDeg(Math.asin(x))],
  ['\\cos', (x) => toDeg(Math.acos(x))],
  ['\\tan', (x) => toDeg(Math.atan(x))],
]);

const FUNCTIONS = new Map<string, Fn>([
  ['\\sin', sinDeg],
  ['\\cos', cosDeg],
  ['\\tan', tanDeg],
  ['\\arcsin', INVERSES.get('\\sin')!],
  ['\\arccos', INVERSES.get('\\cos')!],
  ['\\arctan', INVERSES.get('\\tan')!],
  ['\\ln', Math.log],
  ['\\log', Math.log10],
  ['\\exp', Math.exp],
]);

/** Constantes SI, utilisables comme symboles : 2g = 19.62 */
const CONSTANTS = new Map<string, number>([
  ['\\pi', Math.PI],
  ['\\exponentialE', Math.E],
  ['e', Math.E],
  ['g', 9.81],
  ['c', 3e8],
  ['F', 96500],
  ['R', 8.314],
  ['μ₀', 4 * Math.PI * 1e-7],
]);

// Mantisse et exposant tapés au clavier : 3e8, 1.2E-6
const NUMBER = /^(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/;
const TOKEN = /^(?:\\[a-zA-Z]+|[\s\S])/;

const normalize = (latex: string) =>
  latex
    .replace(/\\left\s*(?:\||\\vert|\\lvert)/g, '⟦')
    .replace(/\\right\s*(?:\||\\vert|\\rvert)/g, '⟧')
    .replace(/\\(?:left|right)(?![a-zA-Z])/g, '')
    .replace(/\\(?:mathrm|operatorname)\{ans\}/g, 'Ans')
    .replace(/\\mu_(?:0|\{0\})/g, 'μ₀')
    .replace(/\\(?:times|cdot|ast)(?![a-zA-Z])|×/g, '*')
    .replace(/\\div(?![a-zA-Z])|÷/g, '/')
    .replace(/−/g, '-')
    .replace(/\{,\}|,/g, '.') // virgule décimale : 9,81
    .replace(/\\[,;:! ]|\s+/g, '');

const nthRoot = (x: number, n: number) => (x < 0 && Math.abs(n % 2) === 1 ? -((-x) ** (1 / n)) : x ** (1 / n));

// Annule le résidu d'arrondi d'une soustraction : 0.1 + 0.2 - 0.3 = 0
const add = (a: number, b: number) => {
  const sum = a + b;
  return Math.abs(sum) < 1e-15 * Math.max(Math.abs(a), Math.abs(b)) ? 0 : sum;
};

/** Retourne la valeur, ou `null` si l'expression est invalide ou non définie. */
export function evaluateLatex(latex: string, ans = 0): number | null {
  let rest = normalize(latex);

  const peek = (): string => TOKEN.exec(rest)?.[0] ?? '';

  const accept = (token: string): boolean => {
    if (!rest.startsWith(token) || peek().length > token.length) return false;
    rest = rest.slice(token.length);
    return true;
  };

  const expect = (token: string) => {
    if (!accept(token)) throw new SyntaxError(`${token} attendu`);
  };

  const parseUntil = (close: string): number => {
    const value = parseSum();
    expect(close);
    return value;
  };

  /** Argument LaTeX : {…} ou un seul symbole (\frac12, x^2). */
  const parseArgument = (): number => {
    if (accept('{')) return parseUntil('}');
    const digit = /^\d/.exec(rest)?.[0];
    if (digit) {
      rest = rest.slice(1);
      return Number(digit);
    }
    return parsePrimary();
  };

  const parseFunction = (name: string): number => {
    let fn = FUNCTIONS.get(name)!;
    if (name === '\\log' && accept('_')) {
      const base = parseArgument();
      if (base <= 0 || base === 1) return NaN;
      fn = (x) => Math.log(x) / Math.log(base);
    }
    let power = 1;
    if (accept('^')) {
      power = parseArgument();
      const inverse = INVERSES.get(name);
      if (power === -1) {
        if (!inverse) throw new SyntaxError(`${name}^-1 ambigu`);
        fn = inverse;
        power = 1;
      }
    }
    if (accept('(')) return fn(parseUntil(')')) ** power;
    // Sans parenthèses : sin 30, ln 2π
    let arg = accept('-') ? -parsePower() : parsePower();
    while (startsFactor() && !FUNCTIONS.has(peek()) && peek() !== '(') arg *= parsePower();
    return fn(arg) ** power;
  };

  const parsePrimary = (): number => {
    const num = NUMBER.exec(rest)?.[0];
    if (num) {
      rest = rest.slice(num.length);
      if (/^[\d.]/.test(rest)) throw new SyntaxError('Nombre mal formé');
      return Number(num);
    }
    if (rest.startsWith('Ans')) {
      rest = rest.slice(3);
      return ans;
    }
    if (rest.startsWith('μ₀')) {
      rest = rest.slice(2);
      return CONSTANTS.get('μ₀')!;
    }
    if (accept('(')) return parseUntil(')');
    if (accept('{')) return parseUntil('}');
    if (accept('⟦')) return Math.abs(parseUntil('⟧'));

    const token = peek();
    const constant = CONSTANTS.get(token);
    if (constant !== undefined) {
      accept(token);
      return constant;
    }
    if (FUNCTIONS.has(token)) {
      accept(token);
      return parseFunction(token);
    }
    if (accept('\\frac') || accept('\\dfrac')) {
      const numerator = parseArgument();
      return numerator / parseArgument();
    }
    if (accept('\\sqrt')) {
      const index = accept('[') ? parseUntil(']') : 2;
      return nthRoot(parseArgument(), index);
    }
    throw new SyntaxError(`Symbole inattendu : ${token}`);
  };

  // Un nombre ne peut pas suivre un facteur sans signe : « 2¹0 » ou « π2 » → Err
  const startsFactor = (): boolean =>
    /^(?:[({⟦]|Ans|μ₀|\\d?frac(?![a-zA-Z])|\\sqrt(?![a-zA-Z]))/.test(rest) ||
    CONSTANTS.has(peek()) ||
    FUNCTIONS.has(peek());

  const parsePower = (): number => {
    let value = parsePrimary();
    while (accept('^')) value **= parseArgument();
    return value;
  };

  const parseUnary = (): number => {
    if (accept('-')) return -parseUnary();
    if (accept('+')) return parseUnary();
    return parsePower();
  };

  const parseProduct = (): number => {
    let value = parseUnary();
    for (;;) {
      if (accept('*')) value *= parseUnary();
      else if (accept('/')) value /= parseUnary();
      else if (startsFactor()) value *= parsePower();
      else return value;
    }
  };

  const parseSum = (): number => {
    let value = parseProduct();
    for (;;) {
      if (accept('+')) value = add(value, parseProduct());
      else if (accept('-')) value = add(value, -parseProduct());
      else return value;
    }
  };

  try {
    const value = parseSum();
    return rest === '' && Number.isFinite(value) ? value : null;
  } catch {
    return null;
  }
}

/** Affichage à 7 chiffres ; notation scientifique « 3e+8 » hors de [10⁻³, 10⁶[. */
export function formatResult(value: number): string {
  const abs = Math.abs(value);
  if (abs !== 0 && (abs >= 1e6 || abs < 1e-3)) {
    const [mantissa, exponent] = value.toExponential(6).split('e');
    return `${Number(mantissa)}e${Number(exponent)}`;
  }
  return Number(value.toPrecision(7)).toString();
}
