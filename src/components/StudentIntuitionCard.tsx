import { Lightbulb, Sparkles, Trophy } from 'lucide-react';
import { CourseSheet, LabDefinition, Lang } from '../types/lab';

interface StudentIntuitionCardProps {
  lab: LabDefinition;
  sheet: CourseSheet;
  lang: Lang;
  completedIds: string[];
  totalLabs: number;
}

export function StudentIntuitionCard({
  lab,
  sheet,
  lang,
  completedIds,
  totalLabs,
}: StudentIntuitionCardProps) {
  const isAr = lang === 'ar';
  const isMastered = completedIds.includes(lab.id);
  const pct = Math.round((completedIds.length / Math.max(totalLabs, 1)) * 100);

  return (
    <div className="space-y-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-3 text-xs">
      {/* Mastery bar */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 font-semibold text-emerald-300">
          <Sparkles className="h-3.5 w-3.5" />
          {isAr ? 'الفهم الحدسي (بدون تعقيد)' : 'Intuition Physique — Comprendre simplement'}
        </div>
        <div className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-300">
          <Trophy className="h-3 w-3 text-amber-400" />
          {completedIds.length}/{totalLabs} ({pct}%)
        </div>
      </div>

      <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
        <div
          className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-sky-400 transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>

      {/* Plain intuition explanation */}
      <p className="leading-relaxed text-slate-200">{lab.hypothesis[lang]}</p>

      {/* First key observation as an intuition cue */}
      {sheet.observations[0] && (
        <div className="flex items-start gap-2 rounded-lg border border-slate-800 bg-[#0b1020]/70 p-2 text-[11px] text-sky-200">
          <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
          <span>
            <strong className="text-amber-300">{isAr ? 'ملاحظة مفتاح : ' : 'À repérer : '}</strong>
            {sheet.observations[0][lang]}
          </span>
        </div>
      )}

      {isMastered && (
        <div className="rounded-lg border border-emerald-500/40 bg-emerald-500/15 px-2.5 py-1 text-center text-[11px] font-semibold text-emerald-300">
          {isAr ? '✓ تحدي هذا الدرس مُنجز بنجاح!' : '✓ Défi Application Réelle de ce cours réussi !'}
        </div>
      )}
    </div>
  );
}
