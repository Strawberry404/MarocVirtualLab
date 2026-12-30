import { useEffect, useState } from 'react';
import { AlertTriangle, Lightbulb, Sparkles, X } from 'lucide-react';
import type { CoachToastKind, CoachToastMessage } from '../data/pedagogicalCoach';
import { Lang } from '../types/lab';

interface CoachingToastProps {
  message: CoachToastMessage | null;
  lang: Lang;
  onDismiss: () => void;
}

const KIND_STYLES: Record<
  CoachToastKind,
  {
    card: string;
    iconBg: string;
    title: string;
    bar: string;
  }
> = {
  tip: {
    card: 'border-sky-400/60 bg-white/95 text-slate-900 shadow-sky-500/20 dark:border-sky-400/45 dark:bg-[#0b152a]/95 dark:text-slate-100',
    iconBg: 'bg-sky-500/15 text-sky-600 dark:text-sky-300',
    title: 'text-sky-700 dark:text-sky-300',
    bar: 'bg-sky-500 dark:bg-sky-400',
  },
  warn: {
    card: 'border-amber-400/70 bg-white/95 text-slate-900 shadow-amber-500/20 dark:border-amber-400/50 dark:bg-[#1c1509]/95 dark:text-slate-100',
    iconBg: 'bg-amber-500/15 text-amber-600 dark:text-amber-300',
    title: 'text-amber-700 dark:text-amber-300',
    bar: 'bg-amber-500 dark:bg-amber-400',
  },
  discovery: {
    card: 'border-emerald-400/70 bg-white/95 text-slate-900 shadow-emerald-500/20 dark:border-emerald-400/50 dark:bg-[#071c16]/95 dark:text-slate-100',
    iconBg: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300',
    title: 'text-emerald-700 dark:text-emerald-300',
    bar: 'bg-emerald-500 dark:bg-emerald-400',
  },
};

export function CoachingToast({ message, lang, onDismiss }: CoachingToastProps) {
  const [draining, setDraining] = useState(false);

  useEffect(() => {
    if (!message) {
      setDraining(false);
      return;
    }
    setDraining(false);
    const rafId = requestAnimationFrame(() => {
      setDraining(true);
    });
    return () => cancelAnimationFrame(rafId);
  }, [message]);

  if (!message) return null;

  const isAr = lang === 'ar';
  const styles = KIND_STYLES[message.kind];
  const Icon =
    message.kind === 'warn'
      ? AlertTriangle
      : message.kind === 'discovery'
        ? Sparkles
        : Lightbulb;

  return (
    <div
      key={message.id}
      dir={isAr ? 'rtl' : 'ltr'}
      role="status"
      aria-live="polite"
      className="pointer-events-none absolute bottom-10 left-1/2 z-30 w-[min(92%,28rem)] -translate-x-1/2"
    >
      <div
        className={`animate-fade-up relative overflow-hidden rounded-2xl border px-3.5 py-2.5 shadow-xl backdrop-blur-md ${styles.card}`}
      >
        <div className="flex items-start gap-2.5">
          <div
            className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-xl ${styles.iconBg}`}
          >
            <Icon className="h-4 w-4" />
          </div>

          <div className="min-w-0 flex-1">
            <div className={`text-xs font-bold leading-snug ${styles.title}`}>
              {message.title[lang]}
            </div>
            <p className="mt-0.5 text-[11px] leading-relaxed text-slate-700 dark:text-slate-200">
              {message.body[lang]}
            </p>
          </div>

          <button
            type="button"
            onClick={onDismiss}
            aria-label={isAr ? 'إغلاق الإشعار' : 'Fermer la notification'}
            className="pointer-events-auto -me-1 -mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-200/70 hover:text-slate-700 dark:hover:bg-white/10 dark:hover:text-slate-100"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Subtle bottom auto-dismiss progress bar */}
        <div className="mt-2 h-0.5 w-full overflow-hidden rounded-full bg-slate-200/70 dark:bg-white/10">
          <div
            className={`h-full rounded-full transition-[width] duration-[4500ms] ease-linear ${styles.bar}`}
            style={{ width: draining ? '0%' : '100%' }}
          />
        </div>
      </div>
    </div>
  );
}
