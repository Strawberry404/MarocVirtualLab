import { useEffect, useMemo, useState } from 'react';
import {
  Award,
  BookOpenCheck,
  Box,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Eye,
  EyeOff,
  FileText,
  Filter,
  GraduationCap,
  Lightbulb,
  Play,
  RotateCcw,
  Sparkles,
  X,
} from 'lucide-react';
import {
  BAC_ANNALES_PROBLEMS,
  BAC_DOMAINS,
  BAC_STREAMS,
  BacAnnaleProblem,
  BacDomain,
  BacStream,
} from '../data/bacAnnalesData';
import { ALL_LABS } from '../labs';
import { LabDefinition, Lang } from '../types/lab';
import { playClick, playSuccess } from '../utils/soundFx';
import { MathFormula, MathText } from './MathFormula';

export interface BacAnnalesModalProps {
  lang: Lang;
  onClose: () => void;
  onOpenLab: (labId: string, preset?: Record<string, number>) => void;
}

type StreamFilter = 'ALL' | BacStream;
type DomainFilterValue = 'ALL' | BacDomain;

const DOMAIN_LABELS: Record<BacDomain, { fr: string; ar: string }> = {
  Ondes: { fr: 'Ondes', ar: 'الموجات' },
  Nucléaire: { fr: 'Nucléaire', ar: 'النووي' },
  Électricité: { fr: 'Électricité', ar: 'الكهرباء' },
  Mécanique: { fr: 'Mécanique', ar: 'الميكانيك' },
  Chimie: { fr: 'Chimie', ar: 'الكيمياء' },
};

const DOMAIN_BADGE_STYLES: Record<BacDomain, string> = {
  Ondes:
    'border-cyan-200 bg-cyan-50 text-cyan-800 dark:border-cyan-500/40 dark:bg-cyan-500/15 dark:text-cyan-200',
  Nucléaire:
    'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-500/40 dark:bg-amber-500/15 dark:text-amber-200',
  Électricité:
    'border-indigo-200 bg-indigo-50 text-indigo-800 dark:border-indigo-500/40 dark:bg-indigo-500/15 dark:text-indigo-200',
  Mécanique:
    'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-500/40 dark:bg-emerald-500/15 dark:text-emerald-200',
  Chimie:
    'border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-500/40 dark:bg-rose-500/15 dark:text-rose-200',
};

function formatPoints(pts: number): string {
  const rounded = Math.round(pts * 100) / 100;
  return Number.isInteger(rounded) ? `${rounded}` : rounded.toFixed(2).replace(/\.?0+$/, '');
}

function getSessionLabel(session: BacAnnaleProblem['session'], isAr: boolean): string {
  if (session === 'normale') {
    return isAr ? 'الدورة العادية' : 'Session Normale';
  }
  return isAr ? 'الدورة الاستدراكية' : 'Session Rattrapage';
}

export function BacAnnalesModal({ lang, onClose, onOpenLab }: BacAnnalesModalProps) {
  const isAr = lang === 'ar';

  const [streamFilter, setStreamFilter] = useState<StreamFilter>('ALL');
  const [domainFilter, setDomainFilter] = useState<DomainFilterValue>('ALL');
  const [selectedProblemId, setSelectedProblemId] = useState<string>(
    () => BAC_ANNALES_PROBLEMS[0]?.id ?? ''
  );

  // Progressive toggles keyed by `${problemId}::${questionId}`
  const [openHints, setOpenHints] = useState<Record<string, boolean>>({});
  const [openSolutions, setOpenSolutions] = useState<Record<string, boolean>>({});
  // Self-assessment checkmarks keyed by `${problemId}::${questionId}`
  const [masteredQuestions, setMasteredQuestions] = useState<Record<string, boolean>>({});

  const labsById = useMemo(() => {
    const map = new Map<string, LabDefinition>();
    for (const lab of ALL_LABS) {
      map.set(lab.id, lab);
    }
    return map;
  }, []);

  const filteredProblems = useMemo(() => {
    return BAC_ANNALES_PROBLEMS.filter((p) => {
      if (streamFilter !== 'ALL' && !p.streams.includes(streamFilter)) return false;
      if (domainFilter !== 'ALL' && p.domain !== domainFilter) return false;
      return true;
    });
  }, [streamFilter, domainFilter]);

  const activeProblem = useMemo(() => {
    return (
      filteredProblems.find((p) => p.id === selectedProblemId) ?? filteredProblems[0] ?? null
    );
  }, [filteredProblems, selectedProblemId]);

  useEffect(() => {
    if (activeProblem && activeProblem.id !== selectedProblemId) {
      setSelectedProblemId(activeProblem.id);
    }
  }, [activeProblem, selectedProblemId]);

  // Escape key closes modal
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        playClick();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const getEarnedPointsForProblem = (problem: BacAnnaleProblem): number => {
    return problem.questions.reduce((acc, q) => {
      const key = `${problem.id}::${q.id}`;
      return acc + (masteredQuestions[key] ? q.points : 0);
    }, 0);
  };

  const activeLab = activeProblem ? labsById.get(activeProblem.linkedLabId) : undefined;
  const activeEarnedPts = activeProblem ? getEarnedPointsForProblem(activeProblem) : 0;
  const activePct =
    activeProblem && activeProblem.points > 0
      ? Math.round((activeEarnedPts / activeProblem.points) * 100)
      : 0;

  const allSolutionsOpen = activeProblem
    ? activeProblem.questions.every((q) => openSolutions[`${activeProblem.id}::${q.id}`])
    : false;

  const handleToggleHint = (problemId: string, questionId: string) => {
    playClick();
    const key = `${problemId}::${questionId}`;
    setOpenHints((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleToggleSolution = (problemId: string, questionId: string) => {
    playClick();
    const key = `${problemId}::${questionId}`;
    setOpenSolutions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleToggleAllSolutions = () => {
    if (!activeProblem) return;
    playClick();
    const nextValue = !allSolutionsOpen;
    setOpenSolutions((prev) => {
      const updated = { ...prev };
      for (const q of activeProblem.questions) {
        updated[`${activeProblem.id}::${q.id}`] = nextValue;
      }
      return updated;
    });
  };

  const handleToggleMastered = (problemId: string, questionId: string) => {
    const key = `${problemId}::${questionId}`;
    const willBeChecked = !masteredQuestions[key];
    if (willBeChecked) {
      playSuccess();
    } else {
      playClick();
    }
    setMasteredQuestions((prev) => ({ ...prev, [key]: willBeChecked }));
  };

  const handleResetProblemProgress = () => {
    if (!activeProblem) return;
    playClick();
    setMasteredQuestions((prev) => {
      const updated = { ...prev };
      for (const q of activeProblem.questions) {
        delete updated[`${activeProblem.id}::${q.id}`];
      }
      return updated;
    });
  };

  const handleOpenLabClick = () => {
    if (!activeProblem) return;
    playSuccess();
    onOpenLab(activeProblem.linkedLabId, activeProblem.linkedLabPreset);
  };

  const handleClose = () => {
    playClick();
    onClose();
  };

  const presetBadges = useMemo(() => {
    if (!activeProblem?.linkedLabPreset || !activeLab) return [];
    const paramMap = new Map(activeLab.params.map((p) => [p.key, p]));
    return Object.entries(activeProblem.linkedLabPreset).map(([key, value]) => {
      const def = paramMap.get(key);
      if (!def) return `${key} = ${value}`;
      if (def.type === 'select' && def.options) {
        const opt = def.options.find((o) => o.value === value);
        if (opt) return `${def.symbol} : ${opt.label[lang]}`;
      }
      return `${def.symbol} = ${value}${def.unit ? ` ${def.unit}` : ''}`;
    });
  }, [activeProblem, activeLab, lang]);

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-2.5 backdrop-blur-sm sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label={isAr ? 'حوليات الامتحان الوطني — 2BAC' : 'Annales du Baccalauréat National — 2BAC'}
    >
      <div className="relative flex max-h-[93vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-2xl dark:border-slate-700/80 dark:bg-slate-900 dark:text-slate-100">
        {/* Official MEN Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-gradient-to-r from-emerald-50 via-white to-sky-50 px-5 py-4 dark:border-slate-800 dark:from-slate-900 dark:via-slate-900 dark:to-emerald-950/30">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-600/25 dark:from-emerald-500 dark:to-teal-500 dark:text-slate-950">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-base font-extrabold tracking-tight text-slate-900 sm:text-lg dark:text-white">
                  {isAr ? 'الامتحان الوطني الموحد — 2BAC' : 'Examen National — 2BAC'}
                </h2>
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-300 bg-emerald-100/90 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800 dark:border-emerald-500/40 dark:bg-emerald-500/20 dark:text-emerald-200">
                  <Sparkles className="h-3 w-3" />
                  {isAr
                    ? `${BAC_ANNALES_PROBLEMS.length} تمريناً مصححاً`
                    : `${BAC_ANNALES_PROBLEMS.length} sujets corrigés`}
                </span>
              </div>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                {isAr
                  ? 'حوليات الامتحانات الوطنية المغربية (2020–2025) • فيزياء وكيمياء • مسالك PC و SVT و SM'
                  : 'Annales officielles MEN Maroc (2020–2025) • Physique-Chimie • Filières PC, SVT & SM'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            className="rounded-xl border border-slate-200 bg-white p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-white"
            aria-label={isAr ? 'إغلاق' : 'Fermer'}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Filter Bar (Filière + Domain) */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50/90 px-5 py-3 dark:border-slate-800 dark:bg-slate-900/80">
          {/* Filière filter */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 dark:text-slate-400">
              <Filter className="h-3.5 w-3.5" />
              {isAr ? 'المسلك :' : 'Filière :'}
            </span>
            {(['ALL', ...BAC_STREAMS] as StreamFilter[]).map((st) => {
              const active = streamFilter === st;
              return (
                <button
                  key={st}
                  type="button"
                  onClick={() => {
                    playClick();
                    setStreamFilter(st);
                  }}
                  className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                    active
                      ? 'bg-emerald-600 text-white shadow-sm dark:bg-emerald-500 dark:text-slate-950'
                      : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                  }`}
                >
                  {st === 'ALL' ? (isAr ? 'الكل' : 'Toutes') : st}
                </button>
              );
            })}
          </div>

          {/* Domain filter */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
              {isAr ? 'المجال :' : 'Domaine :'}
            </span>
            {(['ALL', ...BAC_DOMAINS] as DomainFilterValue[]).map((dom) => {
              const active = domainFilter === dom;
              return (
                <button
                  key={dom}
                  type="button"
                  onClick={() => {
                    playClick();
                    setDomainFilter(dom);
                  }}
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                    active
                      ? 'bg-indigo-600 text-white shadow-sm dark:bg-indigo-500 dark:text-white'
                      : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                  }`}
                >
                  {dom === 'ALL' ? (isAr ? 'الكل' : 'Tous') : DOMAIN_LABELS[dom][lang]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Master-Detail Body */}
        <div className="grid min-h-0 flex-1 grid-cols-1 overflow-hidden lg:grid-cols-12">
          {/* Master List (Sidebar) */}
          <aside className="flex max-h-56 flex-col border-b border-slate-200 bg-slate-50/50 dark:border-slate-800 dark:bg-slate-950/30 lg:col-span-4 lg:max-h-none lg:border-b-0 lg:border-e">
            <div className="flex items-center justify-between border-b border-slate-200/80 px-4 py-2.5 text-xs font-semibold text-slate-500 dark:border-slate-800 dark:text-slate-400">
              <span>
                {isAr
                  ? `التمارين المتاحة (${filteredProblems.length})`
                  : `Exercices disponibles (${filteredProblems.length})`}
              </span>
              <span className="font-mono text-[11px]">2BAC • MEN</span>
            </div>

            <div className="flex-1 space-y-2 overflow-y-auto p-3">
              {filteredProblems.length === 0 ? (
                <div className="rounded-xl border border-dashed border-slate-300 p-6 text-center text-xs text-slate-500 dark:border-slate-700 dark:text-slate-400">
                  {isAr
                    ? 'لا توجد تمارين مطابقة لهذه الفلاتر.'
                    : 'Aucun sujet ne correspond à ces filtres.'}
                </div>
              ) : (
                filteredProblems.map((prob) => {
                  const isSelected = activeProblem?.id === prob.id;
                  const earned = getEarnedPointsForProblem(prob);
                  const isFull = earned >= prob.points && prob.points > 0;
                  return (
                    <button
                      key={prob.id}
                      type="button"
                      onClick={() => {
                        playClick();
                        setSelectedProblemId(prob.id);
                      }}
                      className={`w-full rounded-xl border p-3 text-start transition-all ${
                        isSelected
                          ? 'border-emerald-500 bg-white shadow-md ring-2 ring-emerald-500/20 dark:border-emerald-400 dark:bg-slate-800/90 dark:ring-emerald-400/20'
                          : 'border-slate-200/90 bg-white/80 hover:border-slate-300 hover:bg-white dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-slate-700 dark:hover:bg-slate-800/60'
                      }`}
                    >
                      <div className="mb-1.5 flex flex-wrap items-center justify-between gap-1.5">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="rounded-md bg-slate-900 px-1.5 py-0.5 font-mono text-[11px] font-bold text-white dark:bg-slate-100 dark:text-slate-900">
                            {prob.year}
                          </span>
                          <span
                            className={`rounded-md border px-1.5 py-0.5 text-[10px] font-bold ${DOMAIN_BADGE_STYLES[prob.domain]}`}
                          >
                            {DOMAIN_LABELS[prob.domain][lang]}
                          </span>
                        </div>
                        <span
                          dir="ltr"
                          className="rounded-full bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                        >
                          / {formatPoints(prob.points)} pts
                        </span>
                      </div>

                      <h3 className="line-clamp-2 text-xs font-bold leading-snug text-slate-900 sm:text-sm dark:text-slate-100">
                        {prob.title[lang]}
                      </h3>

                      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                        <div className="flex items-center gap-1">
                          {prob.streams.map((s) => (
                            <span
                              key={s}
                              className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                            >
                              {s}
                            </span>
                          ))}
                        </div>
                        <div className="flex items-center gap-2">
                          {earned > 0 && (
                            <span
                              className={`inline-flex items-center gap-1 font-mono text-[11px] font-bold ${
                                isFull
                                  ? 'text-emerald-600 dark:text-emerald-400'
                                  : 'text-indigo-600 dark:text-indigo-400'
                              }`}
                            >
                              <CheckCircle2 className="h-3 w-3" />
                              <span dir="ltr">
                                {formatPoints(earned)}/{formatPoints(prob.points)}
                              </span>
                            </span>
                          )}
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            <span dir="ltr">{prob.durationMin} min</span>
                          </span>
                        </div>
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </aside>

          {/* Detail View */}
          <main className="flex min-h-0 flex-1 flex-col overflow-y-auto px-4 py-4 sm:px-6 sm:py-5 lg:col-span-8">
            {activeProblem ? (
              <div className="space-y-5">
                {/* Official Exam Sheet Banner */}
                <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-emerald-50/50 p-4 shadow-sm dark:border-slate-700/80 dark:from-slate-800/70 dark:via-slate-900 dark:to-emerald-950/20 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 pb-3 dark:border-slate-700/70">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-bold text-white dark:bg-emerald-500 dark:text-slate-950">
                        <FileText className="h-3.5 w-3.5" />
                        {isAr
                          ? `الامتحان الوطني ${activeProblem.year} — ${getSessionLabel(activeProblem.session, true)}`
                          : `Examen National ${activeProblem.year} — ${getSessionLabel(activeProblem.session, false)}`}
                      </span>
                      <span
                        className={`rounded-lg border px-2.5 py-1 text-xs font-bold ${DOMAIN_BADGE_STYLES[activeProblem.domain]}`}
                      >
                        {DOMAIN_LABELS[activeProblem.domain][lang]}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        dir="ltr"
                        className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-amber-50 px-2.5 py-1 font-mono text-xs font-extrabold text-amber-800 dark:border-amber-500/40 dark:bg-amber-500/15 dark:text-amber-200"
                      >
                        <Award className="h-3.5 w-3.5" />
                        {isAr
                          ? `${formatPoints(activeProblem.points)} نقط`
                          : `/ ${formatPoints(activeProblem.points)} pts`}
                      </span>
                      <span
                        dir="ltr"
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-mono text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                      >
                        <Clock className="h-3.5 w-3.5 text-sky-500" />
                        {activeProblem.durationMin} min
                      </span>
                    </div>
                  </div>

                  <h3 className="mt-3 text-base font-extrabold leading-snug text-slate-900 sm:text-lg dark:text-white">
                    {activeProblem.title[lang]}
                  </h3>

                  <div className="mt-2 flex flex-wrap items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
                    <span className="font-semibold">
                      {isAr ? 'المسالك المعنية :' : 'Filières concernées :'}
                    </span>
                    {activeProblem.streams.map((st) => (
                      <span
                        key={st}
                        className="rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                      >
                        2BAC {st}
                      </span>
                    ))}
                  </div>

                  {/* Prominent 3D Simulation Launch Box */}
                  <div className="mt-4 flex flex-col gap-3 rounded-xl border border-emerald-200/90 bg-emerald-50/70 p-3.5 dark:border-emerald-500/30 dark:bg-emerald-500/10 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-900 dark:text-emerald-200">
                        <Box className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                        <span className="truncate">
                          {activeLab
                            ? activeLab.title[lang]
                            : isAr
                              ? 'محاكاة مخبرية ثلاثية الأبعاد مرتبطة بالتمرين'
                              : 'Simulation 3D associée à cet exercice'}
                        </span>
                      </div>
                      {presetBadges.length > 0 && (
                        <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                          <span className="text-[11px] font-medium text-emerald-800/80 dark:text-emerald-300/80">
                            {isAr ? 'معطيات جاهزة :' : 'Pré-réglé :'}
                          </span>
                          {presetBadges.map((b, i) => (
                            <span
                              key={i}
                              dir="ltr"
                              className="rounded-md border border-emerald-200 bg-white/90 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-900 dark:border-emerald-500/30 dark:bg-slate-900/70 dark:text-emerald-200"
                            >
                              {b}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={handleOpenLabClick}
                      className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-4 py-2.5 text-sm font-extrabold text-white shadow-md shadow-emerald-600/25 transition hover:from-emerald-500 hover:to-teal-500 active:scale-[0.98] dark:from-emerald-500 dark:to-teal-400 dark:text-slate-950"
                    >
                      <Play className="h-4 w-4 fill-current" />
                      {isAr ? 'محاكاة هذا التمرين في 3D' : 'Simuler cet exercice en 3D'}
                    </button>
                  </div>
                </div>

                {/* Énoncé / Context */}
                <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/80 sm:p-5">
                  <div className="mb-2 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                    <BookOpenCheck className="h-4 w-4" />
                    {isAr ? 'نص التمرين والمعطيات' : 'Énoncé et données numériques (SI)'}
                  </div>
                  <p className="text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                    <MathText text={activeProblem.context[lang]} />
                  </p>
                </section>

                {/* Self-Assessment Progress Strip */}
                <section className="rounded-2xl border border-slate-200 bg-slate-50/90 p-4 dark:border-slate-800 dark:bg-slate-800/40">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-200">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                      <span>
                        {isAr ? 'التقييم الذاتي للنقط :' : 'Auto-évaluation du barème :'}
                      </span>
                      <span
                        dir="ltr"
                        className="rounded-lg bg-white px-2 py-0.5 font-mono text-xs font-extrabold text-emerald-700 shadow-sm dark:bg-slate-900 dark:text-emerald-300"
                      >
                        {formatPoints(activeEarnedPts)} / {formatPoints(activeProblem.points)} pts (
                        {activePct}%)
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleToggleAllSolutions}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50 px-2.5 py-1 text-xs font-bold text-indigo-700 transition hover:bg-indigo-100 dark:border-indigo-500/40 dark:bg-indigo-500/15 dark:text-indigo-200 dark:hover:bg-indigo-500/25"
                      >
                        {allSolutionsOpen ? (
                          <>
                            <EyeOff className="h-3.5 w-3.5" />
                            {isAr ? 'إخفاء كل التصحيحات' : 'Masquer les corrigés'}
                          </>
                        ) : (
                          <>
                            <Eye className="h-3.5 w-3.5" />
                            {isAr ? 'إظهار كل التصحيحات' : 'Afficher tous les corrigés'}
                          </>
                        )}
                      </button>

                      {activeEarnedPts > 0 && (
                        <button
                          type="button"
                          onClick={handleResetProblemProgress}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                        >
                          <RotateCcw className="h-3 w-3" />
                          {isAr ? 'تصفير' : 'Réinitialiser'}
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-300"
                      style={{ width: `${activePct}%` }}
                    />
                  </div>
                </section>

                {/* Questions List */}
                <section className="space-y-3.5 pb-2">
                  {activeProblem.questions.map((q) => {
                    const key = `${activeProblem.id}::${q.id}`;
                    const hintOpen = !!openHints[key];
                    const solOpen = !!openSolutions[key];
                    const isChecked = !!masteredQuestions[key];

                    return (
                      <article
                        key={q.id}
                        className={`rounded-2xl border p-4 transition-all ${
                          isChecked
                            ? 'border-emerald-300 bg-emerald-50/40 dark:border-emerald-500/40 dark:bg-emerald-500/5'
                            : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/70'
                        }`}
                      >
                        {/* Question Header */}
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-indigo-600 text-xs font-extrabold text-white dark:bg-indigo-500">
                              {isAr ? `س${q.label}` : `Q${q.label}`}
                            </span>
                            <span
                              dir="ltr"
                              className="rounded-md border border-slate-200 bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-bold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                            >
                              {formatPoints(q.points)} pt{q.points > 1 ? 's' : ''}
                            </span>
                          </div>

                          {/* Self-assessment Checkmark */}
                          <button
                            type="button"
                            onClick={() => handleToggleMastered(activeProblem.id, q.id)}
                            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                              isChecked
                                ? 'border-emerald-500 bg-emerald-600 text-white shadow-sm dark:border-emerald-400 dark:bg-emerald-500 dark:text-slate-950'
                                : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-emerald-400 hover:bg-emerald-50 hover:text-emerald-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-emerald-500/50 dark:hover:bg-emerald-500/15 dark:hover:text-emerald-200'
                            }`}
                          >
                            <span
                              className={`flex h-4 w-4 items-center justify-center rounded ${
                                isChecked
                                  ? 'bg-white/25'
                                  : 'border border-slate-400 dark:border-slate-500'
                              }`}
                            >
                              {isChecked && <Check className="h-3 w-3 stroke-[3]" />}
                            </span>
                            {isChecked
                              ? isAr
                                ? `مكتسبة (+${formatPoints(q.points)})`
                                : `Réussie (+${formatPoints(q.points)} pt)`
                              : isAr
                                ? 'تأكيد إجابتي'
                                : 'Valider ma réponse'}
                          </button>
                        </div>

                        {/* Question Prompt */}
                        <p className="mt-3 text-sm font-semibold leading-relaxed text-slate-900 dark:text-slate-100">
                          <MathText text={q.prompt[lang]} />
                        </p>

                        {/* Progressive Hint & Solution Toggles */}
                        <div className="mt-3.5 flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleToggleHint(activeProblem.id, q.id)}
                            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                              hintOpen
                                ? 'border-amber-400 bg-amber-100 text-amber-900 dark:border-amber-500/50 dark:bg-amber-500/20 dark:text-amber-200'
                                : 'border-amber-200 bg-amber-50/70 text-amber-800 hover:bg-amber-100/80 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300 dark:hover:bg-amber-500/20'
                            }`}
                          >
                            <Lightbulb className="h-3.5 w-3.5" />
                            {isAr ? 'تلميح (مساعدة)' : 'Indice'}
                            {hintOpen ? (
                              <ChevronUp className="h-3.5 w-3.5" />
                            ) : (
                              <ChevronDown className="h-3.5 w-3.5" />
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={() => handleToggleSolution(activeProblem.id, q.id)}
                            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                              solOpen
                                ? 'border-indigo-500 bg-indigo-600 text-white dark:border-indigo-400 dark:bg-indigo-500 dark:text-white'
                                : 'border-indigo-200 bg-indigo-50/80 text-indigo-800 hover:bg-indigo-100 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-200 dark:hover:bg-indigo-500/20'
                            }`}
                          >
                            <BookOpenCheck className="h-3.5 w-3.5" />
                            {isAr ? 'التصحيح المفصل' : 'Corrigé détaillé'}
                            {solOpen ? (
                              <ChevronUp className="h-3.5 w-3.5" />
                            ) : (
                              <ChevronDown className="h-3.5 w-3.5" />
                            )}
                          </button>
                        </div>

                        {/* Progressive Hint Content */}
                        {hintOpen && (
                          <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50/80 p-3 text-xs leading-relaxed text-amber-950 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-100 sm:text-sm">
                            <span className="font-extrabold text-amber-800 dark:text-amber-300">
                              {isAr ? 'تلميح : ' : 'Indice : '}
                            </span>
                            <MathText text={q.hint[lang]} />
                          </div>
                        )}

                        {/* Detailed KaTeX Solution Content */}
                        {solOpen && (
                          <div className="mt-3 space-y-2.5 rounded-xl border border-indigo-200 bg-indigo-50/50 p-3.5 dark:border-indigo-500/30 dark:bg-indigo-950/30">
                            <div className="overflow-x-auto rounded-lg border border-indigo-200/80 bg-white px-3 py-2.5 text-center text-slate-900 shadow-sm dark:border-indigo-500/30 dark:bg-slate-900 dark:text-slate-100">
                              <MathFormula expression={q.formula} displayMode />
                            </div>
                            <p className="text-xs leading-relaxed text-slate-800 dark:text-slate-200 sm:text-sm">
                              <span className="font-extrabold text-indigo-700 dark:text-indigo-300">
                                {isAr ? 'التصحيح : ' : 'Rédaction & Calcul SI : '}
                              </span>
                              <MathText text={q.solution[lang]} />
                            </p>
                          </div>
                        )}
                      </article>
                    );
                  })}
                </section>
              </div>
            ) : (
              <div className="flex flex-1 flex-col items-center justify-center p-8 text-center text-slate-500 dark:text-slate-400">
                <GraduationCap className="mb-3 h-10 w-10 opacity-40" />
                <p className="text-sm font-semibold">
                  {isAr
                    ? 'اختر تمريناً من القائمة أو عدّل الفلاتر.'
                    : 'Sélectionnez un sujet dans la liste ou modifiez les filtres.'}
                </p>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

export default BacAnnalesModal;
