import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Award,
  BookOpen,
  CheckCircle2,
  CheckSquare,
  Compass,
  Eye,
  FileText,
  GraduationCap,
  Lightbulb,
  RotateCcw,
  Square,
  X,
  XCircle,
} from 'lucide-react';
import { getExamGuideForLab } from '../data/examTipsData';
import { BilingualText, CourseSheet, Domain, LabDefinition, LabQuizQuestion, Lang } from '../types/lab';
import { isLikelyFormula, MathFormula, MathText } from './MathFormula';

interface CourseModalProps {
  lab: LabDefinition;
  sheet: CourseSheet;
  lang: Lang;
  onClose: () => void;
}

type ModalTab = 'course' | 'quiz';

const DOMAIN_LABELS_AR: Record<Domain, string> = {
  Mécanique: 'الميكانيك',
  Électricité: 'الكهرباء',
  Optique: 'البصريات',
  Chimie: 'الكيمياء',
  Ondes: 'الموجات',
  Nucléaire: 'الفيزياء النووية',
  Matière: 'المادة',
};

const DOMAIN_FORMULA_POOL: { domain: Domain; eq: string }[] = [
  { domain: 'Électricité', eq: 'U = R · I' },
  { domain: 'Électricité', eq: 'τ = R · C' },
  { domain: 'Électricité', eq: 'T₀ = 2π · √(L · C)' },
  { domain: 'Optique', eq: '1/OA′ − 1/OA = 1/f′' },
  { domain: 'Optique', eq: 'θ = λ / a' },
  { domain: 'Optique', eq: 'n₁ · sin(i₁) = n₂ · sin(i₂)' },
  { domain: 'Mécanique', eq: 'P = m · g' },
  { domain: 'Mécanique', eq: 'T₀ = 2π · √(m / k)' },
  { domain: 'Mécanique', eq: 'Σ F = m · a' },
  { domain: 'Chimie', eq: 'Ca · Va = Cb · VbE' },
  { domain: 'Chimie', eq: 'Q = I · Δt = n(e⁻) · F' },
  { domain: 'Chimie', eq: 'v(t) = (1 / V) · (dx / dt)' },
  { domain: 'Ondes', eq: 'λ = v · T = v / N' },
  { domain: 'Ondes', eq: 'Δφ = 2π · d / λ' },
  { domain: 'Nucléaire', eq: 'N(t) = N₀ · e^(−λt)' },
  { domain: 'Nucléaire', eq: 't₁/₂ = ln(2) / λ' },
  { domain: 'Matière', eq: 'ρ = m / V' },
  { domain: 'Matière', eq: 'Q = m · c · ΔT' },
];

function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash * 31 + str.charCodeAt(i)) >>> 0;
  }
  return hash;
}

function normalizeEq(eq: string): string {
  return eq.toLowerCase().replace(/\s+/g, '');
}

function insertAtPosition<T>(distractors: T[], correctItem: T, correctIndex: number): T[] {
  const clamped = Math.max(0, Math.min(distractors.length, correctIndex));
  const result = [...distractors];
  result.splice(clamped, 0, correctItem);
  return result;
}

function buildFallbackQuiz(lab: LabDefinition, sheet: CourseSheet): LabQuizQuestion[] {
  const seed = hashString(lab.id);

  // Question 1: Fundamental relation based on lab.equations
  const primaryEq = lab.equations[0] ?? sheet.keyPoints[0]?.fr ?? 'U = R · I';
  const existingEqs = new Set(lab.equations.map(normalizeEq));
  existingEqs.add(normalizeEq(primaryEq));

  const otherDomainCandidates = DOMAIN_FORMULA_POOL.filter(
    (item) => item.domain !== lab.domain && !existingEqs.has(normalizeEq(item.eq))
  );

  // Pick 3 distractors from distinct domains deterministically
  const pickedDistractors: string[] = [];
  const usedDomains = new Set<Domain>();
  const offset = otherDomainCandidates.length > 0 ? seed % otherDomainCandidates.length : 0;

  for (let i = 0; i < otherDomainCandidates.length && pickedDistractors.length < 3; i++) {
    const candidate = otherDomainCandidates[(offset + i) % otherDomainCandidates.length];
    if (!usedDomains.has(candidate.domain)) {
      usedDomains.add(candidate.domain);
      pickedDistractors.push(candidate.eq);
    }
  }
  for (let i = 0; i < otherDomainCandidates.length && pickedDistractors.length < 3; i++) {
    const candidate = otherDomainCandidates[(offset + i) % otherDomainCandidates.length];
    if (!pickedDistractors.includes(candidate.eq)) {
      pickedDistractors.push(candidate.eq);
    }
  }

  const q1CorrectIndex = seed % (pickedDistractors.length + 1);
  const q1Options: BilingualText[] = insertAtPosition(
    pickedDistractors.map((eq) => ({ fr: eq, ar: eq })),
    { fr: primaryEq, ar: primaryEq },
    q1CorrectIndex
  );
  const q1Context = sheet.interpretations[1] ?? lab.hypothesis;

  const q1: LabQuizQuestion = {
    question: {
      fr: `Parmi les relations suivantes, laquelle est la loi fondamentale exploitée dans le TP « ${lab.title.fr} » ?`,
      ar: `من بين العلاقات التالية، ما هي العلاقة الأساسية المستثمرة في تجربة « ${lab.title.ar} »؟`,
    },
    options: q1Options,
    correctIndex: q1CorrectIndex,
    explanation: {
      fr: `La relation fondamentale de ce TP est « ${primaryEq} ». ${q1Context.fr}`,
      ar: `العلاقة الأساسية في هذه التجربة هي « ${primaryEq} ». ${q1Context.ar}`,
    },
  };

  // Question 2: Experimental observation & scientific interpretation
  const correctObs: BilingualText = sheet.observations[0] ?? lab.hypothesis;
  const primaryInterp: BilingualText = sheet.interpretations[0] ?? sheet.summary;

  const obsDistractors: BilingualText[] = [
    {
      fr: 'La variation des paramètres du montage n’a aucun effet sur les grandeurs mesurées.',
      ar: 'تغيير متغيرات التجربة ليس له أي تأثير على المقادير المقاسة.',
    },
    {
      fr: 'Les mesures expérimentales contredisent systématiquement les relations du programme officiel.',
      ar: 'القياسات التجريبية تتعارض دائماً مع العلاقات المقررة في البرنامج الرسمي.',
    },
    {
      fr: 'Le changement d’unités dans le Système International (SI) modifie la nature physique du phénomène.',
      ar: 'تغيير الوحدات في النظام العالمي (SI) يغيّر الطبيعة الفيزيائية للظاهرة المدروسة.',
    },
  ];

  const q2CorrectIndex = (seed + 1) % (obsDistractors.length + 1);
  const q2Options = insertAtPosition(obsDistractors, correctObs, q2CorrectIndex);

  const q2: LabQuizQuestion = {
    question: {
      fr: `Lors de la manipulation « ${lab.title.fr} », quel constat expérimental est scientifiquement exact ?`,
      ar: `أثناء إنجاز تجربة « ${lab.title.ar} »، ما هي الملاحظة التجريبية الصحيحة علمياً؟`,
    },
    options: q2Options,
    correctIndex: q2CorrectIndex,
    explanation: {
      fr: `Interprétation scientifique : ${primaryInterp.fr}`,
      ar: `التفسير العلمي : ${primaryInterp.ar}`,
    },
  };

  return [q1, q2];
}

export function CourseModal({ lab, sheet, lang, onClose }: CourseModalProps) {
  const isAr = lang === 'ar';
  const [activeTab, setActiveTab] = useState<ModalTab>('course');
  const [checked, setChecked] = useState<Record<number, boolean>>({});
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});

  useEffect(() => {
    setActiveTab('course');
    setChecked({});
    setSelectedAnswers({});
  }, [lab.id]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const hasOfficialQuiz = Boolean(sheet.quiz && sheet.quiz.length > 0);
  const examGuide = useMemo(() => getExamGuideForLab(lab.domain), [lab.domain]);
  const quizQuestions = useMemo<LabQuizQuestion[]>(
    () => (sheet.quiz && sheet.quiz.length > 0 ? sheet.quiz : buildFallbackQuiz(lab, sheet)),
    [lab, sheet]
  );

  const totalQuestions = quizQuestions.length;
  const answeredCount = Object.keys(selectedAnswers).length;
  const score = quizQuestions.reduce(
    (acc, q, idx) => acc + (selectedAnswers[idx] === q.correctIndex ? 1 : 0),
    0
  );
  const allAnswered = totalQuestions > 0 && answeredCount === totalQuestions;

  const handleSelectOption = (questionIdx: number, optionIdx: number) => {
    setSelectedAnswers((prev) => {
      if (prev[questionIdx] !== undefined) return prev;
      return { ...prev, [questionIdx]: optionIdx };
    });
  };

  const handleResetQuiz = () => {
    setSelectedAnswers({});
  };

  const scoreRatio = totalQuestions > 0 ? score / totalQuestions : 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        dir={isAr ? 'rtl' : 'ltr'}
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-700/80 bg-[#0f172a] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 bg-[#0d1426] px-6 py-4">
          <div className="min-w-0 space-y-1 text-start">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-sky-500/20 px-2.5 py-0.5 text-[11px] font-semibold text-sky-300">
                <BookOpen className="h-3 w-3 shrink-0" />
                {isAr ? 'المرجع الرسمي المغربي' : 'Référence officielle marocaine'}
              </span>
              <span dir="ltr" className="rounded bg-slate-800 px-2 py-0.5 font-mono text-[10px] text-slate-300">
                {sheet.stream} • {lab.semester}
              </span>
              <span dir="ltr" className="font-mono text-[10px] text-slate-500">{lab.curriculumId}</span>
            </div>
            <h2 className="text-lg font-bold text-white">
              {isAr ? lab.title.ar : lab.title.fr}
            </h2>
            <div className="text-sm font-medium text-sky-300/90" dir={isAr ? 'ltr' : 'rtl'}>
              {isAr ? lab.title.fr : lab.title.ar}
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 rounded-lg border border-slate-700 p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
            aria-label={isAr ? 'إغلاق' : 'Fermer'}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div
          role="tablist"
          aria-label={isAr ? 'أقسام بطاقة الدرس' : 'Sections de la fiche pédagogique'}
          className="flex flex-wrap items-center gap-2 border-b border-slate-800 bg-[#0b1020] px-6 py-2.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'course'}
            onClick={() => setActiveTab('course')}
            className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition ${
              activeTab === 'course'
                ? 'border-sky-500/50 bg-sky-500/20 text-sky-200'
                : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700 hover:text-slate-200'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5 shrink-0" />
            <span>{isAr ? 'بطاقة الدرس والملاحظات' : 'Fiche de cours & Constats'}</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'quiz'}
            onClick={() => setActiveTab('quiz')}
            className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition ${
              activeTab === 'quiz'
                ? 'border-emerald-500/50 bg-emerald-500/20 text-emerald-200'
                : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700 hover:text-slate-200'
            }`}
          >
            <GraduationCap className="h-3.5 w-3.5 shrink-0" />
            <span>{isAr ? 'اختبار تقييمي' : 'Quiz Examen'}</span>
            <span
              dir="ltr"
              className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                allAnswered
                  ? score === totalQuestions
                    ? 'bg-emerald-500/30 text-emerald-200'
                    : 'bg-amber-500/30 text-amber-200'
                  : 'bg-slate-800 text-slate-300'
              }`}
            >
              {allAnswered ? `${score}/${totalQuestions}` : isAr ? `${totalQuestions} س` : `${totalQuestions} Q`}
            </span>
          </button>
        </div>

        {/* Body */}
        <div className="space-y-4 overflow-y-auto overflow-x-hidden p-6 text-start text-sm">
          {activeTab === 'course' ? (
            <>
              {/* Official MEN Morocco Reference */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-800 bg-[#0b1020] px-3.5 py-2.5 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <FileText className="h-3.5 w-3.5 shrink-0 text-sky-400" />
                  <span className="font-medium">
                    {isAr ? 'المرجع الرسمي لوزارة التربية الوطنية المغربية' : 'Référentiel officiel MEN Maroc'}
                  </span>
                </div>
                <span className="inline-flex items-center rounded-full border border-sky-500/30 bg-sky-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-sky-300">
                  {isAr ? sheet.stream : `Programme ${sheet.stream}`}
                </span>
              </div>

              {/* Summary */}
              <div className="space-y-1.5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  {isAr ? 'ملخص الدرس' : 'Synthèse du cours'}
                </h3>
                <p className="leading-relaxed text-slate-200">
                  <MathText text={sheet.summary[lang]} />
                </p>
              </div>

              {/* Official Pedagogical Objectives */}
              {sheet.objectives && sheet.objectives.length > 0 && (
                <div className="space-y-1.5 rounded-xl border border-indigo-500/25 bg-indigo-500/5 p-4">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-indigo-300">
                    {isAr ? 'الأهداف البيداغوجية الرسمية' : 'Objectifs pédagogiques officiels'}
                  </h3>
                  <ul className="space-y-1 text-xs leading-relaxed text-slate-200">
                    {sheet.objectives.map((obj, i) => (
                      <li key={i}>
                        ✓ <MathText text={obj[lang]} />
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Key Formulas */}
              <div className="space-y-1.5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  {isAr ? 'القوانين والمفاهيم الأساسية' : 'Notions clés & relations officielles'}
                </h3>
                {lab.equations.length > 0 && (
                  <div className="flex flex-col gap-2 rounded-xl border border-emerald-500/25 bg-[#0b1020] p-3 text-emerald-300">
                    {lab.equations.map((eq, i) => (
                      <div
                        key={i}
                        dir="ltr"
                        className="overflow-x-auto rounded-lg border border-slate-800/80 bg-slate-900/60 px-3 py-2 text-left text-sm text-emerald-200"
                      >
                        <MathFormula expression={eq} />
                      </div>
                    ))}
                  </div>
                )}
                <div className="space-y-1.5 rounded-xl border border-slate-800 bg-[#0b1020] p-3 font-mono text-xs text-emerald-300">
                  {sheet.keyPoints.map((kp, i) => (
                    <div key={i} dir="auto" className="text-start leading-relaxed">
                      • {isLikelyFormula(kp[lang]) ? <MathFormula expression={kp[lang]} /> : kp[lang]}
                    </div>
                  ))}
                </div>
              </div>

              {/* Observations & Interpretations side by side */}
              <div className="grid gap-3 md:grid-cols-2">
                <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/5 p-4 text-start">
                  <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
                    <Eye className="h-4 w-4 shrink-0" />
                    <span>{isAr ? 'الملاحظات والاستنتاجات المنتظرة' : 'Constats attendus (Observations)'}</span>
                  </div>
                  <ul className="space-y-1.5 text-xs leading-relaxed text-slate-200">
                    {sheet.observations.map((obs, i) => (
                      <li key={i}>
                        • <MathText text={obs[lang]} />
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-sky-500/25 bg-sky-500/5 p-4 text-start">
                  <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-sky-300">
                    <Lightbulb className="h-4 w-4 shrink-0" />
                    <span>{isAr ? 'التفسيرات العلمية' : 'Interprétations scientifiques'}</span>
                  </div>
                  <ul className="space-y-1.5 text-xs leading-relaxed text-slate-200">
                    {sheet.interpretations.map((it, i) => (
                      <li key={i}>
                        • <MathText text={it[lang]} />
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Checklist to test */}
              <div className="rounded-xl border border-amber-500/25 bg-amber-500/5 p-4 text-start">
                <div className="mb-2 text-xs font-semibold text-amber-300">
                  {isAr ? 'ما يجب اختباره في المختبر الافتراضي' : 'Manipulations à tester & vérifier'}
                </div>
                <div className="space-y-2">
                  {sheet.toTest.map((item, i) => (
                    <button
                      type="button"
                      key={i}
                      onClick={() => setChecked((c) => ({ ...c, [i]: !c[i] }))}
                      className="flex w-full items-start gap-2 rounded-lg p-1.5 text-start text-xs text-slate-200 transition hover:bg-amber-500/10"
                    >
                      {checked[i] ? (
                        <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      ) : (
                        <Square className="mt-0.5 h-4 w-4 shrink-0 text-amber-400/70" />
                      )}
                      <span className={checked[i] ? 'text-slate-400 line-through' : ''}>
                        <MathText text={item[lang]} />
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Exam Tips & Common Traps Section */}
              <section
                aria-label={isAr ? 'نصائح الامتحان والأخطاء الشائعة' : "Astuces d'Examen & Pièges à éviter"}
                className="space-y-3.5 rounded-2xl border border-sky-200/80 bg-gradient-to-br from-slate-50 via-white to-sky-50/60 p-4 text-start shadow-sm dark:border-slate-700/80 dark:from-[#0d152a] dark:via-[#0b1020] dark:to-[#101a33]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 pb-2.5 dark:border-slate-800">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-sky-500/15 text-sky-600 dark:bg-sky-500/20 dark:text-sky-300">
                      <Compass className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="text-xs font-bold tracking-wide text-slate-900 dark:text-white sm:text-sm">
                        {isAr ? 'نصائح الامتحان والأخطاء الشائعة' : "Astuces d'Examen & Pièges à éviter"}
                      </h3>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        {isAr
                          ? `منهجية الإجابة في الامتحانات الوطنية والجهوية — مجال ${DOMAIN_LABELS_AR[lab.domain]}`
                          : `Méthodologie Bac / Brevet Maroc — Domaine ${lab.domain}`}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full border border-sky-300/70 bg-sky-100/80 px-2.5 py-0.5 text-[10px] font-semibold text-sky-800 dark:border-sky-500/30 dark:bg-sky-500/15 dark:text-sky-300">
                    {isAr ? 'الاستعداد للامتحان' : 'Spécial Examen'}
                  </span>
                </div>

                {/* 1. Méthodologie de résolution (3 numbered steps) */}
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-sky-700 dark:text-sky-300">
                    <Compass className="h-3.5 w-3.5 shrink-0" />
                    <span>{isAr ? 'منهجية الحل (3 خطوات أساسية)' : 'Méthodologie de résolution'}</span>
                  </div>
                  <ol className="grid gap-2">
                    {examGuide.methodology.map((step, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 rounded-xl border border-slate-200/80 bg-white/90 p-2.5 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-200"
                      >
                        <span
                          dir="ltr"
                          className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sky-600 font-mono text-[11px] font-bold text-white dark:bg-sky-500/25 dark:text-sky-300"
                        >
                          {i + 1}
                        </span>
                        <span className="min-w-0 flex-1">
                          <MathText text={step[lang]} />
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* 2. Pièges classiques à éviter (amber/rose callout cards) */}
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-rose-700 dark:text-rose-300">
                    <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                    <span>{isAr ? 'أخطاء وفخاخ شائعة يجب تجنبها' : 'Pièges classiques à éviter'}</span>
                  </div>
                  <div className="grid gap-2 sm:grid-cols-3">
                    {examGuide.traps.map((trap, i) => (
                      <div
                        key={i}
                        className={`flex items-start gap-2 rounded-xl border p-2.5 text-xs leading-relaxed ${
                          i % 2 === 0
                            ? 'border-amber-300/80 bg-amber-50/90 text-amber-950 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-100'
                            : 'border-rose-300/80 bg-rose-50/90 text-rose-950 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-100'
                        }`}
                      >
                        <AlertTriangle
                          className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                            i % 2 === 0
                              ? 'text-amber-600 dark:text-amber-400'
                              : 'text-rose-600 dark:text-rose-400'
                          }`}
                        />
                        <span className="min-w-0 flex-1">
                          <MathText text={trap[lang]} />
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 3. L'astuce du prof (emerald highlight box) */}
                <div className="flex items-start gap-2.5 rounded-xl border border-emerald-300/80 bg-emerald-50/90 p-3 text-xs leading-relaxed text-emerald-950 dark:border-emerald-500/35 dark:bg-emerald-500/10 dark:text-emerald-100">
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-700 dark:text-emerald-300">
                    <Lightbulb className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <div className="font-bold text-emerald-800 dark:text-emerald-300">
                      {isAr ? 'نصيحة الأستاذ الذهبية' : "L'astuce du prof"}
                    </div>
                    <p>
                      <MathText text={examGuide.proTip[lang]} />
                    </p>
                  </div>
                </div>
              </section>
            </>
          ) : (
            /* Quiz Examen Tab */
            <div className="space-y-4">
              {/* Quiz Progress / Header Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800 bg-[#0b1020] p-3.5">
                <div className="min-w-0 space-y-0.5 text-start">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-white">
                    <GraduationCap className="h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{isAr ? 'اختبار تقييمي — التحضير للامتحان' : 'Mini-Quiz Examen — Auto-évaluation'}</span>
                    {!hasOfficialQuiz && (
                      <span className="rounded bg-sky-500/15 px-1.5 py-0.5 text-[10px] font-medium text-sky-300">
                        {isAr ? 'مولّد من الدرس' : 'Synthèse auto'}
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-400">
                    {isAr ? (
                      <>
                        أجب عن الأسئلة للتحقق من فهمك (
                        <span dir="ltr" className="font-mono">
                          {answeredCount}/{totalQuestions}
                        </span>{' '}
                        تمت الإجابة عليها).
                      </>
                    ) : (
                      `Choisissez une réponse par question pour tester votre maîtrise (${answeredCount}/${totalQuestions} répondues).`
                    )}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <div className="inline-flex items-center gap-1 rounded-lg border border-slate-700/80 bg-[#0f172a] px-2.5 py-1 text-xs font-bold text-emerald-300">
                    <span>{isAr ? 'النتيجة :' : 'Score :'}</span>
                    <span dir="ltr" className="font-mono">
                      {score}/{totalQuestions}
                    </span>
                  </div>
                  {answeredCount > 0 && (
                    <button
                      type="button"
                      onClick={handleResetQuiz}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800/80 px-2.5 py-1 text-[11px] font-medium text-slate-200 transition hover:border-sky-500/50 hover:bg-slate-800"
                    >
                      <RotateCcw className="h-3 w-3 shrink-0" />
                      <span>{isAr ? 'إعادة' : 'Recommencer'}</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Final Score Banner */}
              {allAnswered && (
                <div
                  className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border p-4 ${
                    scoreRatio === 1
                      ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-100'
                      : scoreRatio >= 0.5
                        ? 'border-amber-500/50 bg-amber-500/15 text-amber-100'
                        : 'border-rose-500/50 bg-rose-500/15 text-rose-100'
                  }`}
                >
                  <div className="flex items-center gap-3 text-start">
                    <Award
                      className={`h-7 w-7 shrink-0 ${
                        scoreRatio === 1
                          ? 'text-emerald-400'
                          : scoreRatio >= 0.5
                            ? 'text-amber-400'
                            : 'text-rose-400'
                      }`}
                    />
                    <div>
                      <div className="flex items-center gap-1.5 text-sm font-bold">
                        <span>{isAr ? 'النتيجة النهائية :' : 'Score final :'}</span>
                        <span dir="ltr" className="font-mono">
                          {score}/{totalQuestions}
                        </span>
                      </div>
                      <div className="text-xs opacity-90">
                        {scoreRatio === 1
                          ? isAr
                            ? 'ممتاز! إتقان تام لقوانين وملاحظات هذه التجربة.'
                            : 'Excellent ! Maîtrise complète des lois et constats de ce TP.'
                          : scoreRatio >= 0.5
                            ? isAr
                              ? 'عمل جيد! راجع التفسيرات العلمية أسفله لتثبيت معارفك.'
                              : 'Bon travail ! Relisez les explications scientifiques ci-dessous pour consolider.'
                            : isAr
                              ? 'يحتاج إلى مراجعة: ارجع إلى بطاقة الدرس ثم أعد محاولة الاختبار.'
                              : 'À retravailler : consultez la fiche de cours puis réessayez le quiz.'}
                      </div>
                    </div>
                  </div>

                  {scoreRatio < 1 && (
                    <button
                      type="button"
                      onClick={() => setActiveTab('course')}
                      className="rounded-lg border border-white/20 bg-black/20 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-black/35"
                    >
                      {isAr ? 'مراجعة بطاقة الدرس' : 'Revoir la fiche de cours'}
                    </button>
                  )}
                </div>
              )}

              {/* Questions List */}
              <div className="space-y-4">
                {quizQuestions.map((q, qIdx) => {
                  const chosen = selectedAnswers[qIdx];
                  const isAnswered = chosen !== undefined;
                  const isCorrect = isAnswered && chosen === q.correctIndex;
                  const arLetters = ['أ', 'ب', 'ج', 'د', 'هـ', 'و'];

                  return (
                    <div
                      key={qIdx}
                      className="space-y-3 rounded-xl border border-slate-800 bg-[#0b1020] p-4 text-start"
                    >
                      <div className="flex items-start gap-2.5">
                        <span className="mt-0.5 inline-flex h-5 w-6 shrink-0 items-center justify-center rounded bg-sky-500/20 font-mono text-[11px] font-bold text-sky-300">
                          {isAr ? `س${qIdx + 1}` : `Q${qIdx + 1}`}
                        </span>
                        <h4 className="text-xs font-semibold leading-relaxed text-slate-100 sm:text-sm">
                          <MathText text={q.question[lang]} />
                        </h4>
                      </div>

                      <div className="grid gap-2">
                        {q.options.map((opt, optIdx) => {
                          const letter = isAr
                            ? arLetters[optIdx] ?? String.fromCharCode(65 + optIdx)
                            : String.fromCharCode(65 + optIdx);
                          const isThisCorrect = optIdx === q.correctIndex;
                          const isThisChosen = optIdx === chosen;

                          let stateStyle =
                            'border-slate-700/80 bg-[#0f172a] text-slate-200 hover:border-sky-500/50 hover:bg-slate-800/80';
                          if (isAnswered) {
                            if (isThisCorrect) {
                              stateStyle =
                                'border-emerald-500/70 bg-emerald-500/15 text-emerald-100';
                            } else if (isThisChosen) {
                              stateStyle = 'border-rose-500/70 bg-rose-500/15 text-rose-100';
                            } else {
                              stateStyle =
                                'border-slate-800/70 bg-[#0f172a]/50 text-slate-500 opacity-60';
                            }
                          }

                          return (
                            <button
                              type="button"
                              key={optIdx}
                              disabled={isAnswered}
                              onClick={() => handleSelectOption(qIdx, optIdx)}
                              className={`flex w-full items-center justify-between gap-3 rounded-lg border px-3 py-2.5 text-start text-xs transition disabled:cursor-default ${stateStyle}`}
                            >
                              <div className="flex min-w-0 items-start gap-2.5">
                                <span
                                  className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md font-mono text-[10px] font-bold ${
                                    isAnswered && isThisCorrect
                                      ? 'bg-emerald-500/30 text-emerald-200'
                                      : isAnswered && isThisChosen
                                        ? 'bg-rose-500/30 text-rose-200'
                                        : 'bg-slate-800 text-slate-300'
                                  }`}
                                >
                                  {letter}
                                </span>
                                <span dir="auto" className="text-start leading-relaxed">
                                  {isLikelyFormula(opt[lang]) ? (
                                    <MathFormula expression={opt[lang]} className="text-sm" />
                                  ) : (
                                    <MathText text={opt[lang]} />
                                  )}
                                </span>
                              </div>

                              {isAnswered && isThisCorrect && (
                                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                              )}
                              {isAnswered && isThisChosen && !isThisCorrect && (
                                <XCircle className="h-4 w-4 shrink-0 text-rose-400" />
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {/* Immediate Verdict + Scientific Explanation */}
                      {isAnswered && (
                        <div
                          className={`rounded-lg border p-3 text-start text-xs leading-relaxed ${
                            isCorrect
                              ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-100'
                              : 'border-rose-500/35 bg-rose-500/10 text-rose-100'
                          }`}
                        >
                          <div className="mb-1 flex items-center gap-1.5 font-semibold">
                            {isCorrect ? (
                              <>
                                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                                <span className="text-emerald-300">
                                  {isAr ? 'إجابة صحيحة!' : 'Bonne réponse !'}
                                </span>
                              </>
                            ) : (
                              <>
                                <XCircle className="h-3.5 w-3.5 shrink-0 text-rose-400" />
                                <span className="text-rose-300">
                                  {isAr ? 'إجابة خاطئة' : 'Réponse incorrecte'}
                                </span>
                              </>
                            )}
                          </div>
                          <div className="flex items-start gap-1.5 text-slate-200">
                            <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400" />
                            <span>
                              <MathText text={q.explanation[lang]} />
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
