import { useState } from 'react';
import {
  ArrowRight,
  Atom,
  BookOpenCheck,
  Box,
  Check,
  GraduationCap,
  Languages,
  Moon,
  Sparkles,
  Sun,
  User,
} from 'lucide-react';
import { Cycle, Lang } from '../types/lab';
import { PhysicsBackdrop } from './PhysicsBackdrop';

export type UserRole = 'student' | 'teacher';

export interface StudentProfile {
  name: string;
  role: UserRole;
  cycle: Cycle;
  level: string;
  stream: string;
}

interface WelcomeScreenProps {
  lang: Lang;
  onToggleLang: () => void;
  theme?: 'light' | 'dark';
  onToggleTheme?: () => void;
  initialProfile?: StudentProfile | null;
  onStart: (profile: StudentProfile) => void;
}

interface CycleColumn {
  cycle: Cycle;
  titleFr: string;
  titleAr: string;
  subtitleFr: string;
  subtitleAr: string;
  levels: string[];
  accentBorder: string;
  accentBg: string;
  accentText: string;
  accentCheck: string;
  pillActive: string;
}

const CYCLE_COLUMNS: CycleColumn[] = [
  {
    cycle: 'Primaire',
    titleFr: 'Primaire',
    titleAr: 'السلك الابتدائي',
    subtitleFr: 'Éveil Scientifique',
    subtitleAr: 'النشاط العلمي',
    levels: ['1AP', '2AP', '3AP', '4AP', '5AP', '6AP'],
    accentBorder: 'border-emerald-400/80 dark:border-emerald-500/50',
    accentBg: 'bg-emerald-50/75 dark:bg-emerald-500/[0.07]',
    accentText: 'text-emerald-700 dark:text-emerald-300',
    accentCheck: 'bg-emerald-600 text-white dark:bg-white/10 dark:text-white',
    pillActive:
      'border-emerald-500 bg-emerald-600 text-white shadow-sm shadow-emerald-600/25 dark:border-emerald-400 dark:bg-emerald-500/25 dark:text-emerald-100 dark:shadow-emerald-500/20',
  },
  {
    cycle: 'Collège',
    titleFr: 'Collège',
    titleAr: 'السلك الإعدادي',
    subtitleFr: 'Physique-Chimie',
    subtitleAr: 'الفيزياء والكيمياء',
    levels: ['1AC', '2AC', '3AC'],
    accentBorder: 'border-sky-400/80 dark:border-sky-500/50',
    accentBg: 'bg-sky-50/75 dark:bg-sky-500/[0.07]',
    accentText: 'text-sky-700 dark:text-sky-300',
    accentCheck: 'bg-sky-600 text-white dark:bg-white/10 dark:text-white',
    pillActive:
      'border-sky-500 bg-sky-600 text-white shadow-sm shadow-sky-600/25 dark:border-sky-400 dark:bg-sky-500/25 dark:text-sky-100 dark:shadow-sky-500/20',
  },
  {
    cycle: 'Lycée',
    titleFr: 'Lycée',
    titleAr: 'الثانوي التأهيلي',
    subtitleFr: 'Tronc Commun & Bac BIOF',
    subtitleAr: 'الجذع المشترك والباكالوريا',
    levels: ['TC', '1BAC', '2BAC'],
    accentBorder: 'border-indigo-400/80 dark:border-indigo-500/50',
    accentBg: 'bg-indigo-50/75 dark:bg-indigo-500/[0.08]',
    accentText: 'text-indigo-700 dark:text-indigo-300',
    accentCheck: 'bg-indigo-600 text-white dark:bg-white/10 dark:text-white',
    pillActive:
      'border-indigo-500 bg-indigo-600 text-white shadow-sm shadow-indigo-600/25 dark:border-indigo-400 dark:bg-indigo-500/25 dark:text-indigo-100 dark:shadow-indigo-500/20',
  },
];

const STREAMS_BY_LEVEL: Record<string, { value: string; shortFr: string; fr: string; ar: string }[]> = {
  TC: [
    { value: 'TCS', shortFr: 'TCS', fr: 'Tronc Commun Scientifique', ar: 'الجذع المشترك العلمي (TCS)' },
    { value: 'TCT', shortFr: 'TCT', fr: 'Tronc Commun Technologique', ar: 'الجذع المشترك التكنولوجي (TCT)' },
  ],
  '1BAC': [
    { value: 'Sc. Ex', shortFr: 'Sc. Ex', fr: 'Sciences Expérimentales', ar: 'العلوم التجريبية (Sc. Ex)' },
    { value: 'SM', shortFr: 'SM', fr: 'Sciences Mathématiques', ar: 'العلوم الرياضية (SM)' },
  ],
  '2BAC': [
    { value: 'PC', shortFr: 'PC', fr: 'Sciences Physiques', ar: 'العلوم الفيزيائية (PC)' },
    { value: 'SVT', shortFr: 'SVT', fr: 'Sciences de la Vie et de la Terre', ar: 'علوم الحياة والأرض (SVT)' },
    { value: 'SM', shortFr: 'SM', fr: 'Sciences Mathématiques', ar: 'العلوم الرياضية (SM)' },
  ],
};

function resolveInitialLevel(initialProfile?: StudentProfile | null): {
  cycle: Cycle;
  level: string;
  stream: string;
} {
  if (!initialProfile) {
    return { cycle: 'Lycée', level: '2BAC', stream: 'PC' };
  }
  const col = CYCLE_COLUMNS.find((c) => c.levels.includes(initialProfile.level));
  if (col) {
    const streams = STREAMS_BY_LEVEL[initialProfile.level];
    const validStream =
      streams?.find((s) => s.value === initialProfile.stream)?.value ??
      (streams ? streams[0].value : 'Commun');
    return { cycle: col.cycle, level: initialProfile.level, stream: validStream };
  }
  if (initialProfile.cycle === 'Primaire') {
    return { cycle: 'Primaire', level: '6AP', stream: 'Commun' };
  }
  if (initialProfile.cycle === 'Collège') {
    return { cycle: 'Collège', level: '3AC', stream: 'Commun' };
  }
  return { cycle: 'Lycée', level: '2BAC', stream: 'PC' };
}

export function WelcomeScreen({
  lang,
  onToggleLang,
  theme = 'light',
  onToggleTheme,
  initialProfile,
  onStart,
}: WelcomeScreenProps) {
  const isAr = lang === 'ar';
  const isLight = theme === 'light';
  const initialSelection = resolveInitialLevel(initialProfile);

  const [name, setName] = useState(initialProfile?.name ?? '');
  const [role, setRole] = useState<UserRole>(initialProfile?.role ?? 'student');
  const [cycle, setCycle] = useState<Cycle>(initialSelection.cycle);
  const [level, setLevel] = useState<string>(initialSelection.level);
  const [stream, setStream] = useState<string>(initialSelection.stream);

  const handleSelectClass = (nextCycle: Cycle, nextLevel: string) => {
    setCycle(nextCycle);
    setLevel(nextLevel);
    const streams = STREAMS_BY_LEVEL[nextLevel];
    if (streams) {
      const keepCurrent = streams.some((s) => s.value === stream);
      setStream(keepCurrent ? stream : streams[0].value);
    } else {
      setStream('Commun');
    }
  };

  const availableStreams = STREAMS_BY_LEVEL[level] ?? null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onStart({
      name:
        name.trim() ||
        (role === 'teacher' ? (isAr ? 'أستاذ' : 'Professeur') : isAr ? 'تلميذ' : 'Élève'),
      role,
      cycle,
      level,
      stream: availableStreams ? stream : 'Commun',
    });
  };

  const selectedCycleInfo = CYCLE_COLUMNS.find((c) => c.cycle === cycle);
  const selectedStreamInfo = availableStreams?.find((s) => s.value === stream);

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="relative h-screen min-h-screen w-full overflow-y-auto overflow-x-hidden bg-gradient-to-br from-slate-50 via-sky-50/50 to-emerald-50/40 text-slate-900 selection:bg-sky-500/20 dark:from-[#070b16] dark:via-[#0b1224] dark:to-[#070b16] dark:text-slate-100 dark:selection:bg-sky-500/30"
    >
      {/* Animated Physics & Chemistry Backdrop */}
      <PhysicsBackdrop theme={theme} />

      {/* Top Navigation Header */}
      <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/80 backdrop-blur-md transition-colors dark:border-white/[0.06] dark:bg-[#070b16]/85">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500/20 to-indigo-500/20 text-sky-600 ring-1 ring-sky-500/30 dark:from-sky-400/25 dark:to-indigo-500/25 dark:text-sky-300 dark:ring-sky-400/30">
              <Atom className="h-5 w-5" />
            </div>
            <div className="flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1">
              <span className="truncate text-sm font-bold tracking-tight text-slate-900 dark:text-white sm:text-base">
                Maroc VirtualLab 3D
              </span>
              <span className="hidden items-center gap-1.5 rounded-full border border-emerald-300/80 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300 sm:inline-flex">
                <Sparkles className="h-3 w-3 shrink-0" />
                {isAr
                  ? 'المنهاج الرسمي المغربي • 1AP–2BAC'
                  : 'Programme Officiel Marocain • 1AP–2BAC'}
              </span>
            </div>
          </div>

          {/* Controls: Theme Switcher + Language Switcher */}
          <div className="flex shrink-0 items-center gap-2">
            {/* Animated Light / Dark Theme Button */}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                isLight
                  ? isAr
                    ? 'تفعيل الوضع الليلي'
                    : 'Activer le mode sombre'
                  : isAr
                    ? 'تفعيل الوضع النهاري'
                    : 'Activer le mode clair'
              }
              title={
                isLight
                  ? isAr
                    ? 'الوضع الليلي'
                    : 'Mode Sombre'
                  : isAr
                    ? 'الوضع النهاري'
                    : 'Mode Clair'
              }
              className="group inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-white/95 px-2.5 py-1.5 text-xs font-semibold text-slate-700 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-400 hover:text-sky-700 hover:shadow-md active:scale-95 dark:border-slate-700/80 dark:bg-[#0f172a] dark:text-slate-200 dark:hover:border-sky-500/60 dark:hover:text-sky-300"
            >
              <span className="relative flex h-4 w-4 items-center justify-center">
                {isLight ? (
                  <Moon className="h-4 w-4 text-indigo-600 transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110" />
                ) : (
                  <Sun className="h-4 w-4 text-amber-400 transition-transform duration-300 group-hover:rotate-45 group-hover:scale-110" />
                )}
              </span>
              <span className="hidden sm:inline">
                {isLight ? (isAr ? 'داكن' : 'Sombre') : isAr ? 'فاتح' : 'Clair'}
              </span>
            </button>

            {/* Language Switcher */}
            <button
              type="button"
              onClick={onToggleLang}
              aria-label={isAr ? 'Passer en français' : 'التبديل إلى العربية'}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-slate-200/90 bg-white/95 p-1 text-xs font-semibold text-slate-600 shadow-sm transition hover:border-sky-400 dark:border-slate-700/80 dark:bg-[#0f172a] dark:text-slate-300 dark:hover:border-sky-500/60"
            >
              <Languages className="ms-1.5 h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
              <span
                className={`rounded-full px-2.5 py-1 transition ${
                  isAr
                    ? 'bg-sky-600 font-bold text-white shadow-sm dark:bg-sky-500 dark:text-slate-950'
                    : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                العربية
              </span>
              <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">
                |
              </span>
              <span
                className={`rounded-full px-2.5 py-1 transition ${
                  !isAr
                    ? 'bg-sky-600 font-bold text-white shadow-sm dark:bg-sky-500 dark:text-slate-950'
                    : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                Français
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 mx-auto flex w-full max-w-5xl flex-col gap-5 px-4 py-5 sm:px-6 lg:py-6">
        {/* Hero Section */}
        <section
          className="animate-fade-up mx-auto flex w-full max-w-4xl flex-col items-center text-center"
          style={{ animationDelay: '40ms' }}
        >
          {/* Mobile official badge */}
          <div className="mb-2.5 inline-flex items-center gap-1.5 rounded-full border border-emerald-300/80 bg-emerald-50 px-3 py-1 text-[11px] font-medium text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300 sm:hidden">
            <Sparkles className="h-3 w-3" />
            {isAr ? 'المنهاج الرسمي المغربي • 1AP–2BAC' : 'Programme Officiel Marocain • 1AP–2BAC'}
          </div>

          <h1 className="max-w-3xl text-2xl font-extrabold leading-tight tracking-tight text-slate-900 dark:text-white sm:text-3xl lg:text-[2.15rem]">
            {isAr
              ? 'المختبر الافتراضي ثلاثي الأبعاد للفيزياء والكيمياء — المنهاج المغربي'
              : 'Le Laboratoire Virtuel 3D de Physique-Chimie du Programme Marocain'}
          </h1>

          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300/90 sm:text-[15px]">
            {isAr
              ? 'أنجزوا مجاناً تجارب فيزيائية حقيقية ثلاثية الأبعاد، مطابقة للمنهاج الرسمي المغربي من الابتدائي إلى الثانية باكالوريا (BIOF).'
              : 'Manipulez gratuitement de vraies expériences physiques en 3D, alignées sur le programme officiel marocain du Primaire au 2ème Bac BIOF.'}
          </p>

          {/* 3 Ultra-short Benefit Cards */}
          <div className="mt-4 grid w-full grid-cols-1 gap-2.5 sm:grid-cols-3">
            <div
              className="animate-fade-up card-lift flex items-center gap-3 rounded-xl border border-slate-200/90 bg-white/90 px-3.5 py-2.5 text-start shadow-md shadow-slate-200/60 backdrop-blur-sm hover:border-sky-300 hover:shadow-lg dark:border-slate-800/90 dark:bg-[#0d1426]/85 dark:shadow-none dark:hover:border-sky-500/40"
              style={{ animationDelay: '100ms' }}
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sky-100 text-sky-600 dark:bg-sky-500/15 dark:text-sky-400">
                <Box className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-xs font-bold text-slate-900 dark:text-white sm:text-[13px]">
                  {isAr ? '62 محاكاة فيزيائية 3D' : '62 Simulations Physiques 3D'}
                </p>
                <p className="truncate text-[11px] text-slate-600 dark:text-slate-400">
                  {isAr ? 'تجارب تفاعلية في الوقت الفعلي' : 'Expériences interactives en direct'}
                </p>
              </div>
            </div>

            <div
              className="animate-fade-up card-lift flex items-center gap-3 rounded-xl border border-slate-200/90 bg-white/90 px-3.5 py-2.5 text-start shadow-md shadow-slate-200/60 backdrop-blur-sm hover:border-emerald-300 hover:shadow-lg dark:border-slate-800/90 dark:bg-[#0d1426]/85 dark:shadow-none dark:hover:border-emerald-500/40"
              style={{ animationDelay: '160ms' }}
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400">
                <BookOpenCheck className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-xs font-bold text-slate-900 dark:text-white sm:text-[13px]">
                  {isAr ? 'المنهاج الرسمي FR/AR' : 'Programme Officiel FR/AR'}
                </p>
                <p className="truncate text-[11px] text-slate-600 dark:text-slate-400">
                  {isAr ? 'الابتدائي، الإعدادي والثانوي' : 'Primaire, Collège et Lycée'}
                </p>
              </div>
            </div>

            <div
              className="animate-fade-up card-lift flex items-center gap-3 rounded-xl border border-slate-200/90 bg-white/90 px-3.5 py-2.5 text-start shadow-md shadow-slate-200/60 backdrop-blur-sm hover:border-indigo-300 hover:shadow-lg dark:border-slate-800/90 dark:bg-[#0d1426]/85 dark:shadow-none dark:hover:border-indigo-500/40"
              style={{ animationDelay: '220ms' }}
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-100 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400">
                <GraduationCap className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-xs font-bold text-slate-900 dark:text-white sm:text-[13px]">
                  {isAr ? 'فضاء التلميذ والأستاذ' : 'Espace Élève & Professeur'}
                </p>
                <p className="truncate text-[11px] text-slate-600 dark:text-slate-400">
                  {isAr ? 'دروس، قياسات وعرض للقسم' : 'Cours, mesures et projection'}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Class Selector Section */}
        <form
          onSubmit={handleSubmit}
          className="animate-fade-up w-full rounded-2xl border border-slate-200/90 bg-white/90 p-4 shadow-xl shadow-slate-200/70 backdrop-blur-md dark:border-slate-800 dark:bg-[#0d1426]/85 dark:shadow-2xl dark:shadow-black/40 sm:p-5"
          style={{ animationDelay: '260ms' }}
        >
          {/* Selector Top Bar: Title + Role Switch + Optional First Name */}
          <div className="flex flex-col justify-between gap-3 border-b border-slate-200/80 pb-4 dark:border-slate-800/80 lg:flex-row lg:items-center">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white sm:text-lg">
                {isAr
                  ? 'اختر مستواك الدراسي لعرض دروسك'
                  : 'Choisissez votre classe pour voir vos cours'}
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                {isAr
                  ? 'انقر مباشرة على قسمك للوصول إلى التجارب المقررة'
                  : 'Cliquez directement sur votre niveau pour filtrer vos expériences'}
              </p>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              {/* Role Segmented Control */}
              <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100/90 p-1 dark:border-slate-800 dark:bg-[#070b16]">
                <button
                  type="button"
                  onClick={() => setRole('student')}
                  className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition sm:flex-initial ${
                    role === 'student'
                      ? 'bg-emerald-600 text-white shadow-sm dark:bg-emerald-500/20 dark:text-emerald-200 dark:ring-1 dark:ring-emerald-500/40'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                  }`}
                >
                  <BookOpenCheck className="h-3.5 w-3.5" />
                  {isAr ? 'تلميذ' : 'Élève'}
                </button>
                <button
                  type="button"
                  onClick={() => setRole('teacher')}
                  className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition sm:flex-initial ${
                    role === 'teacher'
                      ? 'bg-indigo-600 text-white shadow-sm dark:bg-indigo-500/20 dark:text-indigo-200 dark:ring-1 dark:ring-indigo-500/40'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                  }`}
                >
                  <GraduationCap className="h-3.5 w-3.5" />
                  {isAr ? 'أستاذ' : 'Professeur'}
                </button>
              </div>

              {/* Optional Name Field */}
              <div className="relative">
                <User className="pointer-events-none absolute start-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400 dark:text-slate-500" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={
                    role === 'teacher'
                      ? isAr
                        ? 'الاسم (اختياري)'
                        : 'Nom (optionnel)'
                      : isAr
                        ? 'الاسم الشخصي (اختياري)'
                        : 'Prénom (optionnel)'
                  }
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/90 py-2 pe-3 ps-8 text-xs text-slate-900 placeholder-slate-400 outline-none transition focus:border-sky-500 focus:bg-white dark:border-slate-800 dark:bg-[#070b16] dark:text-white dark:placeholder-slate-500 dark:focus:border-sky-500/70 sm:w-48"
                />
              </div>
            </div>
          </div>

          {/* 3 Cycle Columns */}
          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
            {CYCLE_COLUMNS.map((col) => {
              const isCycleActive = cycle === col.cycle;
              return (
                <div
                  key={col.cycle}
                  className={`flex flex-col justify-between rounded-xl border p-3.5 transition ${
                    isCycleActive
                      ? `${col.accentBorder} ${col.accentBg}`
                      : 'border-slate-200/90 bg-slate-50/70 hover:border-slate-300 dark:border-slate-800/90 dark:bg-[#080d1b]/80 dark:hover:border-slate-700/80'
                  }`}
                >
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <div>
                      <h3
                        className={`text-sm font-bold ${
                          isCycleActive ? col.accentText : 'text-slate-800 dark:text-slate-200'
                        }`}
                      >
                        {isAr ? col.titleAr : col.titleFr}
                      </h3>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        {isAr ? col.subtitleAr : col.subtitleFr}
                      </p>
                    </div>
                    {isCycleActive && (
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${col.accentCheck}`}
                      >
                        <Check className="h-3 w-3" />
                      </span>
                    )}
                  </div>

                  <div
                    className={`grid gap-2 ${
                      col.levels.length === 4 ? 'grid-cols-4 sm:grid-cols-2 lg:grid-cols-4' : 'grid-cols-3'
                    }`}
                  >
                    {col.levels.map((lv) => {
                      const isSelected = level === lv && cycle === col.cycle;
                      return (
                        <button
                          key={lv}
                          type="button"
                          onClick={() => handleSelectClass(col.cycle, lv)}
                          className={`rounded-lg border px-2 py-2 font-mono text-xs font-bold transition ${
                            isSelected
                              ? col.pillActive
                              : 'border-slate-200 bg-white text-slate-700 hover:border-sky-400 hover:bg-sky-50 hover:text-sky-700 dark:border-slate-800 dark:bg-[#0b1224] dark:text-slate-300 dark:hover:border-slate-600 dark:hover:bg-[#111a33] dark:hover:text-white'
                          }`}
                        >
                          {lv}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Filière Selector (Lycée only) */}
          {availableStreams && (
            <div className="mt-3.5 rounded-xl border border-indigo-200/90 bg-indigo-50/70 px-3.5 py-3 dark:border-indigo-500/25 dark:bg-indigo-500/[0.06]">
              <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
                <span className="shrink-0 text-xs font-semibold text-indigo-800 dark:text-indigo-200">
                  {isAr ? `اختر الشعبة (${level}) :` : `Choisissez votre filière (${level}) :`}
                </span>
                <div className="flex flex-wrap gap-2">
                  {availableStreams.map((st) => {
                    const isSelected = stream === st.value;
                    return (
                      <button
                        key={st.value}
                        type="button"
                        onClick={() => setStream(st.value)}
                        className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                          isSelected
                            ? 'border-sky-400 bg-sky-50 text-sky-700 shadow-sm dark:border-amber-400/90 dark:bg-amber-400/20 dark:text-amber-100 dark:shadow-amber-500/15'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-sky-300 hover:text-slate-900 dark:border-slate-700/80 dark:bg-[#0b1224] dark:text-slate-300 dark:hover:border-slate-500 dark:hover:text-white'
                        }`}
                      >
                        {isSelected && <Check className="h-3 w-3 text-sky-600 dark:text-amber-300" />}
                        <span>{isAr ? st.ar : `${st.shortFr} — ${st.fr}`}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Action Footer */}
          <div className="mt-4 flex flex-col items-stretch justify-between gap-3 border-t border-slate-200/80 pt-4 dark:border-slate-800/80 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span className="rounded-md bg-slate-100 px-2 py-1 font-medium text-slate-700 dark:bg-slate-800/90 dark:text-slate-200">
                {role === 'teacher'
                  ? isAr
                    ? 'فضاء الأستاذ'
                    : 'Espace Professeur'
                  : isAr
                    ? 'فضاء التلميذ'
                    : 'Espace Élève'}
              </span>
              <span aria-hidden="true">•</span>
              <span className="font-medium text-slate-700 dark:text-slate-300">
                {selectedCycleInfo ? (isAr ? selectedCycleInfo.titleAr : selectedCycleInfo.titleFr) : cycle}
              </span>
              <span aria-hidden="true">•</span>
              <span className="font-mono font-bold text-sky-700 dark:text-sky-300">
                {level}
                {selectedStreamInfo ? ` (${selectedStreamInfo.value})` : ''}
              </span>
            </div>

            <button
              type="submit"
              className="btn-shimmer inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-600 to-cyan-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-sky-600/25 hover:from-sky-500 hover:to-cyan-500 dark:from-sky-400 dark:to-cyan-400 dark:text-slate-950 dark:shadow-sky-500/25 dark:hover:from-sky-300 dark:hover:to-cyan-300"
            >
              <span>{isAr ? 'الدخول إلى دروسي' : 'Accéder à mes cours'}</span>
              <ArrowRight className={`h-4 w-4 ${isAr ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
