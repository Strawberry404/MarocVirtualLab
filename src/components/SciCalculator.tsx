import { useState } from 'react';
import { Calculator, Delete, X } from 'lucide-react';
import { Lang } from '../types/lab';

interface SciCalculatorProps {
  lang: Lang;
  onClose: () => void;
}

const CONSTANTS = [
  { label: 'g', value: '9.81', desc: '9.81 m/s²' },
  { label: 'π', value: '3.14159265', desc: '3.14159' },
  { label: 'c', value: '3e8', desc: '3×10⁸ m/s' },
  { label: 'F', value: '96500', desc: '96 500 C/mol' },
  { label: 'μ₀', value: '1.256637e-6', desc: '4π×10⁻⁷' },
  { label: 'R', value: '8.314', desc: '8.314 J/mol·K' },
];

export function SciCalculator({ lang, onClose }: SciCalculatorProps) {
  const isAr = lang === 'ar';
  const [expr, setExpr] = useState('');
  const [result, setResult] = useState<string>('0');

  const evaluate = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) {
      setResult('0');
      return;
    }
    try {
      // Safe math-only evaluation whitelist
      const normalized = trimmed
        .replace(/×/g, '*')
        .replace(/÷/g, '/')
        .replace(/\^/g, '**')
        .replace(/√\(/g, 'Math.sqrt(')
        .replace(/sin\(/g, 'Math.sin((Math.PI/180)*')
        .replace(/cos\(/g, 'Math.cos((Math.PI/180)*')
        .replace(/tan\(/g, 'Math.tan((Math.PI/180)*')
        .replace(/ln\(/g, 'Math.log(')
        .replace(/log\(/g, 'Math.log10(');

      if (!/^[0-9eE.+\-*/(),\sMathsqrtincoglpI]+$/.test(normalized)) {
        setResult('Err');
        return;
      }
      // eslint-disable-next-line no-new-func
      const val = Function(`"use strict"; return (${normalized});`)();
      if (typeof val === 'number' && Number.isFinite(val)) {
        const abs = Math.abs(val);
        setResult(abs !== 0 && (abs >= 1e6 || abs < 1e-3) ? val.toExponential(4) : Number(val.toPrecision(7)).toString());
      } else {
        setResult('Err');
      }
    } catch {
      setResult('Err');
    }
  };

  const append = (token: string) => {
    const next = expr + token;
    setExpr(next);
  };

  const buttons = [
    ['7', '8', '9', '÷', '√('],
    ['4', '5', '6', '×', '^'],
    ['1', '2', '3', '-', 'log('],
    ['0', '.', '(', ')', '+'],
  ];

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="fixed bottom-4 end-4 z-40 w-80 overflow-hidden rounded-2xl border border-slate-700/90 bg-[#0d1426] shadow-2xl"
    >
      <div className="flex items-center justify-between border-b border-slate-800 bg-[#11182c] px-3.5 py-2.5">
        <div className="flex items-center gap-2 text-xs font-semibold text-sky-300">
          <Calculator className="h-4 w-4" />
          {isAr ? 'آلة حاسبة علمية + ثوابت SI' : 'Calculatrice SI & Constantes'}
        </div>
        <button onClick={onClose} className="rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-white">
          <X className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="space-y-2.5 p-3">
        {/* Display */}
        <div dir="ltr" className="rounded-xl border border-slate-800 bg-[#080d1a] p-2.5 text-end font-mono">
          <input
            value={expr}
            onChange={(e) => setExpr(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && evaluate(expr)}
            placeholder="ex: 12 / 220"
            className="w-full bg-transparent text-end text-xs text-slate-400 outline-none"
          />
          <div className="mt-1 truncate text-xl font-bold text-emerald-400">{result}</div>
        </div>

        {/* Moroccan Physics Constants */}
        <div className="flex flex-wrap gap-1">
          {CONSTANTS.map((c) => (
            <button
              key={c.label}
              onClick={() => append(c.value)}
              title={c.desc}
              className="rounded-md border border-slate-700/80 bg-[#11182c] px-2 py-0.5 font-mono text-[11px] font-semibold text-amber-300 hover:border-amber-500/50"
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Keypad */}
        <div dir="ltr" className="grid grid-cols-5 gap-1.5">
          {buttons.flat().map((b) => (
            <button
              key={b}
              onClick={() => append(b)}
              className="rounded-lg border border-slate-800 bg-[#15203b] py-2 font-mono text-xs font-semibold text-slate-100 transition hover:border-sky-500/40 hover:bg-slate-800"
            >
              {b}
            </button>
          ))}
          <button
            onClick={() => {
              setExpr('');
              setResult('0');
            }}
            className="col-span-2 rounded-lg border border-rose-500/30 bg-rose-500/15 py-2 text-xs font-bold text-rose-300 hover:bg-rose-500/25"
          >
            AC
          </button>
          <button
            onClick={() => setExpr((e) => e.slice(0, -1))}
            className="flex items-center justify-center rounded-lg border border-slate-700 bg-slate-800/80 py-2 text-slate-200 hover:bg-slate-700"
          >
            <Delete className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={() => evaluate(expr)}
            className="col-span-2 rounded-lg bg-sky-500 py-2 font-mono text-sm font-bold text-slate-950 hover:bg-sky-400"
          >
            =
          </button>
        </div>
      </div>
    </div>
  );
}
