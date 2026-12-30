import { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, FlaskConical } from 'lucide-react';
import { CURRICULUM_SUMMARY, CURRICULUM_TOTALS } from '../data/curriculumSummary';
import { DOMAIN_META, countByDomain, filterByDomains } from '../data/domains';
import { ALL_LABS, BATCH_INFO } from '../labs';
import { Cycle, Domain, LabDefinition, Lang } from '../types/lab';
import { DomainFilter } from './DomainFilter';

interface Props {
  lang: Lang;
  onSelectLab: (lab: LabDefinition) => void;
  onSelectLevel?: (level: string) => void;
}

const LAB_COUNTS = countByDomain(ALL_LABS);

const CYCLE_LABELS: Record<Cycle, { fr: string; ar: string }> = {
  Primaire: { fr: 'Primaire', ar: 'الابتدائي' },
  Collège: { fr: 'Collège', ar: 'الإعدادي' },
  Lycée: { fr: 'Lycée', ar: 'الثانوي' },
};

export function CurriculumOverview({ lang, onSelectLab, onSelectLevel }: Props) {
  const isAr = lang === 'ar';
  const [domains, setDomains] = useState<Domain[]>([]);
  const visibleLabs = useMemo(() => filterByDomains(ALL_LABS, domains), [domains]);

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="h-full overflow-y-auto overflow-x-hidden bg-slate-50 p-6 text-slate-900 dark:bg-[#0b1020] dark:text-slate-100"
    >
      <div className="mx-auto max-w-6xl space-y-6 overflow-x-hidden">
        {/* Hero */}
        <div className="rounded-2xl border border-slate-200/90 bg-gradient-to-br from-white via-sky-50/50 to-emerald-50/40 p-6 shadow-sm dark:border-slate-800/80 dark:from-[#111b33] dark:via-[#0f172a] dark:to-[#0b1020] dark:shadow-none">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="min-w-0 space-y-1.5 text-start">
              <div className="inline-flex items-center gap-2 rounded-full border border-sky-300/80 bg-sky-50 px-3 py-1 text-xs font-medium text-sky-700 dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-sky-300">
                <FlaskConical className="h-3.5 w-3.5 shrink-0" />
                {isAr ? 'مفتوح المصدر • 1 ابتدائي ← 2 باكالوريا' : 'Open Source • 1AP → 2BAC (FR / AR BIOF)'}
              </div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                {isAr ? 'المختبر الافتراضي ثلاثي الأبعاد — المغرب' : 'Maroc VirtualLab 3D'}
              </h2>
              <p className="max-w-2xl text-sm text-slate-600 dark:text-slate-400">
                {isAr
                  ? `مواكب تماماً للمنهاج الرسمي المغربي للفيزياء والكيمياء والنشاط العلمي. اختر إحدى التجارب التفاعلية ثلاثية الأبعاد (${ALL_LABS.length} تجربة) أو استكشف تغطية المستويات الـ 12.`
                  : `Strictement aligné sur le programme officiel marocain de Physique-Chimie et d’Éveil Scientifique. Lancez l’un des ${ALL_LABS.length} TP 3D interactifs ou parcourez la couverture des 12 niveaux.`}
              </p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              {
                label: isAr ? 'الدروس المفهرسة' : 'Leçons indexées',
                value: CURRICULUM_TOTALS.lessons,
                color: 'text-slate-900 dark:text-white',
              },
              {
                label: isAr ? 'التجارب القابلة للمحاكاة' : 'TP simulables',
                value: CURRICULUM_TOTALS.tps,
                color: 'text-sky-600 dark:text-sky-400',
              },
              {
                label: isAr ? 'الأولوية P1' : 'Priorité P1',
                value: CURRICULUM_TOTALS.p1,
                color: 'text-indigo-600 dark:text-indigo-400',
              },
              {
                label: isAr ? 'التجارب 3D الجاهزة' : 'Simulations 3D actives',
                value: ALL_LABS.length,
                color: 'text-emerald-600 dark:text-emerald-400',
              },
            ].map((stat) => (
              <div
                key={stat.label}
                className="min-w-0 rounded-xl border border-slate-200/90 bg-white/90 p-3.5 text-start shadow-sm dark:border-slate-800/80 dark:bg-[#0b1020]/70 dark:shadow-none"
              >
                <div className={`font-mono text-2xl font-bold ${stat.color}`}>{stat.value}</div>
                <div className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* 5 Implemented Batches */}
        <div className="space-y-3">
          <h3 className="text-start text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {domains.length > 0
              ? isAr
                ? `التجارب ثلاثية الأبعاد (${visibleLabs.length} من ${ALL_LABS.length})`
                : `${visibleLabs.length} simulations 3D sur ${ALL_LABS.length}`
              : isAr
                ? `التجارب ثلاثية الأبعاد الجاهزة (${ALL_LABS.length} تجربة / 5 دفعات)`
                : `${ALL_LABS.length} Simulations 3D interactives prêtes (Lots 1 à 5)`}
          </h3>
          <DomainFilter lang={lang} selected={domains} onChange={setDomains} counts={LAB_COUNTS} />
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {visibleLabs.map((lab) => (
              <button
                key={lab.id}
                onClick={() => onSelectLab(lab)}
                className="group flex min-w-0 flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 text-start shadow-sm transition hover:border-sky-400 hover:bg-sky-50/40 dark:border-slate-800/80 dark:bg-[#11182c] dark:shadow-none dark:hover:border-sky-500/50 dark:hover:bg-[#15203b]"
              >
                <div className="min-w-0">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="truncate rounded bg-sky-100 px-2 py-0.5 text-[10px] font-semibold text-sky-700 dark:bg-sky-500/15 dark:text-sky-300">
                      {BATCH_INFO[lab.batch][lang]}
                    </span>
                    <span dir="ltr" className="shrink-0 font-mono text-[10px] text-slate-500 dark:text-slate-400">
                      {lab.levels.join(' · ')}
                    </span>
                  </div>
                  <div className="text-sm font-semibold text-slate-900 group-hover:text-sky-700 dark:text-slate-100 dark:group-hover:text-sky-300">
                    {lab.title[lang]}
                  </div>
                  <div className="mt-1 text-xs text-slate-600 dark:text-slate-400">{lab.subtitle[lang]}</div>
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-slate-200/80 pt-2.5 text-[11px] dark:border-slate-800/70">
                  <span dir="ltr" className="font-mono text-slate-500">
                    {lab.curriculumId}
                  </span>
                  <span
                    className={`ms-auto me-3 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${DOMAIN_META[lab.domain].badgeClass}`}
                  >
                    {DOMAIN_META[lab.domain][lang]}
                  </span>
                  <span className="inline-flex items-center gap-1 font-medium text-sky-600 dark:text-sky-400">
                    {isAr ? 'فتح' : 'Ouvrir'}
                    <ArrowRight className={`h-3 w-3 ${isAr ? 'rotate-180' : ''}`} />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Full Curriculum Table */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800/80 dark:bg-[#11182c] dark:shadow-none">
          <div className="flex items-center gap-2 border-b border-slate-200 px-4 py-3 text-start dark:border-slate-800/80">
            <BookOpen className="h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" />
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-200">
              {isAr ? 'خريطة تغطية المنهاج الرسمي المغربي' : 'Couverture officielle du programme marocain'}
            </h3>
          </div>
          <div className="w-full max-w-full overflow-x-auto">
            <table className="w-full text-start text-xs">
              <thead className="bg-slate-100/90 text-slate-600 dark:bg-[#0d1426] dark:text-slate-400">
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
              <tbody className="divide-y divide-slate-200/80 dark:divide-slate-800/60">
                {CURRICULUM_SUMMARY.map((row) => (
                  <tr
                    key={row.code}
                    onClick={onSelectLevel ? () => onSelectLevel(row.code) : undefined}
                    onKeyDown={
                      onSelectLevel
                        ? (e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              onSelectLevel(row.code);
                            }
                          }
                        : undefined
                    }
                    tabIndex={onSelectLevel ? 0 : undefined}
                    role={onSelectLevel ? 'button' : undefined}
                    className={`transition hover:bg-sky-50/60 dark:hover:bg-slate-800/30 ${
                      onSelectLevel ? 'cursor-pointer focus:outline-none focus:bg-sky-50 dark:focus:bg-slate-800/50' : ''
                    }`}
                  >
                    <td className="px-4 py-2.5 text-start font-medium text-slate-900 dark:text-slate-200">
                      <span dir="ltr" className="me-2 inline-block font-mono font-semibold text-sky-600 dark:text-sky-400">
                        {row.code}
                      </span>
                      {row.label[lang]}
                    </td>
                    <td className="px-4 py-2.5 text-start text-slate-600 dark:text-slate-400">
                      {CYCLE_LABELS[row.cycle][lang]}
                    </td>
                    <td className="px-4 py-2.5 text-end font-mono text-slate-900 dark:text-slate-200">{row.lessons}</td>
                    <td className="px-4 py-2.5 text-end font-mono font-medium text-sky-600 dark:text-sky-300">
                      {row.tps}
                    </td>
                    <td className="px-4 py-2.5 text-end font-mono text-slate-600 dark:text-slate-400">
                      <span dir="ltr">
                        {row.p1} / {row.p2} / {row.p3}
                      </span>
                    </td>
                    <td className="px-4 py-2.5 text-center">
                      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-300/80 bg-emerald-50 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-300">
                        <CheckCircle2 className="h-3 w-3 shrink-0" />
                        <span>{isAr ? 'رسمي • موثّق' : 'Officiel • Vérifié'}</span>
                      </span>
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
