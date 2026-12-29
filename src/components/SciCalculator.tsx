import { PointerEvent, ReactNode, useEffect, useRef, useState } from 'react';
import { MathfieldElement } from 'mathlive';
import 'mathlive/fonts.css';
import { Calculator, ChevronLeft, ChevronRight, Delete, GripHorizontal, X } from 'lucide-react';
import { Lang } from '../types/lab';
import { evaluateLatex, formatResult } from '../utils/calculator';

interface SciCalculatorProps {
  lang: Lang;
  onClose: () => void;
}

// Polices intégrées au bundle (fonts.css) ; pas de sons
MathfieldElement.fontsDirectory = null;
MathfieldElement.soundsDirectory = null;

const CONSTANTS = [
  { label: 'g', latex: 'g', desc: '9.81 m/s²' },
  { label: 'c', latex: 'c', desc: '3×10⁸ m/s' },
  { label: 'F', latex: 'F', desc: '96 500 C/mol' },
  { label: 'μ₀', latex: '\\mu_0', desc: '4π×10⁻⁷' },
  { label: 'R', latex: 'R', desc: '8.314 J/mol·K' },
];

// Mots reconnus à la frappe (remplace la longue liste par défaut de MathLive)
const SHORTCUTS = {
  sin: '\\sin',
  cos: '\\cos',
  tan: '\\tan',
  arcsin: '\\arcsin',
  arccos: '\\arccos',
  arctan: '\\arctan',
  ln: '\\ln',
  log: '\\log',
  pi: '\\pi',
  sqrt: '\\sqrt{#?}',
  ans: '\\mathrm{ans}',
  '*': '\\times',
};

/** Case à remplir, dessinée sur les touches */
const Box = () => <span className="inline-block h-[0.7em] w-[0.6em] border border-dashed border-current align-baseline opacity-70" />;

interface Key {
  id: string;
  label: ReactNode;
  /** #? = case à remplir, #@ = élément qui précède le curseur */
  latex: string;
}

const fn = (name: string): Key => ({ id: name, label: name, latex: `\\${name}\\left(#?\\right)` });
const inverse = (name: string): Key => ({
  id: `${name}⁻¹`,
  label: <span>{name}<sup>−1</sup></span>,
  latex: `\\${name}^{-1}\\left(#?\\right)`,
});
const digit = (d: string): Key => ({ id: d, label: d, latex: d });

const FUNCTION_KEYS: Key[] = [
  fn('sin'),
  fn('cos'),
  fn('tan'),
  fn('ln'),
  fn('log'),
  { id: 'log base', label: <span>log<sub><Box /></sub></span>, latex: '\\log_{#?}\\left(#?\\right)' },
  inverse('sin'),
  inverse('cos'),
  inverse('tan'),
  { id: 'e^', label: <span><i>e</i><sup><Box /></sup></span>, latex: '\\exponentialE^{#?}' },
  { id: '10^', label: <span>10<sup><Box /></sup></span>, latex: '10^{#?}' },
  { id: 'racine n', label: <span><sup><Box /></sup>√<Box /></span>, latex: '\\sqrt[#?]{#?}' },
  { id: 'carré', label: <span><Box /><sup>2</sup></span>, latex: '#@^{2}' },
  { id: 'puissance', label: <span><Box /><sup><Box /></sup></span>, latex: '#@^{#?}' },
  { id: 'racine', label: <span>√<Box /></span>, latex: '\\sqrt{#?}' },
  {
    id: 'fraction',
    label: (
      <span className="inline-flex flex-col items-center gap-0.5 align-middle text-[9px] leading-none">
        <Box />
        <span className="h-px w-3 bg-current" />
        <Box />
      </span>
    ),
    latex: '\\frac{#@}{#?}',
  },
  { id: 'valeur absolue', label: <span>|<Box />|</span>, latex: '\\left|#?\\right|' },
  { id: 'π', label: 'π', latex: '\\pi' },
];

export function SciCalculator({ lang, onClose }: SciCalculatorProps) {
  const isAr = lang === 'ar';
  const [result, setResult] = useState<string>('0');
  const ansRef = useRef(0);

  const hostRef = useRef<HTMLDivElement>(null);
  const fieldRef = useRef<MathfieldElement | null>(null);

  const evaluate = () => {
    const latex = fieldRef.current?.getValue('latex') ?? '';
    if (!latex.trim()) {
      setResult('0');
      return;
    }
    const value = evaluateLatex(latex, ansRef.current);
    if (value !== null) ansRef.current = value;
    setResult(value === null ? 'Err' : formatResult(value));
  };

  /** Avance d'un cran, et entre directement dans une parenthèse encore vide : log₂▸(▢) */
  const moveRight = () => {
    const field = fieldRef.current;
    if (!field) return;
    field.focus();
    field.executeCommand('moveToNextChar');
    const after = field.getValue(field.position, field.lastOffset, 'latex');
    if (after.startsWith('\\left(\\placeholder')) field.executeCommand('moveToNextChar');
  };

  // Champ mathématique MathLive (web component), créé une seule fois
  useEffect(() => {
    const field = new MathfieldElement({ mathVirtualKeyboardPolicy: 'manual' });
    field.className = 'calc-field';
    fieldRef.current = field;
    hostRef.current?.append(field);
    // Réglages acceptés seulement une fois le champ dans la page
    field.menuItems = [];
    field.inlineShortcuts = SHORTCUTS;
    field.smartSuperscript = false; // sinon le curseur quitte l'exposant après un chiffre : 2^10 → 2¹0
    field.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      const isMoveRight = e.key === 'ArrowRight' && !e.shiftKey && !e.ctrlKey && !e.altKey && !e.metaKey;
      if (e.key !== 'Enter' && e.key !== '=' && !isMoveRight) return;
      e.preventDefault();
      e.stopPropagation();
      if (isMoveRight) moveRight();
      else evaluate();
    };
    field.addEventListener('keydown', onKeyDown, { capture: true });
    return () => {
      field.remove();
      fieldRef.current = null;
    };
  }, []);

  const insert = (latex: string) =>
    fieldRef.current?.insert(latex, { focus: true, insertionMode: 'replaceSelection', selectionMode: 'placeholder' });

  const run = (command: 'moveToPreviousChar' | 'deleteBackward') => {
    fieldRef.current?.focus();
    fieldRef.current?.executeCommand(command);
  };

  const clear = () => {
    fieldRef.current?.setValue('');
    fieldRef.current?.focus();
    setResult('0');
  };

  // Déplacement par la barre de titre ; null = position par défaut (coin bas de l'écran)
  const panelRef = useRef<HTMLDivElement>(null);
  const grabRef = useRef<{ x: number; y: number } | null>(null);
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);

  const clampToWindow = (x: number, y: number) => {
    const panel = panelRef.current;
    const maxX = document.documentElement.clientWidth - (panel?.offsetWidth ?? 0);
    const maxY = window.innerHeight - (panel?.offsetHeight ?? 0);
    return { x: Math.max(0, Math.min(x, maxX)), y: Math.max(0, Math.min(y, maxY)) };
  };

  useEffect(() => {
    const onResize = () => setPos((p) => p && clampToWindow(p.x, p.y));
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const startDrag = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || (e.target as Element).closest('button') || !panelRef.current) return;
    const rect = panelRef.current.getBoundingClientRect();
    grabRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const drag = (e: PointerEvent<HTMLDivElement>) => {
    const grab = grabRef.current;
    if (grab) setPos(clampToWindow(e.clientX - grab.x, e.clientY - grab.y));
  };

  const endDrag = () => {
    grabRef.current = null;
  };

  const keyClass =
    'flex h-8 items-center justify-center rounded-lg border border-slate-800 bg-[#15203b] font-mono text-xs font-semibold transition hover:border-sky-500/40 hover:bg-slate-800';
  const actionClass =
    'flex h-8 items-center justify-center rounded-lg border border-slate-700 bg-slate-800/80 text-slate-200 transition hover:bg-slate-700';

  const renderKey = (k: Key, color = 'text-slate-100') => (
    <button key={k.id} aria-label={k.id} onClick={() => insert(k.latex)} className={`${keyClass} ${color}`}>
      {k.label}
    </button>
  );

  const [mantissa, exponent] = result.split('e');

  return (
    <div
      ref={panelRef}
      dir={isAr ? 'rtl' : 'ltr'}
      style={pos ? { left: pos.x, top: pos.y, right: 'auto', bottom: 'auto' } : undefined}
      className="fixed bottom-4 end-4 z-40 w-80 overflow-hidden rounded-2xl border border-slate-700/90 bg-[#0d1426] shadow-2xl"
    >
      <div
        onPointerDown={startDrag}
        onPointerMove={drag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        title={isAr ? 'اسحب لتحريك الآلة الحاسبة' : 'Glisser pour déplacer la calculatrice'}
        className="flex cursor-grab touch-none select-none items-center justify-between border-b border-slate-800 bg-[#11182c] px-3.5 py-2.5 active:cursor-grabbing"
      >
        <div className="flex items-center gap-2 text-xs font-semibold text-sky-300">
          <Calculator className="h-4 w-4" />
          {isAr ? 'آلة حاسبة علمية + ثوابت SI' : 'Calculatrice SI & Constantes'}
        </div>
        <div className="flex items-center gap-2">
          <GripHorizontal className="h-4 w-4 text-slate-500" />
          <button onClick={onClose} className="rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-white">
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="space-y-2.5 p-3">
        {/* Display */}
        <div dir="ltr" className="rounded-xl border border-slate-800 bg-[#080d1a] p-2.5 text-end font-mono">
          <div ref={hostRef} />
          <div className="mt-1 truncate text-xl font-bold text-emerald-400" aria-live="polite">
            {mantissa}
            {exponent && (
              <>
                {' × 10'}
                <sup>{exponent}</sup>
              </>
            )}
          </div>
        </div>

        {/* Moroccan Physics Constants */}
        <div onMouseDown={(e) => e.preventDefault()} className="flex flex-wrap gap-1">
          {CONSTANTS.map((c) => (
            <button
              key={c.label}
              onClick={() => insert(c.latex)}
              title={c.desc}
              className="rounded-md border border-slate-700/80 bg-[#11182c] px-2 py-0.5 font-mono text-[11px] font-semibold text-amber-300 hover:border-amber-500/50"
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Keypad (angles in degrees). preventDefault keeps the cursor active in the field */}
        <div dir="ltr" onMouseDown={(e) => e.preventDefault()} className="grid grid-cols-6 gap-1.5">
          {FUNCTION_KEYS.map((k) => renderKey(k, 'text-sky-200'))}

          {['7', '8', '9'].map((d) => renderKey(digit(d)))}
          {renderKey({ id: '÷', label: '÷', latex: '\\div' })}
          {renderKey(digit('('))}
          {renderKey(digit(')'))}

          {['4', '5', '6'].map((d) => renderKey(digit(d)))}
          {renderKey({ id: '×', label: '×', latex: '\\times' })}
          <button
            onClick={() => run('moveToPreviousChar')}
            aria-label={isAr ? 'تحريك المؤشر يساراً' : 'Curseur à gauche'}
            className={actionClass}
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            onClick={moveRight}
            aria-label={isAr ? 'تحريك المؤشر يميناً' : 'Curseur à droite'}
            className={actionClass}
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          {['1', '2', '3'].map((d) => renderKey(digit(d)))}
          {renderKey({ id: '−', label: '−', latex: '-' })}
          <button onClick={() => run('deleteBackward')} aria-label={isAr ? 'حذف' : 'Effacer'} className={actionClass}>
            <Delete className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={clear}
            className="h-8 rounded-lg border border-rose-500/30 bg-rose-500/15 text-xs font-bold text-rose-300 hover:bg-rose-500/25"
          >
            AC
          </button>

          {renderKey(digit('0'))}
          {renderKey(digit('.'))}
          {renderKey({ id: '×10^', label: <span className="text-[10px]">×10<sup><Box /></sup></span>, latex: '\\times10^{#?}' })}
          {renderKey(digit('+'))}
          {renderKey({ id: 'Ans', label: 'Ans', latex: '\\mathrm{ans}' })}
          <button
            onClick={evaluate}
            className="h-8 rounded-lg bg-sky-500 font-mono text-sm font-bold text-slate-950 hover:bg-sky-400"
          >
            =
          </button>
        </div>
      </div>
    </div>
  );
}
