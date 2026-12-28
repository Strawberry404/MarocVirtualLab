import { useState } from 'react';
import {
  ArrowRight,
  Atom,
  BookOpenCheck,
  Box,
  Check,
  GraduationCap,
  Languages,
  Sparkles,
  User,
} from 'lucide-react';
import { Cycle, Lang } from '../types/lab';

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
  pillActive: string;
}

const CYCLE_COLUMNS: CycleColumn[] = [
  {
    cycle: 'Primaire',
    titleFr: 'Primaire',
    titleAr: 'السلك الابتدائي',
    subtitleFr: 'Éveil Scientifique',
    subtitleAr: 'النشاط العلمي',
    levels: ['3AP', '4AP', '5AP', '6AP'],
    accentBorder: 'border-emerald-500/50',
    accentBg: 'bg-emerald-500/[0.07]',
    accentText: 'text-emerald-300',
    pillActive: 'border-emerald-400 bg-emerald-500/25 text-emerald-100 shadow-sm shadow-emerald-500/20',
  },
  {
    cycle: 'Collège',
    titleFr: 'Collège',
    titleAr: 'السلك الإعدادي',
    subtitleFr: 'Physique-Chimie',
    subtitleAr: 'الفيزياء والكيمياء',
    levels: ['1AC', '2AC', '3AC'],
    accentBorder: 'border-sky-500/50',
    accentBg: 'bg-sky-500/[0.07]',
    accentText: 'text-sky-300',
    pillActive: 'border-sky-400 bg-sky-500/25 text-sky-100 shadow-sm shadow-sky-500/20',
  },
  {
    cycle: 'Lycée',
    titleFr: 'Lycée',
    titleAr: 'الثانوي التأهيلي',
    subtitleFr: 'Tronc Commun & Bac BIOF',
    subtitleAr: 'الجذع المشترك والباكالوريا',
    levels: ['TC', '1BAC', '2BAC'],
    accentBorder: 'border-indigo-500/50',
    accentBg: 'bg-indigo-500/[0.08]',
    accentText: 'text-indigo-300',
    pillActive: 'border-indigo-400 bg-indigo-500/25 text-indigo-100 shadow-sm shadow-indigo-500/20',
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

export function WelcomeScreen({ lang, onToggleLang, initialProfile, onStart }: WelcomeScreenProps) {
  const isAr = lang === 'ar';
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
      className="relative h-screen min-h-screen w-full overflow-y-auto overflow-x-hidden bg-[#070b16] text-slate-100 selection:bg-sky-500/30"
    >
      {/* Ambient background glow (strictly clipped to prevent horizontal overflow) */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-36 start-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-sky-500/[0.11] blur-[120px] rtl:translate-x-1/2" />
        <div className="absolute -bottom-40 end-0 h-[340px] w-[480px] rounded-full bg-indigo-500/[0.1] blur-[120px]" />
        <div className="absolute bottom-10 start-0 h-[280px] w-[360px] rounded-full bg-emerald-500/[0.07] blur-[110px]" />
      </div>

      {/* Top Navigation Header */}
      <header className="sticky top-0 z-20 border-b border-white/[0.06] bg-[#070b16]/85 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400/25 to-indigo-500/25 text-sky-300 ring-1 ring-sky-400/30">
              <Atom className="h-5 w-5" />
            </div>
            <div className="flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1">
              <span className="truncate text-sm font-bold tracking-tight text-white sm:text-base">
                Maroc VirtualLab 3D
              </span>
              <span className="hidden items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300 sm:inline-flex">
                <Sparkles className="h-3 w-3 shrink-0" />
                {isAr
                  ? 'المنهاج الرسمي المغربي • 1AP–2BAC'
                  : 'Programme Officiel Marocain • 1AP–2BAC'}
              </span>
            </div>
          </div>

          {/* Language Switcher */}
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={isAr ? 'Passer en français' : 'التبديل إلى العربية'}
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-slate-700/80 bg-[#0f172a] p-1 text-xs font-semibold text-slate-300 shadow-sm transition hover:border-sky-500/60"
          >
            <Languages className="ms-1.5 h-3.5 w-3.5 text-sky-400" />
            <span
              className={`rounded-full px-2.5 py-1 transition ${
                isAr ? 'bg-sky-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              العربية
            </span>
            <span className="text-slate-600" aria-hidden="true">
              |
            </span>
            <span
              className={`rounded-full px-2.5 py-1 transition ${
                !isAr ? 'bg-sky-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Français
            </span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 mx-auto flex w-full max-w-5xl flex-col gap-5 px-4 py-5 sm:px-6 lg:py-6">
        {/* Hero Section */}
        <section className="mx-auto flex w-full max-w-4xl flex-col items-center text-center">
          {/* Mobile official badge */}
          <div className="mb-2.5 inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-medium text-emerald-300 sm:hidden">
            <Sparkles className="h-3 w-3" />
            {isAr ? 'المنهاج الرسمي المغربي • 1AP–2BAC' : 'Programme Officiel Marocain • 1AP–2BAC'}
          </div>

          <h1 className="max-w-3xl text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-3xl lg:text-[2.15rem]">
            {isAr
              ? 'المختبر الافتراضي ثلاثي الأبعاد للفيزياء والكيمياء — المنهاج المغربي'
              : 'Le Laboratoire Virtuel 3D de Physique-Chimie du Programme Marocain'}
          </h1>

          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-300/90 sm:text-[15px]">
            {isAr
              ? 'أنجزوا مجاناً تجارب فيزيائية حقيقية ثلاثية الأبعاد، مطابقة للمنهاج الرسمي المغربي من الابتدائي إلى الثانية باكالوريا (BIOF).'
              : 'Manipulez gratuitement de vraies expériences physiques en 3D, alignées sur le programme officiel marocain du Primaire au 2ème Bac BIOF.'}
          </p>

          {/* 3 Ultra-short Benefit Cards */}
          <div className="mt-4 grid w-full grid-cols-1 gap-2.5 sm:grid-cols-3">
            <div className="flex items-center gap-3 rounded-xl border border-slate-800/90 bg-[#0d1426]/80 px-3.5 py-2.5 text-start backdrop-blur-sm">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sky-500/15 text-sky-400">
                <Box className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-xs font-bold text-white sm:text-[13px]">
                  {isAr ? '34 محاكاة فيزيائية 3D' : '34 Simulations Physiques 3D'}
                </p>
                <p className="truncate text-[11px] text-slate-400">
                  {isAr ? 'تجارب تفاعلية في الوقت الفعلي' : 'Expériences interactives en direct'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-slate-800/90 bg-[#0d1426]/80 px-3.5 py-2.5 text-start backdrop-blur-sm">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
                <BookOpenCheck className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-xs font-bold text-white sm:text-[13px]">
                  {isAr ? '100% المنهاج الرسمي FR/AR' : '100 % Programme Officiel FR/AR'}
                </p>
                <p className="truncate text-[11px] text-slate-400">
                  {isAr ? 'الابتدائي، الإعدادي والثانوي' : 'Primaire, Collège et Lycée'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-slate-800/90 bg-[#0d1426]/80 px-3.5 py-2.5 text-start backdrop-blur-sm">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-500/15 text-indigo-400">
                <GraduationCap className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-xs font-bold text-white sm:text-[13px]">
                  {isAr ? 'فضاء التلميذ والأستاذ' : 'Espace Élève & Professeur'}
                </p>
                <p className="truncate text-[11px] text-slate-400">
                  {isAr ? 'دروس، قياسات وعرض للقسم' : 'Cours, mesures et projection'}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Class Selector Section */}
        <form
          onSubmit={handleSubmit}
          className="w-full rounded-2xl border border-slate-800/90 bg-[#0d1426]/90 p-4 shadow-2xl shadow-black/40 backdrop-blur-md sm:p-5"
        >
          {/* Selector Top Bar: Title + Role Switch + Optional First Name */}
          <div className="flex flex-col justify-between gap-3 border-b border-slate-800/80 pb-4 lg:flex-row lg:items-center">
            <div>
              <h2 className="text-base font-bold text-white sm:text-lg">
                {isAr
                  ? 'اختر مستواك الدراسي لعرض دروسك'
                  : 'Choisissez votre classe pour voir vos cours'}
              </h2>
              <p className="text-xs text-slate-400">
                {isAr
                  ? 'انقر مباشرة على قسمك للوصول إلى التجارب المقررة'
                  : 'Cliquez directement sur votre niveau pour filtrer vos expériences'}
              </p>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              {/* Role Segmented Control */}
              <div className="inline-flex rounded-xl border border-slate-800 bg-[#070b16] p-1">
                <button
                  type="button"
                  onClick={() => setRole('student')}
                  className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition sm:flex-initial ${
                    role === 'student'
                      ? 'bg-emerald-500/20 text-emerald-200 ring-1 ring-emerald-500/40'
                      : 'text-slate-400 hover:text-slate-200'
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
                      ? 'bg-indigo-500/20 text-indigo-200 ring-1 ring-indigo-500/40'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <GraduationCap className="h-3.5 w-3.5" />
                  {isAr ? 'أستاذ' : 'Professeur'}
                </button>
              </div>

              {/* Optional Name Field */}
              <div className="relative">
                <User className="pointer-events-none absolute start-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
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
                  className="w-full rounded-xl border border-slate-800 bg-[#070b16] py-2 pe-3 ps-8 text-xs text-white placeholder-slate-500 outline-none transition focus:border-sky-500/70 sm:w-48"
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
                      : 'border-slate-800/90 bg-[#080d1b]/80 hover:border-slate-700/80'
                  }`}
                >
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <div>
                      <h3
                        className={`text-sm font-bold ${
                          isCycleActive ? col.accentText : 'text-slate-200'
                        }`}
                      >
                        {isAr ? col.titleAr : col.titleFr}
                      </h3>
                      <p className="text-[11px] text-slate-400">
                        {isAr ? col.subtitleAr : col.subtitleFr}
                      </p>
                    </div>
                    {isCycleActive && (
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/10 text-white">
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
                              : 'border-slate-800 bg-[#0b1224] text-slate-300 hover:border-slate-600 hover:text-white'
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
            <div className="mt-3.5 rounded-xl border border-indigo-500/25 bg-indigo-500/[0.06] px-3.5 py-3">
              <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
                <span className="shrink-0 text-xs font-semibold text-indigo-200">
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
                            ? 'border-amber-400/90 bg-amber-400/20 text-amber-100 shadow-sm shadow-amber-500/15'
                            : 'border-slate-700/80 bg-[#0b1224] text-slate-300 hover:border-slate-500 hover:text-white'
                        }`}
                      >
                        {isSelected && <Check className="h-3 w-3 text-amber-300" />}
                        <span>{isAr ? st.ar : `${st.shortFr} — ${st.fr}`}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Action Footer */}
          <div className="mt-4 flex flex-col items-stretch justify-between gap-3 border-t border-slate-800/80 pt-4 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
              <span className="rounded-md bg-slate-800/90 px-2 py-1 font-medium text-slate-200">
                {role === 'teacher'
                  ? isAr
                    ? 'فضاء الأستاذ'
                    : 'Espace Professeur'
                  : isAr
                    ? 'فضاء التلميذ'
                    : 'Espace Élève'}
              </span>
              <span aria-hidden="true">•</span>
              <span className="font-medium text-slate-300">
                {selectedCycleInfo ? (isAr ? selectedCycleInfo.titleAr : selectedCycleInfo.titleFr) : cycle}
              </span>
              <span aria-hidden="true">•</span>
              <span className="font-mono font-bold text-sky-300">
                {level}
                {selectedStreamInfo ? ` (${selectedStreamInfo.value})` : ''}
              </span>
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-400 to-cyan-400 px-6 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-sky-500/25 transition hover:from-sky-300 hover:to-cyan-300 active:scale-[0.99]"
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
