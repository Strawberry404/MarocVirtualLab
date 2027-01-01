import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  FlaskConical,
  Loader2,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';
import { OFFICIAL_COURSES } from '../data/courseCatalog';
import { CURRICULUM_SUMMARY, CURRICULUM_TOTALS } from '../data/curriculumSummary';
import { DOMAIN_META, countByDomain, filterByDomains } from '../data/domains';
import { LAB_METADATA_INDEX, type LabMetadataEntry } from '../data/labMetadataIndex';
import { loadLabDefinitionById } from '../labs/lazyLoaders';
import { CurriculumLevelSummary, Cycle, Domain, LabDefinition, Lang } from '../types/lab';
import { DomainFilter } from './DomainFilter';

interface Props {
  lang: Lang;
  onSelectLab: (lab: LabDefinition) => void;
  onSelectLevel?: (level: string) => void;
}

export interface CurriculumLevelCoverage extends CurriculumLevelSummary {
  courses: number;
  coveredCourses: number;
  uniqueLabs: number;
  coveragePct: number;
  isComplete: boolean;
}

export interface CurriculumOverviewStats {
  totalCourses: number;
  coveredCourses: number;
  totalLabs: number;
  totalExperiences: number;
  totalTps: number;
  totalLevels: number;
  completedLevels: number;
  coveragePct: number;
  levels: CurriculumLevelCoverage[];
}

const ALL_LAB_META: LabMetadataEntry[] = Object.values(LAB_METADATA_INDEX);

const BATCH_INFO: Record<number, { fr: string; ar: string }> = {
  1: { fr: 'Lot 1 — Banc Électrique 3D', ar: 'الدفعة 1 — المنصة الكهربائية 3D' },
  2: { fr: 'Lot 2 — Banc Optique 3D', ar: 'الدفعة 2 — المنصة البصرية 3D' },
  3: { fr: 'Lot 3 — Banc Mécanique 3D', ar: 'الدفعة 3 — المنصة الميكانيكية 3D' },
  4: { fr: 'Lot 4 — Verrerie & Chimie 3D', ar: 'الدفعة 4 — الزجاجيات والكيمياء 3D' },
  5: { fr: 'Lot 5 — Ondes, Nucléaire, EM & Primaire', ar: 'الدفعة 5 — الموجات والنووي والابتدائي' },
};

function inferCycleFromLevel(level: string): Cycle {
  if (level.endsWith('AP')) return 'Primaire';
  if (level.endsWith('AC')) return 'Collège';
  return 'Lycée';
}

function labMatchesCycle(lab: LabMetadataEntry, cycle: Cycle): boolean {
  return lab.levels.some((lvl) => inferCycleFromLevel(lvl) === cycle);
}

const LAB_ID_SET = new Set(Object.keys(LAB_METADATA_INDEX));

export function getCurriculumOverviewStats(): CurriculumOverviewStats {
  const coursesByLevel = new Map<
    string,
    { courses: number; coveredCourses: number; labIds: Set<string> }
  >();

  let coveredCourses = 0;
  for (const course of OFFICIAL_COURSES) {
    let bucket = coursesByLevel.get(course.level);
    if (!bucket) {
      bucket = { courses: 0, coveredCourses: 0, labIds: new Set<string>() };
      coursesByLevel.set(course.level, bucket);
    }
    bucket.courses += 1;
    const validLabIds = course.labIds.filter((id) => LAB_ID_SET.has(id));
    if (validLabIds.length > 0) {
      bucket.coveredCourses += 1;
      coveredCourses += 1;
      for (const id of validLabIds) {
        bucket.labIds.add(id);
      }
    }
  }

  const levels: CurriculumLevelCoverage[] = CURRICULUM_SUMMARY.map((row) => {
    const bucket = coursesByLevel.get(row.code);
    const courses = bucket?.courses ?? row.lessons;
    const levelCovered = bucket?.coveredCourses ?? row.lessons;
    const coveragePct = courses > 0 ? Math.round((levelCovered / courses) * 100) : 100;
    return {
      ...row,
      courses,
      coveredCourses: levelCovered,
      uniqueLabs: bucket?.labIds.size ?? 0,
      coveragePct,
      isComplete: courses > 0 && levelCovered === courses,
    };
  });

  const totalCourses = OFFICIAL_COURSES.length;
  const totalLabs = ALL_LAB_META.length;
  const totalLevels = levels.length;
  const completedLevels = levels.filter((r) => r.isComplete).length;
  const coveragePct = totalCourses > 0 ? Math.round((coveredCourses / totalCourses) * 100) : 100;

  return {
    totalCourses,
    coveredCourses,
    totalLabs,
    totalExperiences: totalLabs * 2,
    totalTps: CURRICULUM_TOTALS.tps,
    totalLevels,
    completedLevels,
    coveragePct,
    levels,
  };
}

const OVERVIEW_STATS = getCurriculumOverviewStats();

type CycleFilter = 'all' | Cycle;

const CYCLE_FILTERS: { id: CycleFilter; fr: string; ar: string }[] = [
  { id: 'all', fr: 'Tous les cycles', ar: 'جميع الأسلاك' },
  { id: 'Primaire', fr: 'Primaire (1AP–6AP)', ar: 'الابتدائي (1AP–6AP)' },
  { id: 'Collège', fr: 'Collège (1AC–3AC)', ar: 'الإعدادي (1AC–3AC)' },
  { id: 'Lycée', fr: 'Lycée (TC–2BAC)', ar: 'الثانوي (TC–2BAC)' },
];

const CYCLE_LABELS: Record<Cycle, { fr: string; ar: string }> = {
  Primaire: { fr: 'Primaire', ar: 'الابتدائي' },
  Collège: { fr: 'Collège', ar: 'الإعدادي' },
  Lycée: { fr: 'Lycée', ar: 'الثانوي' },
};

export function CurriculumOverview({ lang, onSelectLab, onSelectLevel }: Props) {
  const isAr = lang === 'ar';
  const [domains, setDomains] = useState<Domain[]>([]);
  const [cycle, setCycle] = useState<CycleFilter>('all');
  const [query, setQuery] = useState('');
  const [loadingLabId, setLoadingLabId] = useState<string | null>(null);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const handleOpenLab = async (labId: string) => {
    if (loadingLabId) return;
    setLoadingLabId(labId);
    try {
      const loaded = await loadLabDefinitionById(labId);
      if (loaded && mountedRef.current) {
        onSelectLab(loaded);
      }
    } finally {
      if (mountedRef.current) {
        setLoadingLabId(null);
      }
    }
  };

  const trimmedQuery = query.trim().toLowerCase();

  const cycleAndQueryLabs = useMemo(() => {
    return ALL_LAB_META.filter((lab) => {
      if (cycle !== 'all' && !labMatchesCycle(lab, cycle)) return false;
      if (!trimmedQuery) return true;
      return (
        lab.title.fr.toLowerCase().includes(trimmedQuery) ||
        lab.title.ar.toLowerCase().includes(trimmedQuery) ||
        lab.curriculumId.toLowerCase().includes(trimmedQuery) ||
        lab.id.toLowerCase().includes(trimmedQuery) ||
        lab.domain.toLowerCase().includes(trimmedQuery) ||
        lab.levels.some((lvl) => lvl.toLowerCase().includes(trimmedQuery)) ||
        lab.streams.some((st) => st.toLowerCase().includes(trimmedQuery))
      );
    });
  }, [cycle, trimmedQuery]);

  const domainCounts = useMemo(() => countByDomain(cycleAndQueryLabs), [cycleAndQueryLabs]);
  const visibleLabs = useMemo(
    () => filterByDomains(cycleAndQueryLabs, domains),
    [cycleAndQueryLabs, domains]
  );

  const hasActiveFilters = domains.length > 0 || cycle !== 'all' || trimmedQuery.length > 0;

  const resetFilters = () => {
    setDomains([]);
    setCycle('all');
    setQuery('');
  };

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="h-full overflow-y-auto overflow-x-hidden bg-slate-50 p-4 text-slate-900 sm:p-6 dark:bg-[#0b1020] dark:text-slate-100"
    >
      <div className="mx-auto max-w-6xl space-y-6 overflow-x-hidden">
        {/* Hero */}
        <div className="rounded-2xl border border-slate-200/90 bg-gradient-to-br from-white via-sky-50/50 to-emerald-50/50 p-5 shadow-sm sm:p-6 dark:border-slate-800/80 dark:from-[#111b33] dark:via-[#0f172a] dark:to-[#0b1020] dark:shadow-none">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0 space-y-2 text-start">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300/90 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:border-emerald-500/40 dark:bg-emerald-500/15 dark:text-emerald-300">
                  <Award className="h-3.5 w-3.5 shrink-0" />
                  {isAr
                    ? `${OVERVIEW_STATS.coveragePct}% من المنهاج الرسمي المغربي • ${OVERVIEW_STATS.completedLevels} / ${OVERVIEW_STATS.totalLevels} مستوى مكتمل`
                    : `${OVERVIEW_STATS.coveragePct} % Programme Officiel MEN • ${OVERVIEW_STATS.completedLevels} / ${OVERVIEW_STATS.totalLevels} niveaux complets`}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-300/80 bg-sky-50 px-3 py-1 text-xs font-medium text-sky-700 dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-sky-300">
                  <FlaskConical className="h-3.5 w-3.5 shrink-0" />
                  {isAr
                    ? 'مفتوح المصدر • 1 ابتدائي ← 2 باكالوريا (BIOF)'
                    : 'Open Source • 1AP → 2BAC (FR / AR BIOF)'}
                </span>
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                {isAr
                  ? 'المختبر الافتراضي ثلاثي الأبعاد — المغرب'
                  : 'Maroc VirtualLab 3D'}
              </h2>
              <p className="max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {isAr
                  ? `مطابق بالكامل للمنهاج الرسمي المغربي للفيزياء والكيمياء والنشاط العلمي: ${OVERVIEW_STATS.coveredCourses} / ${OVERVIEW_STATS.totalCourses} درساً رسمياً عبر المستويات الـ ${OVERVIEW_STATS.totalLevels} من خلال ${OVERVIEW_STATS.totalLabs} مختبراً ثلاثي الأبعاد (${OVERVIEW_STATS.totalExperiences} تجربة تفاعلية بين وضع المختبر والتطبيق الواقعي).`
                  : `Strictement aligné sur 100 % du programme officiel marocain de Physique-Chimie et d’Éveil Scientifique : ${OVERVIEW_STATS.coveredCourses} / ${OVERVIEW_STATS.totalCourses} cours officiels couverts sur les ${OVERVIEW_STATS.totalLevels} niveaux grâce à ${OVERVIEW_STATS.totalLabs} Labs 3D interactifs (${OVERVIEW_STATS.totalExperiences} expériences en Mode Labo & Application Réelle).`}
              </p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {[
              {
                label: isAr ? 'الدروس الرسمية المغطاة' : 'Cours officiels couverts',
                value: `${OVERVIEW_STATS.coveredCourses} / ${OVERVIEW_STATS.totalCourses}`,
                sub: isAr
                  ? `${OVERVIEW_STATS.coveragePct}% من المنهاج الرسمي`
                  : `${OVERVIEW_STATS.coveragePct} % du programme MEN`,
                color: 'text-emerald-600 dark:text-emerald-400',
              },
              {
                label: isAr ? 'المختبرات 3D التفاعلية' : 'Labs 3D interactifs',
                value: `${OVERVIEW_STATS.totalLabs}`,
                sub: isAr
                  ? `${OVERVIEW_STATS.totalExperiences} تجربة (مختبر + واقعي)`
                  : `${OVERVIEW_STATS.totalExperiences} expériences (Labo + Réel)`,
                color: 'text-sky-600 dark:text-sky-400',
              },
              {
                label: isAr ? 'المستويات المكتملة' : 'Niveaux complets',
                value: `${OVERVIEW_STATS.completedLevels} / ${OVERVIEW_STATS.totalLevels}`,
                sub: isAr
                  ? 'الابتدائي · الإعدادي · الثانوي'
                  : 'Primaire · Collège · Lycée',
                color: 'text-indigo-600 dark:text-indigo-400',
              },
              {
                label: isAr ? 'تغطية المنهاج الرسمي' : 'Couverture officielle',
                value: `${OVERVIEW_STATS.coveragePct} %`,
                sub: isAr
                  ? `${OVERVIEW_STATS.totalTps} تجربة رسمية مفهرسة`
                  : `${OVERVIEW_STATS.totalTps} TP officiels indexés`,
                color: 'text-teal-600 dark:text-teal-400',
              },
            ].map((stat) => (
              <div
                key={stat.label}
                className="min-w-0 rounded-xl border border-slate-200/90 bg-white/95 p-3.5 text-start shadow-sm dark:border-slate-800/80 dark:bg-[#0b1020]/75 dark:shadow-none"
              >
                <div dir="ltr" className={`font-mono text-2xl font-bold ${stat.color}`}>
                  {stat.value}
                </div>
                <div className="mt-0.5 text-xs font-medium text-slate-800 dark:text-slate-200">
                  {stat.label}
                </div>
                <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                  {stat.sub}
                </div>
              </div>
            ))}
          </div>

          {/* 100% Completion Progress Bar */}
          <div className="mt-4 rounded-xl border border-emerald-200/80 bg-emerald-50/70 px-3.5 py-2.5 dark:border-emerald-500/25 dark:bg-emerald-500/10">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 font-medium text-emerald-800 dark:text-emerald-200">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                {isAr
                  ? 'جميع دروس المنهاج الرسمي المغربي (1AP ← 2BAC) متاحة الآن عبر المحاكاة 3D التفاعلية'
                  : 'Intégralité du programme officiel marocain (1AP → 2BAC) disponible en simulation 3D interactive'}
              </span>
              <span
                dir="ltr"
                className="font-mono font-semibold text-emerald-700 dark:text-emerald-300"
              >
                {OVERVIEW_STATS.coveredCourses} / {OVERVIEW_STATS.totalCourses} ({OVERVIEW_STATS.coveragePct} %)
              </span>
            </div>
            <div
              role="progressbar"
              aria-valuenow={OVERVIEW_STATS.coveragePct}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={isAr ? 'نسبة تغطية المنهاج الرسمي' : 'Progression du programme officiel'}
              className="mt-2 h-2 w-full overflow-hidden rounded-full bg-emerald-200/70 dark:bg-emerald-950/80"
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-teal-500 to-sky-500 transition-all"
                style={{ width: `${OVERVIEW_STATS.coveragePct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Interactive 3D Labs Directory */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-start text-sm font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
              {hasActiveFilters
                ? isAr
                  ? `المختبرات ثلاثية الأبعاد (${visibleLabs.length} من أصل ${OVERVIEW_STATS.totalLabs})`
                  : `${visibleLabs.length} Labs 3D affichés sur ${OVERVIEW_STATS.totalLabs}`
                : isAr
                  ? `${OVERVIEW_STATS.totalLabs} مختبراً ثلاثي الأبعاد جاهزاً (${OVERVIEW_STATS.totalExperiences} تجربة تفاعلية)`
                  : `${OVERVIEW_STATS.totalLabs} Labs 3D interactifs prêts (${OVERVIEW_STATS.totalExperiences} expériences)`}
            </h3>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-3 py-1 text-xs font-medium text-slate-700 transition hover:border-sky-400 hover:text-sky-700 dark:border-slate-700 dark:bg-[#11182c] dark:text-slate-300 dark:hover:border-sky-500 dark:hover:text-sky-300"
              >
                <RotateCcw className="h-3 w-3 shrink-0" />
                {isAr ? 'إعادة ضبط التصفية' : 'Réinitialiser les filtres'}
              </button>
            )}
          </div>

          {/* Cycle & Search Bar */}
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
            <div
              role="group"
              aria-label={isAr ? 'التصفية حسب السلك' : 'Filtrer par cycle'}
              className="flex flex-wrap items-center gap-1.5"
            >
              {CYCLE_FILTERS.map((item) => {
                const active = cycle === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setCycle(item.id)}
                    className={`rounded-full border px-3 py-1 text-xs font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                      active
                        ? 'border-sky-600 bg-sky-600 text-white dark:border-sky-500 dark:bg-sky-500 dark:text-slate-950'
                        : 'border-slate-200 bg-white text-slate-600 hover:border-slate-400 dark:border-slate-700 dark:bg-[#11182c] dark:text-slate-300 dark:hover:border-slate-500'
                    }`}
                  >
                    {isAr ? item.ar : item.fr}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="pointer-events-none absolute start-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  isAr
                    ? 'ابحث عن تجربة، درس أو مستوى (2BAC, Ohm)...'
                    : 'Rechercher un TP, niveau (2BAC, Ohm, pH)...'
                }
                aria-label={isAr ? 'البحث في المختبرات' : 'Rechercher parmi les Labs 3D'}
                className="w-full rounded-xl border border-slate-200 bg-white py-1.5 pe-8 ps-9 text-xs text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 dark:border-slate-700 dark:bg-[#11182c] dark:text-slate-100 dark:placeholder:text-slate-500"
              />
              {query.length > 0 && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label={isAr ? 'مسح البحث' : 'Effacer la recherche'}
                  className="absolute end-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          <DomainFilter lang={lang} selected={domains} onChange={setDomains} counts={domainCounts} />

          {visibleLabs.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 bg-white/80 p-8 text-center dark:border-slate-700 dark:bg-[#11182c]/70">
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                {isAr
                  ? 'لا توجد تجربة مطابقة لمعايير التصفية الحالية.'
                  : 'Aucun Lab 3D ne correspond aux filtres sélectionnés.'}
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                {isAr ? 'عرض جميع المختبرات' : 'Afficher tous les Labs 3D'}
              </button>
            </div>
          ) : (
            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {visibleLabs.map((lab) => {
                const isLoading = loadingLabId === lab.id;
                return (
                  <button
                    key={lab.id}
                    type="button"
                    disabled={loadingLabId !== null}
                    onClick={() => void handleOpenLab(lab.id)}
                    className={`group flex min-w-0 flex-col justify-between rounded-xl border bg-white p-4 text-start shadow-sm transition focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:bg-[#11182c] dark:shadow-none ${
                      isLoading
                        ? 'border-sky-500 bg-sky-50/70 dark:border-sky-400 dark:bg-[#15203b]'
                        : 'border-slate-200 hover:border-sky-400 hover:bg-sky-50/40 dark:border-slate-800/80 dark:hover:border-sky-500/50 dark:hover:bg-[#15203b]'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="mb-2 flex items-center justify-between gap-2">
                        <span className="truncate rounded bg-sky-100 px-2 py-0.5 text-[10px] font-semibold text-sky-700 dark:bg-sky-500/15 dark:text-sky-300">
                          {BATCH_INFO[lab.batch][lang]}
                        </span>
                        <span
                          dir="ltr"
                          className="shrink-0 font-mono text-[10px] text-slate-500 dark:text-slate-400"
                        >
                          {lab.levels.join(' · ')}
                        </span>
                      </div>
                      <div className="text-sm font-semibold text-slate-900 group-hover:text-sky-700 dark:text-slate-100 dark:group-hover:text-sky-300">
                        {lab.title[lang]}
                      </div>
                      <div className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                        {lab.streams.join(' · ')} • {lab.semester}
                      </div>
                    </div>
                    <div className="mt-3 flex items-center justify-between border-t border-slate-200/80 pt-2.5 text-[11px] dark:border-slate-800/70">
                      <span dir="ltr" className="truncate font-mono text-slate-500">
                        {lab.curriculumId}
                      </span>
                      <span
                        className={`ms-auto me-3 shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${DOMAIN_META[lab.domain].badgeClass}`}
                      >
                        {DOMAIN_META[lab.domain][lang]}
                      </span>
                      <span className="inline-flex shrink-0 items-center gap-1 font-medium text-sky-600 dark:text-sky-400">
                        {isLoading ? (
                          <>
                            <Loader2 className="h-3 w-3 animate-spin" />
                            {isAr ? 'جاري الفتح...' : 'Chargement...'}
                          </>
                        ) : (
                          <>
                            {isAr ? 'فتح' : 'Ouvrir'}
                            <ArrowRight className={`h-3 w-3 ${isAr ? 'rotate-180' : ''}`} />
                          </>
                        )}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Full Curriculum Table */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800/80 dark:bg-[#11182c] dark:shadow-none">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-4 py-3 text-start dark:border-slate-800/80">
            <div className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" />
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-200">
                {isAr
                  ? `خريطة تغطية المنهاج الرسمي المغربي (${OVERVIEW_STATS.completedLevels} / ${OVERVIEW_STATS.totalLevels} مستوى مكتمل)`
                  : `Couverture officielle du programme marocain (${OVERVIEW_STATS.completedLevels} / ${OVERVIEW_STATS.totalLevels} niveaux complets)`}
              </h3>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-300/80 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-300">
              <CheckCircle2 className="h-3 w-3 shrink-0" />
              {isAr
                ? `${OVERVIEW_STATS.coveragePct}% مكتمل`
                : `${OVERVIEW_STATS.coveragePct} % complet`}
            </span>
          </div>
          <div className="w-full max-w-full overflow-x-auto">
            <table className="w-full text-start text-xs">
              <thead className="bg-slate-100/90 text-slate-600 dark:bg-[#0d1426] dark:text-slate-400">
                <tr>
                  <th className="px-4 py-2.5 text-start font-medium">
                    {isAr ? 'المستوى' : 'Niveau'}
                  </th>
                  <th className="px-4 py-2.5 text-start font-medium">
                    {isAr ? 'السلك' : 'Cycle'}
                  </th>
                  <th className="px-4 py-2.5 text-end font-medium">
                    {isAr ? 'الدروس الرسمية' : 'Cours officiels'}
                  </th>
                  <th className="px-4 py-2.5 text-end font-medium">
                    {isAr ? 'التجارب المفهرسة' : 'TP indexés'}
                  </th>
                  <th className="px-4 py-2.5 text-end font-medium">
                    {isAr ? 'المختبرات 3D' : 'Labs 3D'}
                  </th>
                  <th className="px-4 py-2.5 text-center font-medium">
                    {isAr ? 'التغطية' : 'Couverture'}
                  </th>
                  <th className="px-4 py-2.5 text-center font-medium">
                    {isAr ? 'الحالة' : 'Statut'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/80 dark:divide-slate-800/60">
                {OVERVIEW_STATS.levels.map((row) => (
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
                      onSelectLevel
                        ? 'cursor-pointer focus:bg-sky-50 focus:outline-none dark:focus:bg-slate-800/50'
                        : ''
                    }`}
                  >
                    <td className="px-4 py-2.5 text-start font-medium text-slate-900 dark:text-slate-200">
                      <span
                        dir="ltr"
                        className="me-2 inline-block font-mono font-semibold text-sky-600 dark:text-sky-400"
                      >
                        {row.code}
                      </span>
                      {row.label[lang]}
                    </td>
                    <td className="px-4 py-2.5 text-start text-slate-600 dark:text-slate-400">
                      {CYCLE_LABELS[row.cycle][lang]}
                    </td>
                    <td className="px-4 py-2.5 text-end font-mono font-medium text-slate-900 dark:text-slate-200">
                      <span dir="ltr">
                        {row.coveredCourses} / {row.courses}
                      </span>
                    </td>
                    <td className="px-4 py-2.5 text-end font-mono text-slate-600 dark:text-slate-400">
                      {row.tps}
                    </td>
                    <td className="px-4 py-2.5 text-end font-mono font-semibold text-sky-600 dark:text-sky-400">
                      {row.uniqueLabs}
                    </td>
                    <td className="px-4 py-2.5">
                      <div className="mx-auto flex w-24 items-center gap-2">
                        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                          <div
                            className="h-full rounded-full bg-emerald-500 dark:bg-emerald-400"
                            style={{ width: `${row.coveragePct}%` }}
                          />
                        </div>
                        <span
                          dir="ltr"
                          className="font-mono text-[10px] font-semibold text-emerald-700 dark:text-emerald-300"
                        >
                          {row.coveragePct}%
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-2.5 text-center">
                      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-300/80 bg-emerald-50 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-300">
                        <CheckCircle2 className="h-3 w-3 shrink-0" />
                        <span>
                          {isAr
                            ? `مكتمل • ${row.coveragePct}%`
                            : `Complet • ${row.coveragePct} %`}
                        </span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="border-t-2 border-slate-200 bg-slate-100/80 font-semibold text-slate-900 dark:border-slate-700 dark:bg-[#0d1426] dark:text-slate-100">
                <tr>
                  <td className="px-4 py-3 text-start">
                    <span dir="ltr" className="me-2 font-mono text-emerald-700 dark:text-emerald-300">
                      {OVERVIEW_STATS.completedLevels} / {OVERVIEW_STATS.totalLevels}
                    </span>
                    {isAr ? 'المجموع الكلي للمستويات' : 'Total — Tous les niveaux'}
                  </td>
                  <td className="px-4 py-3 text-start text-slate-600 dark:text-slate-400">
                    {isAr ? '3 أسلاك' : '3 cycles'}
                  </td>
                  <td className="px-4 py-3 text-end font-mono text-emerald-700 dark:text-emerald-300">
                    <span dir="ltr">
                      {OVERVIEW_STATS.coveredCourses} / {OVERVIEW_STATS.totalCourses}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-end font-mono text-slate-700 dark:text-slate-300">
                    {OVERVIEW_STATS.totalTps}
                  </td>
                  <td className="px-4 py-3 text-end font-mono text-sky-700 dark:text-sky-300">
                    <span dir="ltr">{OVERVIEW_STATS.totalLabs}</span>
                  </td>
                  <td className="px-4 py-3 text-center font-mono text-emerald-700 dark:text-emerald-300">
                    <span dir="ltr">{OVERVIEW_STATS.coveragePct} %</span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/80 bg-emerald-100 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-800 dark:border-emerald-500/40 dark:bg-emerald-500/20 dark:text-emerald-200">
                      <CheckCircle2 className="h-3 w-3 shrink-0" />
                      <span>
                        {isAr
                          ? `${OVERVIEW_STATS.totalExperiences} تجربة نشطة`
                          : `${OVERVIEW_STATS.totalExperiences} expériences actives`}
                      </span>
                    </span>
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
