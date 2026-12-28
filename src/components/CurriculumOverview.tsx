import { ArrowRight, BookOpen, CheckCircle2, AlertTriangle, FlaskConical } from 'lucide-react';
import { CURRICULUM_SUMMARY, CURRICULUM_TOTALS } from '../data/curriculumSummary';
import { ALL_LABS, BATCH_INFO } from '../labs';
import { Cycle, LabDefinition, Lang } from '../types/lab';

interface Props {
  lang: Lang;
  onSelectLab: (lab: LabDefinition) => void;
}

const CYCLE_LABELS: Record<Cycle, { fr: string; ar: string }> = {
  Primaire: { fr: 'Primaire', ar: 'الابتدائي' },
  Collège: { fr: 'Collège', ar: 'الإعدادي' },
  Lycée: { fr: 'Lycée', ar: 'الثانوي' },
};

export function CurriculumOverview({ lang, onSelectLab }: Props) {
  const isAr = lang === 'ar';

  return (
    <div dir={isAr ? 'rtl' : 'ltr'} className="h-full overflow-y-auto overflow-x-hidden p-6">
      <div className="mx-auto max-w-6xl space-y-6 overflow-x-hidden">
        {/* Hero */}
        <div className="rounded-2xl border border-slate-800/80 bg-gradient-to-br from-[#111b33] via-[#0f172a] to-[#0b1020] p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="min-w-0 space-y-1.5 text-start">
              <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-xs font-medium text-sky-300">
                <FlaskConical className="h-3.5 w-3.5 shrink-0" />
                {isAr ? 'مفتوح المصدر • 1 ابتدائي ← 2 باكالوريا' : 'Open Source • 1AP → 2BAC (FR / AR BIOF)'}
              </div>
              <h2 className="text-2xl font-bold text-white">
                {isAr ? 'المختبر الافتراضي ثلاثي الأبعاد — المغرب' : 'Maroc VirtualLab 3D'}
              </h2>
              <p className="max-w-2xl text-sm text-slate-400">
                {isAr
                  ? `مواكب تماماً للمنهاج الرسمي المغربي للفيزياء والكيمياء والنشاط العلمي. اختر إحدى التجارب التفاعلية ثلاثية الأبعاد (${ALL_LABS.length} تجربة) أو استكشف تغطية المستويات الـ 12.`
                  : `Strictement aligné sur le programme officiel marocain de Physique-Chimie et d’Éveil Scientifique. Lancez l’un des ${ALL_LABS.length} TP 3D interactifs ou parcourez la couverture des 12 niveaux.`}
              </p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { label: isAr ? 'الدروس المفهرسة' : 'Leçons indexées', value: CURRICULUM_TOTALS.lessons, color: 'text-white' },
              { label: isAr ? 'التجارب القابلة للمحاكاة' : 'TP simulables', value: CURRICULUM_TOTALS.tps, color: 'text-sky-400' },
              { label: isAr ? 'الأولوية P1' : 'Priorité P1', value: CURRICULUM_TOTALS.p1, color: 'text-emerald-400' },
              { label: isAr ? 'قيد التحقق' : 'À vérifier (to-verify)', value: CURRICULUM_TOTALS.toVerify, color: 'text-amber-400' },
            ].map((stat) => (
              <div key={stat.label} className="min-w-0 rounded-xl border border-slate-800/80 bg-[#0b1020]/70 p-3.5 text-start">
                <div className={`text-2xl font-bold font-mono ${stat.color}`}>{stat.value}</div>
                <div className="mt-0.5 text-xs text-slate-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* 5 Implemented Batches */}
        <div className="space-y-3">
          <h3 className="text-start text-sm font-semibold uppercase tracking-wider text-slate-400">
            {isAr ? `التجارب ثلاثية الأبعاد الجاهزة (${ALL_LABS.length} تجربة / 5 دفعات)` : `${ALL_LABS.length} Simulations 3D interactives prêtes (Lots 1 à 5)`}
          </h3>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {ALL_LABS.map((lab) => (
              <button
                key={lab.id}
                onClick={() => onSelectLab(lab)}
                className="group flex min-w-0 flex-col justify-between rounded-xl border border-slate-800/80 bg-[#11182c] p-4 text-start transition hover:border-sky-500/50 hover:bg-[#15203b]"
              >
                <div className="min-w-0">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="truncate rounded bg-sky-500/15 px-2 py-0.5 text-[10px] font-semibold text-sky-300">
                      {BATCH_INFO[lab.batch][lang]}
                    </span>
                    <span dir="ltr" className="shrink-0 font-mono text-[10px] text-slate-500">
                      {lab.levels.join(' · ')}
                    </span>
                  </div>
                  <div className="text-sm font-semibold text-slate-100 group-hover:text-sky-300">
                    {lab.title[lang]}
                  </div>
                  <div className="mt-1 text-xs text-slate-400">{lab.subtitle[lang]}</div>
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-slate-800/70 pt-2.5 text-[11px]">
                  <span dir="ltr" className="font-mono text-slate-500">{lab.curriculumId}</span>
                  <span className="inline-flex items-center gap-1 font-medium text-sky-400">
                    {isAr ? 'فتح' : 'Ouvrir'}
                    <ArrowRight className={`h-3 w-3 ${isAr ? 'rotate-180' : ''}`} />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Full Curriculum Table */}
        <div className="overflow-hidden rounded-2xl border border-slate-800/80 bg-[#11182c]">
          <div className="flex items-center gap-2 border-b border-slate-800/80 px-4 py-3 text-start">
            <BookOpen className="h-4 w-4 shrink-0 text-sky-400" />
            <h3 className="text-sm font-semibold text-slate-200">
              {isAr ? 'خريطة تغطية المنهاج الرسمي المغربي' : 'Couverture officielle du programme marocain'}
            </h3>
          </div>
          <div className="w-full max-w-full overflow-x-auto">
            <table className="w-full text-start text-xs">
              <thead className="bg-[#0d1426] text-slate-400">
                <tr>
                  <th className="px-4 py-2.5 text-start font-medium">{isAr ? 'المستوى' : 'Niveau'}</th>
                  <th className="px-4 py-2.5 text-start font-medium">{isAr ? 'السلك' : 'Cycle'}</th>
                  <th className="px-4 py-2.5 text-end font-medium">{isAr ? 'الدروس' : 'Leçons'}</th>
                  <th className="px-4 py-2.5 text-end font-medium">{isAr ? 'التجارب' : 'TP'}</th>
                  <th className="px-4 py-2.5 text-end font-medium">
                    {isAr ? 'الأولويات (P1 / P2 / P3)' : 'P1 / P2 / P3'}
                  </th>
                  <th className="px-4 py-2.5 text-center font-medium">{isAr ? 'الحالة' : 'Statut'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {CURRICULUM_SUMMARY.map((row) => (
                  <tr key={row.code} className="hover:bg-slate-800/30">
                    <td className="px-4 py-2.5 text-start font-medium text-slate-200">
                      <span dir="ltr" className="me-2 inline-block font-mono text-sky-400">{row.code}</span>
                      {row.label[lang]}
                    </td>
                    <td className="px-4 py-2.5 text-start text-slate-400">{CYCLE_LABELS[row.cycle][lang]}</td>
                    <td className="px-4 py-2.5 text-end font-mono text-slate-200">{row.lessons}</td>
                    <td className="px-4 py-2.5 text-end font-mono text-sky-300">{row.tps}</td>
                    <td className="px-4 py-2.5 text-end font-mono text-slate-400">
                      <span dir="ltr">
                        {row.p1} / {row.p2} / {row.p3}
                      </span>
                    </td>
                    <td className="px-4 py-2.5 text-center">
                      {row.toVerify === 0 ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-medium text-emerald-300">
                          <CheckCircle2 className="h-3 w-3 shrink-0" />
                          <span>{row.verified} {isAr ? 'موثّق' : 'verified'}</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-medium text-amber-300">
                          <AlertTriangle className="h-3 w-3 shrink-0" />
                          <span>{row.toVerify} {isAr ? 'قيد التحقق' : 'to-verify'}</span>
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
