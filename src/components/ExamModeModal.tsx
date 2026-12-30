import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  FileCheck2,
  GraduationCap,
  HelpCircle,
  RotateCcw,
  Sparkles,
  Trophy,
  X,
  XCircle,
} from 'lucide-react';
import { OFFICIAL_COURSES, OfficialCourseEntry } from '../data/courseCatalog';
import { ALL_LABS } from '../labs';
import { ALL_COURSE_SHEETS } from '../labs/pedagogyData';
import { BilingualText, Domain, LabDefinition, LabQuizQuestion, Lang } from '../types/lab';
import { playClick, playError, playSuccess, playVictory } from '../utils/soundFx';
import { isLikelyFormula, MathFormula, MathText } from './MathFormula';

export interface ExamModeModalProps {
  lang: Lang;
  level: string;
  stream: string;
  studentName?: string;
  onClose: () => void;
}

interface ExamQuestion extends LabQuizQuestion {
  id: string;
  courseTitle: BilingualText;
  domain: Domain;
  source: 'official' | 'generated';
}

interface MoroccanMention {
  label: BilingualText;
  badgeClass: string;
  ringClass: string;
  textClass: string;
}

const EXAM_DURATION_SEC = 10 * 60; // 10:00
const WARNING_THRESHOLD_SEC = 2 * 60; // 02:00
const MIN_EXAM_QUESTIONS = 5;
const MAX_EXAM_QUESTIONS = 8;

const DOMAIN_FORMULA_POOL: { domain: Domain; eq: string }[] = [
  { domain: 'Électricité', eq: 'U = R · I' },
  { domain: 'Électricité', eq: 'τ = R · C' },
  { domain: 'Électricité', eq: 'T₀ = 2π · √(L · C)' },
  { domain: 'Électricité', eq: 'P = U · I = R · I²' },
  { domain: 'Optique', eq: '1/OA′ − 1/OA = 1/f′' },
  { domain: 'Optique', eq: 'θ = λ / a' },
  { domain: 'Optique', eq: 'n₁ · sin(i₁) = n₂ · sin(i₂)' },
  { domain: 'Mécanique', eq: 'P = m · g' },
  { domain: 'Mécanique', eq: 'T₀ = 2π · √(m / k)' },
  { domain: 'Mécanique', eq: 'Σ F = m · a' },
  { domain: 'Mécanique', eq: 'Ec = ½ · m · v²' },
  { domain: 'Chimie', eq: 'Ca · Va = Cb · VbE' },
  { domain: 'Chimie', eq: 'C = n / V' },
  { domain: 'Chimie', eq: 'v(t) = (1 / V) · (dx / dt)' },
  { domain: 'Ondes', eq: 'λ = v · T = v / N' },
  { domain: 'Ondes', eq: 'v = d / Δt' },
  { domain: 'Nucléaire', eq: 'N(t) = N₀ · e^(−λt)' },
  { domain: 'Nucléaire', eq: 't₁/₂ = ln(2) / λ' },
  { domain: 'Matière', eq: 'ρ = m / V' },
  { domain: 'Matière', eq: 'Q = m · c · ΔT' },
];

const OBSERVATION_DISTRACTORS: BilingualText[] = [
  {
    fr: 'Les grandeurs mesurées restent toujours constantes quels que soient les paramètres modifiés.',
    ar: 'تبقى جميع المقادير المقاسة ثابتة دائماً مهما تغيرت متغيرات التجربة.',
  },
  {
    fr: 'Le phénomène observé est totalement indépendant des conditions initiales et des unités SI.',
    ar: 'الظاهرة الملاحظة مستقلة تماماً عن الشروط البدئية وعن الوحدات العالمية.',
  },
  {
    fr: 'La grandeur étudiée s’annule systématiquement dès que l’on lance l’expérience.',
    ar: 'ينعدم المقدار المدروس تلقائياً بمجرد انطلاق التجربة.',
  },
  {
    fr: 'Aucune relation reproductible ne relie les grandeurs physiques dans ce protocole.',
    ar: 'لا توجد أي علاقة قابلة للتكرار تربط بين المقادير الفيزيائية في هذا البروتوكول.',
  },
  {
    fr: 'La variation d’un paramètre produit toujours un effet aléatoire et imprévisible.',
    ar: 'يؤدي تغيير أحد المتغيرات دائماً إلى نتيجة عشوائية وغير قابلة للتوقع.',
  },
];

const CONCEPT_DISTRACTORS: BilingualText[] = [
  {
    fr: 'Cette loi ne s’applique jamais en laboratoire et ne peut pas être vérifiée par la mesure.',
    ar: 'هذا القانون لا يطبق أبداً في المختبر ولا يمكن التحقق منه بالقياس التجريبي.',
  },
  {
    fr: 'Les unités du Système International (SI) n’ont aucune influence sur le résultat numérique.',
    ar: 'لا تأثير لوحدات النظام العالمي (SI) على النتيجة العددية للقياس.',
  },
  {
    fr: 'Il suffit de changer tous les paramètres en même temps pour isoler l’influence d’une grandeur.',
    ar: 'يكفي تغيير جميع المتغيرات في نفس الوقت لعزل تأثير مقدار واحد.',
  },
  {
    fr: 'Le graphique expérimental ne permet jamais d’exploiter la loi physique associée.',
    ar: 'لا يسمح المنحنى التجريبي أبداً باستثمار القانون الفيزيائي المرتبط بالتجربة.',
  },
];

function seededRandom(seed: number): () => number {
  let state = seed >>> 0 || 1;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function hashString(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function shuffleArray<T>(items: T[], rand: () => number): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

function normalizeEq(eq: string): string {
  return eq.toLowerCase().replace(/\s+/g, '');
}

function formatTime(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function formatGrade20(grade: number): string {
  const rounded = Math.round(grade * 100) / 100;
  return Number.isInteger(rounded) ? `${rounded}` : rounded.toFixed(2).replace(/\.?0+$/, '');
}

function getMoroccanMention(grade20: number): MoroccanMention {
  if (grade20 >= 16) {
    return {
      label: { fr: 'Très Bien', ar: 'حسن جداً' },
      badgeClass:
        'bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-500/20 dark:text-emerald-200 dark:border-emerald-400/40',
      ringClass: 'ring-emerald-400/50 dark:ring-emerald-400/40',
      textClass: 'text-emerald-600 dark:text-emerald-300',
    };
  }
  if (grade20 >= 14) {
    return {
      label: { fr: 'Bien', ar: 'حسن' },
      badgeClass:
        'bg-sky-100 text-sky-800 border-sky-300 dark:bg-sky-500/20 dark:text-sky-200 dark:border-sky-400/40',
      ringClass: 'ring-sky-400/50 dark:ring-sky-400/40',
      textClass: 'text-sky-600 dark:text-sky-300',
    };
  }
  if (grade20 >= 12) {
    return {
      label: { fr: 'Assez Bien', ar: 'مستحسن' },
      badgeClass:
        'bg-indigo-100 text-indigo-800 border-indigo-300 dark:bg-indigo-500/20 dark:text-indigo-200 dark:border-indigo-400/40',
      ringClass: 'ring-indigo-400/50 dark:ring-indigo-400/40',
      textClass: 'text-indigo-600 dark:text-indigo-300',
    };
  }
  if (grade20 >= 10) {
    return {
      label: { fr: 'Passable', ar: 'مقبول' },
      badgeClass:
        'bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-500/20 dark:text-amber-200 dark:border-amber-400/40',
      ringClass: 'ring-amber-400/50 dark:ring-amber-400/40',
      textClass: 'text-amber-600 dark:text-amber-300',
    };
  }
  return {
    label: { fr: 'À renforcer', ar: 'يحتاج تقوية' },
    badgeClass:
      'bg-rose-100 text-rose-800 border-rose-300 dark:bg-rose-500/20 dark:text-rose-200 dark:border-rose-400/40',
    ringClass: 'ring-rose-400/50 dark:ring-rose-400/40',
    textClass: 'text-rose-600 dark:text-rose-300',
  };
}

function buildQuestionWithShuffledOptions(
  id: string,
  question: BilingualText,
  correctOption: BilingualText,
  distractors: BilingualText[],
  explanation: BilingualText,
  courseTitle: BilingualText,
  domain: Domain,
  source: 'official' | 'generated',
  rand: () => number
): ExamQuestion {
  const tagged = [
    { text: correctOption, isCorrect: true },
    ...distractors.slice(0, 3).map((d) => ({ text: d, isCorrect: false })),
  ];
  const shuffled = shuffleArray(tagged, rand);
  const correctIndex = shuffled.findIndex((item) => item.isCorrect);
  return {
    id,
    question,
    options: shuffled.map((item) => item.text),
    correctIndex: correctIndex >= 0 ? correctIndex : 0,
    explanation,
    courseTitle,
    domain,
    source,
  };
}

function buildExamQuestions(level: string, stream: string, attemptSeed: number): ExamQuestion[] {
  const rand = seededRandom(hashString(`${level}|${stream}|${attemptSeed}`));

  // 1. Récupérer les cours officiels de level + stream
  let courses: OfficialCourseEntry[] = OFFICIAL_COURSES.filter(
    (c) =>
      c.level === level &&
      (!stream || stream === 'all' || stream === 'Tous' || c.streams.includes(stream))
  );
  if (courses.length === 0) {
    courses = OFFICIAL_COURSES.filter((c) => c.level === level);
  }
  if (courses.length === 0) {
    courses = OFFICIAL_COURSES.slice(0, 8);
  }

  const labMap = new Map<string, LabDefinition>();
  for (const lab of ALL_LABS) {
    labMap.set(lab.id, lab);
  }

  // Mapper chaque labId unique à son cours officiel
  const labEntries: { labId: string; course: OfficialCourseEntry; lab?: LabDefinition }[] = [];
  const seenLabIds = new Set<string>();
  for (const course of courses) {
    for (const labId of course.labIds) {
      if (!seenLabIds.has(labId)) {
        seenLabIds.add(labId);
        labEntries.push({ labId, course, lab: labMap.get(labId) });
      }
    }
  }

  // 2. Collecter les questions quiz officielles depuis ALL_COURSE_SHEETS[labId]
  const officialQuestions: ExamQuestion[] = [];
  for (const entry of labEntries) {
    const sheet = ALL_COURSE_SHEETS[entry.labId];
    if (!sheet?.quiz || sheet.quiz.length === 0) continue;
    sheet.quiz.forEach((q, idx) => {
      const correctOption = q.options[q.correctIndex] ?? q.options[0];
      const distractors = q.options.filter((_, optIdx) => optIdx !== q.correctIndex);
      if (!correctOption || distractors.length === 0) return;
      officialQuestions.push(
        buildQuestionWithShuffledOptions(
          `official-${entry.labId}-${idx}`,
          q.question,
          correctOption,
          distractors,
          q.explanation,
          entry.course.title,
          entry.course.domain,
          'official',
          rand
        )
      );
    });
  }

  const shuffledOfficial = shuffleArray(officialQuestions, rand);
  const selected: ExamQuestion[] = shuffledOfficial.slice(0, MAX_EXAM_QUESTIONS);

  // 3. Si moins de 5 questions (ou pour atteindre un examen riche de 6 à 8 questions),
  //    compléter proprement avec des questions auto-générées sur les formules / constats des TP de cette classe
  const desiredCount = Math.min(
    MAX_EXAM_QUESTIONS,
    Math.max(MIN_EXAM_QUESTIONS, Math.min(7, labEntries.length + 2))
  );

  if (selected.length < MIN_EXAM_QUESTIONS || selected.length < desiredCount) {
    const generatedPool: ExamQuestion[] = [];
    const shuffledEntries = shuffleArray(labEntries, rand);

    // Passe 1 : Questions sur les formules / relations fondamentales
    for (const entry of shuffledEntries) {
      const lab = entry.lab;
      const sheet = ALL_COURSE_SHEETS[entry.labId];
      const primaryEq = lab?.equations?.[0];
      if (!primaryEq) continue;

      const existingEqs = new Set((lab?.equations ?? []).map(normalizeEq));
      const candidateDistractors = shuffleArray(
        DOMAIN_FORMULA_POOL.filter(
          (item) => item.domain !== entry.course.domain && !existingEqs.has(normalizeEq(item.eq))
        ),
        rand
      );

      const pickedEqs: string[] = [];
      const usedDomains = new Set<Domain>();
      for (const cand of candidateDistractors) {
        if (pickedEqs.length >= 3) break;
        if (!usedDomains.has(cand.domain)) {
          usedDomains.add(cand.domain);
          pickedEqs.push(cand.eq);
        }
      }
      for (const cand of candidateDistractors) {
        if (pickedEqs.length >= 3) break;
        if (!pickedEqs.includes(cand.eq)) {
          pickedEqs.push(cand.eq);
        }
      }

      if (pickedEqs.length < 3) continue;

      const contextText = sheet?.interpretations?.[0] ?? lab?.hypothesis ?? {
        fr: `Cette relation traduit la loi physique étudiée dans « ${entry.course.title.fr} ».`,
        ar: `تعبر هذه العلاقة عن القانون الفيزيائي المدروس في « ${entry.course.title.ar} ».`,
      };

      generatedPool.push(
        buildQuestionWithShuffledOptions(
          `gen-formula-${entry.labId}`,
          {
            fr: `Parmi les relations suivantes, laquelle est exploitée dans le cours « ${entry.course.title.fr} » ?`,
            ar: `من بين العلاقات التالية، أي علاقة تُستثمر في درس « ${entry.course.title.ar} »؟`,
          },
          { fr: primaryEq, ar: primaryEq },
          pickedEqs.map((eq) => ({ fr: eq, ar: eq })),
          {
            fr: `La relation exacte de ce chapitre est « ${primaryEq} ». ${contextText.fr}`,
            ar: `العلاقة الصحيحة في هذا الدرس هي « ${primaryEq} ». ${contextText.ar}`,
          },
          entry.course.title,
          entry.course.domain,
          'generated',
          rand
        )
      );
    }

    // Passe 2 : Questions sur les constats expérimentaux / observations des TP
    for (const entry of shuffledEntries) {
      const lab = entry.lab;
      const sheet = ALL_COURSE_SHEETS[entry.labId];
      const obs: BilingualText | undefined = sheet?.observations?.[0] ?? lab?.hypothesis;
      if (!obs) continue;

      const interp: BilingualText = sheet?.interpretations?.[0] ?? sheet?.summary ?? obs;
      const distractors = shuffleArray(OBSERVATION_DISTRACTORS, rand).slice(0, 3);

      generatedPool.push(
        buildQuestionWithShuffledOptions(
          `gen-obs-${entry.labId}`,
          {
            fr: `Lors du TP « ${entry.course.title.fr} », quel constat expérimental est exact ?`,
            ar: `أثناء تجربة « ${entry.course.title.ar} »، ما هي الملاحظة التجريبية الصحيحة؟`,
          },
          obs,
          distractors,
          {
            fr: `${obs.fr} — ${interp.fr}`,
            ar: `${obs.ar} — ${interp.ar}`,
          },
          entry.course.title,
          entry.course.domain,
          'generated',
          rand
        )
      );
    }

    // Passe 3 : Questions sur les points clés / objectifs si encore nécessaire
    for (const entry of shuffledEntries) {
      const sheet = ALL_COURSE_SHEETS[entry.labId];
      const keyPoint: BilingualText | undefined =
        sheet?.keyPoints?.[1] ?? sheet?.objectives?.[0] ?? sheet?.keyPoints?.[0];
      if (!keyPoint) continue;

      const distractors = shuffleArray(CONCEPT_DISTRACTORS, rand).slice(0, 3);

      generatedPool.push(
        buildQuestionWithShuffledOptions(
          `gen-concept-${entry.labId}`,
          {
            fr: `Quelle affirmation résume correctement un point clé du cours « ${entry.course.title.fr} » ?`,
            ar: `أي عبارة تلخص بشكل صحيح فكرة أساسية في درس « ${entry.course.title.ar} »؟`,
          },
          keyPoint,
          distractors,
          {
            fr: `À retenir pour ce cours : ${keyPoint.fr}`,
            ar: `للخلاصة في هذا الدرس : ${keyPoint.ar}`,
          },
          entry.course.title,
          entry.course.domain,
          'generated',
          rand
        )
      );
    }

    const shuffledGenerated = shuffleArray(generatedPool, rand);
    for (const q of shuffledGenerated) {
      if (selected.length >= desiredCount) break;
      selected.push(q);
    }
  }

  return selected.slice(0, MAX_EXAM_QUESTIONS);
}

export function ExamModeModal({
  lang,
  level,
  stream,
  studentName,
  onClose,
}: ExamModeModalProps) {
  const isAr = lang === 'ar';

  const [attemptSeed, setAttemptSeed] = useState<number>(() => Date.now());
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [remainingSec, setRemainingSec] = useState(EXAM_DURATION_SEC);
  const [phase, setPhase] = useState<'running' | 'result'>('running');
  const [timedOut, setTimedOut] = useState(false);

  const questions = useMemo(
    () => buildExamQuestions(level, stream, attemptSeed),
    [level, stream, attemptSeed]
  );

  const finishCalledRef = useRef(false);

  const finishExam = useCallback(
    (expired: boolean, currentAnswers: Record<string, number>) => {
      if (finishCalledRef.current) return;
      finishCalledRef.current = true;
      setTimedOut(expired);
      setPhase('result');

      const total = questions.length;
      const correctCount = questions.reduce((acc, q) => {
        return acc + (currentAnswers[q.id] === q.correctIndex ? 1 : 0);
      }, 0);
      const grade20 = total > 0 ? (correctCount / total) * 20 : 0;

      if (grade20 >= 14) {
        playVictory();
      } else if (grade20 >= 10) {
        playSuccess();
      } else {
        playError();
      }
    },
    [questions]
  );

  // Garder une référence fraîche sur answers pour la fin automatique à 0:00
  const answersRef = useRef(answers);
  answersRef.current = answers;

  // Chronomètre en direct (10:00 -> 0:00)
  useEffect(() => {
    if (phase !== 'running') return;
    const intervalId = window.setInterval(() => {
      setRemainingSec((prev) => {
        if (prev <= 1) {
          window.clearInterval(intervalId);
          finishExam(true, answersRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [phase, finishExam]);

  // Touche Échap pour fermer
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

  const totalQuestions = questions.length;
  const answeredCount = Object.keys(answers).length;
  const currentQuestion = questions[currentIndex];
  const isLowTime = remainingSec <= WARNING_THRESHOLD_SEC;
  const timeProgressPct = Math.max(0, Math.min(100, (remainingSec / EXAM_DURATION_SEC) * 100));

  const score = useMemo(() => {
    return questions.reduce((acc, q) => acc + (answers[q.id] === q.correctIndex ? 1 : 0), 0);
  }, [questions, answers]);

  const grade20 = totalQuestions > 0 ? (score / totalQuestions) * 20 : 0;
  const mention = getMoroccanMention(grade20);
  const elapsedSec = EXAM_DURATION_SEC - remainingSec;

  const handleSelectOption = (questionId: string, optionIndex: number) => {
    if (phase !== 'running') return;
    playClick();
    setAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const handlePrev = () => {
    if (currentIndex <= 0) return;
    playClick();
    setCurrentIndex((i) => i - 1);
  };

  const handleNext = () => {
    if (currentIndex >= totalQuestions - 1) return;
    playClick();
    setCurrentIndex((i) => i + 1);
  };

  const handleJumpTo = (idx: number) => {
    playClick();
    setCurrentIndex(idx);
  };

  const handleSubmitExam = () => {
    playClick();
    finishExam(false, answers);
  };

  const handleRestartExam = () => {
    playClick();
    finishCalledRef.current = false;
    setAnswers({});
    setCurrentIndex(0);
    setRemainingSec(EXAM_DURATION_SEC);
    setTimedOut(false);
    setPhase('running');
    setAttemptSeed((s) => s + 1);
  };

  const handleClose = () => {
    playClick();
    onClose();
  };

  const streamLabel =
    stream && stream !== 'all' && stream !== 'Tous'
      ? stream
      : isAr
        ? 'مشترك'
        : 'Commun';

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-3 sm:p-5 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={isAr ? 'محاكاة الامتحان الموقوت' : 'Simulateur d’examen chronométré'}
    >
      <div className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-2xl dark:border-slate-700/80 dark:bg-slate-900 dark:text-slate-100">
        {/* En-tête officiel Examen */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-gradient-to-r from-indigo-50 via-white to-sky-50 px-5 py-4 dark:border-slate-800 dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950/40">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-md shadow-indigo-500/25 dark:bg-indigo-500">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-base font-bold tracking-tight text-slate-900 sm:text-lg dark:text-white">
                  {isAr
                    ? 'محاكاة الامتحان الموقوت (النقطة على 20)'
                    : 'Simulateur d’Examen Chronométré (Noté sur 20)'}
                </h2>
                <span className="inline-flex items-center rounded-full border border-indigo-200 bg-indigo-100/80 px-2.5 py-0.5 text-xs font-semibold text-indigo-800 dark:border-indigo-400/30 dark:bg-indigo-500/20 dark:text-indigo-200">
                  {level} • {streamLabel}
                </span>
              </div>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                {studentName
                  ? isAr
                    ? `المترشح(ة) : ${studentName} — برنامج الفيزياء والكيمياء المغربي`
                    : `Candidat(e) : ${studentName} — Programme Officiel Marocain`
                  : isAr
                  ? 'اختبار وطني تجريبي في الفيزياء والكيمياء — مسلك دولي / عام'
                  : 'Épreuve officielle simulée de Physique-Chimie — BIOF / Programme Marocain'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Chronomètre en direct */}
            <div
              className={`flex items-center gap-2 rounded-xl border px-3.5 py-2 font-mono text-sm font-bold transition-colors ${
                phase === 'result'
                  ? 'border-slate-200 bg-slate-100 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  : isLowTime
                  ? 'animate-pulse border-orange-400 bg-orange-50 text-orange-700 dark:border-orange-500/60 dark:bg-orange-500/20 dark:text-orange-300'
                  : 'border-sky-200 bg-sky-50 text-sky-800 dark:border-sky-500/40 dark:bg-sky-500/15 dark:text-sky-200'
              }`}
            >
              <Clock className="h-4 w-4 shrink-0" />
              <span>{formatTime(remainingSec)}</span>
            </div>

            <button
              type="button"
              onClick={handleClose}
              className="rounded-xl border border-slate-200 bg-white p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-white"
              aria-label={isAr ? 'إغلاق' : 'Fermer'}
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Barre de progression du chronomètre */}
        <div className="h-1.5 w-full bg-slate-200 dark:bg-slate-800">
          <div
            className={`h-full transition-all duration-500 ${
              isLowTime
                ? 'bg-gradient-to-r from-orange-500 to-amber-500'
                : 'bg-gradient-to-r from-indigo-500 via-sky-500 to-emerald-500'
            }`}
            style={{ width: `${timeProgressPct}%` }}
          />
        </div>

        {/* Corps principal */}
        {phase === 'running' && currentQuestion ? (
          <>
            <div key="exam-running-scroll" className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
              {/* Barre de navigation rapide par question */}
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-3 dark:border-slate-800 dark:bg-slate-800/50">
                <div className="flex flex-wrap items-center gap-1.5">
                  {questions.map((q, idx) => {
                    const isCurrent = idx === currentIndex;
                    const isAnswered = answers[q.id] !== undefined;
                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => handleJumpTo(idx)}
                        className={`flex h-8 w-8 items-center justify-center rounded-lg text-xs font-bold transition ${
                          isCurrent
                            ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-500/30 ring-2 ring-indigo-300 dark:bg-indigo-500 dark:ring-indigo-400/50'
                            : isAnswered
                            ? 'border border-emerald-300 bg-emerald-100 text-emerald-800 hover:bg-emerald-200 dark:border-emerald-500/40 dark:bg-emerald-500/20 dark:text-emerald-200'
                            : 'border border-slate-300 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                        }`}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300">
                  <HelpCircle className="h-4 w-4 text-indigo-500 dark:text-indigo-400" />
                  <span>
                    {isAr
                      ? `تمت الإجابة على ${answeredCount} من ${totalQuestions}`
                      : `${answeredCount} / ${totalQuestions} répondues`}
                  </span>
                </div>
              </div>

              {/* Carte de la question active */}
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
                    <BookOpen className="h-3.5 w-3.5" />
                    {currentQuestion.courseTitle[lang]}
                  </span>
                  <span className="rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                    {isAr ? (
                      <>
                        السؤال{' '}
                        <span dir="ltr" className="inline-block font-mono">
                          {currentIndex + 1} / {totalQuestions}
                        </span>
                      </>
                    ) : (
                      `Question ${currentIndex + 1} / ${totalQuestions}`
                    )}
                  </span>
                </div>

                <h3 className="mb-5 text-base font-bold leading-relaxed text-slate-900 sm:text-lg dark:text-white">
                  <MathText text={currentQuestion.question[lang]} />
                </h3>

                {/* Options de réponse */}
                <div className="space-y-2.5">
                  {currentQuestion.options.map((opt, optIdx) => {
                    const isSelected = answers[currentQuestion.id] === optIdx;
                    const arLetters = ['أ', 'ب', 'ج', 'د'];
                    const letter = isAr
                      ? arLetters[optIdx] ?? String.fromCharCode(65 + optIdx)
                      : String.fromCharCode(65 + optIdx);
                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() => handleSelectOption(currentQuestion.id, optIdx)}
                        className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-start transition-all ${
                          isSelected
                            ? 'border-indigo-500 bg-indigo-50/90 text-indigo-950 shadow-sm ring-2 ring-indigo-500/20 dark:border-indigo-400 dark:bg-indigo-500/20 dark:text-white'
                            : 'border-slate-200 bg-slate-50/60 text-slate-800 hover:border-indigo-300 hover:bg-indigo-50/40 dark:border-slate-700/80 dark:bg-slate-800/60 dark:text-slate-200 dark:hover:border-indigo-500/50 dark:hover:bg-slate-800'
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                            isSelected
                              ? 'bg-indigo-600 text-white dark:bg-indigo-500'
                              : 'border border-slate-300 bg-white text-slate-600 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-300'
                          }`}
                        >
                          {letter}
                        </span>
                        <span className="flex-1 text-sm leading-relaxed sm:text-base">
                          {currentQuestion.id.startsWith('gen-formula-') || isLikelyFormula(opt[lang]) ? (
                            <MathFormula expression={opt[lang]} />
                          ) : (
                            <MathText text={opt[lang]} />
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {isLowTime && (
                <div className="mt-4 flex items-center gap-2 rounded-xl border border-orange-300 bg-orange-50 px-4 py-2.5 text-xs font-medium text-orange-800 dark:border-orange-500/40 dark:bg-orange-500/15 dark:text-orange-200">
                  <Clock className="h-4 w-4 shrink-0" />
                  <span>
                    {isAr
                      ? 'تنبيه : تبقى أقل من دقيقتين! سينتهي الامتحان تلقائياً عند 00:00.'
                      : 'Attention : il reste moins de 2 minutes ! L’examen se terminera automatiquement à 00:00.'}
                  </span>
                </div>
              )}
            </div>

            {/* Pied de page navigation + bouton Terminer et corriger */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 px-5 py-3.5 dark:border-slate-800 dark:bg-slate-900/95">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  disabled={currentIndex === 0}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-45 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                >
                  {isAr ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
                  {isAr ? 'السابق' : 'Précédent'}
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  disabled={currentIndex >= totalQuestions - 1}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-45 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                >
                  {isAr ? 'التالي' : 'Suivant'}
                  {isAr ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                </button>
              </div>

              <button
                type="button"
                onClick={handleSubmitExam}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-emerald-600/20 transition hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-400 dark:text-slate-950"
              >
                <FileCheck2 className="h-4 w-4" />
                {isAr ? 'إنهاء وتصحيح الامتحان' : 'Terminer et corriger'}
              </button>
            </div>
          </>
        ) : (
          /* Écran Résultat Marocain officiel sur / 20 */
          <>
            <div key="exam-result-scroll" className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
              {/* Carte de note officielle */}
              <div
                className={`mb-6 rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-indigo-50/70 p-5 shadow-sm ring-2 dark:border-slate-700/80 dark:from-slate-800/80 dark:via-slate-900 dark:to-indigo-950/30 ${mention.ringClass}`}
              >
                <div className="flex flex-col items-center justify-between gap-5 sm:flex-row">
                  <div className="flex items-center gap-4">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-indigo-600/10 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-300">
                      {grade20 >= 14 ? (
                        <Trophy className="h-9 w-9 text-amber-500 dark:text-amber-400" />
                      ) : (
                        <Award className="h-9 w-9" />
                      )}
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          {isAr ? 'النتيجة الرسمية للامتحان' : 'Résultat Officiel de l’Examen'}
                        </span>
                        {timedOut && (
                          <span className="rounded-full bg-orange-100 px-2 py-0.5 text-[11px] font-semibold text-orange-800 dark:bg-orange-500/20 dark:text-orange-300">
                            {isAr ? 'انتهى الوقت' : 'Temps écoulé'}
                          </span>
                        )}
                      </div>
                      <div dir="ltr" className="mt-1 inline-flex items-baseline gap-2">
                        <span className={`text-4xl font-extrabold tracking-tight ${mention.textClass}`}>
                          {formatGrade20(grade20)}
                        </span>
                        <span className="text-lg font-bold text-slate-400 dark:text-slate-500">
                          / 20
                        </span>
                      </div>
                      <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
                        <span>
                          {isAr ? (
                            <>
                              الإجابات الصحيحة :{' '}
                              <span dir="ltr" className="inline-block font-mono">
                                {score} / {totalQuestions}
                              </span>
                            </>
                          ) : (
                            `Bonnes réponses : ${score} / ${totalQuestions}`
                          )}
                        </span>
                        <span>•</span>
                        <span>
                          {isAr
                            ? `المدة المستغرقة : ${formatTime(elapsedSec)}`
                            : `Temps utilisé : ${formatTime(elapsedSec)}`}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Badge Mention Marocaine */}
                  <div className="flex flex-col items-center gap-1.5 sm:items-end">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {isAr ? 'الميزة' : 'Mention'}
                    </span>
                    <div
                      className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-base font-extrabold ${mention.badgeClass}`}
                    >
                      <Sparkles className="h-4 w-4" />
                      <span>{mention.label[lang]}</span>
                    </div>
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      {isAr ? mention.label.fr : mention.label.ar}
                    </span>
                  </div>
                </div>
              </div>

              {/* Correction détaillée question par question */}
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  {isAr
                    ? 'التصحيح المفصل سؤالاً بسؤال'
                    : 'Correction détaillée question par question'}
                </h3>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {isAr ? `${totalQuestions} أسئلة` : `${totalQuestions} questions`}
                </span>
              </div>

              <div className="space-y-3.5">
                {questions.map((q, idx) => {
                  const chosenIndex = answers[q.id];
                  const isCorrect = chosenIndex === q.correctIndex;
                  const isUnanswered = chosenIndex === undefined;
                  const correctOpt = q.options[q.correctIndex];
                  const chosenOpt = !isUnanswered ? q.options[chosenIndex] : undefined;

                  return (
                    <div
                      key={q.id}
                      className={`rounded-2xl border p-4 transition ${
                        isCorrect
                          ? 'border-emerald-200 bg-emerald-50/50 dark:border-emerald-500/30 dark:bg-emerald-500/10'
                          : 'border-rose-200 bg-rose-50/50 dark:border-rose-500/30 dark:bg-rose-500/10'
                      }`}
                    >
                      <div className="mb-2 flex items-start justify-between gap-3">
                        <div className="flex items-start gap-2.5">
                          {isCorrect ? (
                            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                          ) : (
                            <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" />
                          )}
                          <div>
                            <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                              {isAr ? `س${idx + 1}` : `Q${idx + 1}`} • {q.courseTitle[lang]}
                            </div>
                            <p className="mt-0.5 text-sm font-bold text-slate-900 dark:text-white">
                              <MathText text={q.question[lang]} />
                            </p>
                          </div>
                        </div>
                        <span
                          className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-bold ${
                            isCorrect
                              ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-200'
                              : 'bg-rose-100 text-rose-800 dark:bg-rose-500/20 dark:text-rose-200'
                          }`}
                        >
                          {isCorrect
                            ? isAr
                              ? 'صحيح'
                              : 'Correct'
                            : isUnanswered
                            ? isAr
                              ? 'بدون إجابة'
                              : 'Non répondu'
                            : isAr
                            ? 'خطأ'
                            : 'Incorrect'}
                        </span>
                      </div>

                      <div className="mt-2.5 space-y-1.5 text-xs sm:text-sm">
                        {!isCorrect && (
                          <div className="rounded-lg bg-white/80 px-3 py-2 text-rose-800 dark:bg-slate-900/60 dark:text-rose-200">
                            <span className="font-semibold">
                              {isAr ? 'إجابتك : ' : 'Votre réponse : '}
                            </span>
                            <span>
                              {chosenOpt ? (
                                q.id.startsWith('gen-formula-') || isLikelyFormula(chosenOpt[lang]) ? (
                                  <MathFormula expression={chosenOpt[lang]} />
                                ) : (
                                  <MathText text={chosenOpt[lang]} />
                                )
                              ) : isAr ? (
                                'لم يتم اختيار أي إجابة'
                              ) : (
                                'Aucune réponse sélectionnée'
                              )}
                            </span>
                          </div>
                        )}
                        <div className="rounded-lg bg-white/80 px-3 py-2 text-emerald-800 dark:bg-slate-900/60 dark:text-emerald-200">
                          <span className="font-semibold">
                            {isAr ? 'الجواب الصحيح : ' : 'Bonne réponse : '}
                          </span>
                          <span>
                            {correctOpt ? (
                              q.id.startsWith('gen-formula-') || isLikelyFormula(correctOpt[lang]) ? (
                                <MathFormula expression={correctOpt[lang]} />
                              ) : (
                                <MathText text={correctOpt[lang]} />
                              )
                            ) : (
                              ''
                            )}
                          </span>
                        </div>
                        <div className="rounded-lg border border-slate-200/80 bg-white/90 px-3 py-2 text-slate-700 dark:border-slate-700/70 dark:bg-slate-900/80 dark:text-slate-300">
                          <span className="font-semibold text-indigo-700 dark:text-indigo-300">
                            {isAr ? 'الشرح البيداغوجي : ' : 'Explication pédagogique : '}
                          </span>
                          <span>
                            <MathText text={q.explanation[lang]} />
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Pied de page Résultat : Refaire / Fermer */}
            <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 bg-slate-50 px-5 py-3.5 dark:border-slate-800 dark:bg-slate-900/95">
              <button
                type="button"
                onClick={handleRestartExam}
                className="inline-flex items-center gap-2 rounded-xl border border-indigo-300 bg-indigo-50 px-4 py-2.5 text-sm font-bold text-indigo-700 transition hover:bg-indigo-100 dark:border-indigo-500/40 dark:bg-indigo-500/20 dark:text-indigo-200 dark:hover:bg-indigo-500/30"
              >
                <RotateCcw className="h-4 w-4" />
                {isAr ? 'إعادة الامتحان' : 'Refaire l’examen'}
              </button>
              <button
                type="button"
                onClick={handleClose}
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
              >
                {isAr ? 'إغلاق' : 'Fermer'}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default ExamModeModal;
