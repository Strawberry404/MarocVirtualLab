import { useEffect, useMemo, useState } from 'react';
import {
  Atom,
  BookOpen,
  BookOpenCheck,
  Calculator,
  Camera,
  CheckCircle2,
  FlaskConical,
  Globe2,
  GraduationCap,
  Languages,
  PanelLeftClose,
  PanelLeftOpen,
  Pause,
  Play,
  RotateCcw,
  Search,
  Sliders,
  Trophy,
  UserCircle2,
} from 'lucide-react';
import { ALL_LABS, BATCH_INFO, createSceneForLab, getOfficialFileFallback } from './labs';
import { getLabPedagogy } from './labs/pedagogyData';
import { Cycle, LabDefinition, LabMode, Lang } from './types/lab';
import { LabViewport } from './components/LabViewport';
import { ChartPanel } from './components/ChartPanel';
import { CurriculumOverview } from './components/CurriculumOverview';
import { CourseModal } from './components/CourseModal';
import { StudentProfile, UserRole, WelcomeScreen } from './components/WelcomeScreen';
import { LabNotebook } from './components/LabNotebook';
import { TeacherPanel } from './components/TeacherPanel';
import { StudentIntuitionCard } from './components/StudentIntuitionCard';
import { SciCalculator } from './components/SciCalculator';

const PROFILE_KEY = 'maroc-virtuallab-profile';
const PROGRESS_KEY = 'maroc-virtuallab-completed';

function loadProfile(): StudentProfile | null {
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StudentProfile>;
    if (!parsed.level || !parsed.cycle) return null;
    return {
      name: parsed.name || 'Élève',
      role: parsed.role === 'teacher' ? 'teacher' : 'student',
      cycle: parsed.cycle,
      level: parsed.level,
      stream: parsed.stream || 'Commun',
    };
  } catch {
    return null;
  }
}

function loadCompleted(): string[] {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

function getDefaultParams(lab: LabDefinition): Record<string, number> {
  const out: Record<string, number> = {};
  lab.params.forEach((p) => {
    out[p.key] = p.defaultValue;
  });
  return out;
}

const ALL_LEVEL_OPTIONS = ['Tous', '1AP', '2AP', '3AP', '4AP', '5AP', '6AP', '1AC', '2AC', '3AC', 'TC', '1BAC', '2BAC'];
const ALL_STREAM_OPTIONS = ['Toutes', 'Commun', 'TCS', 'TCT', 'Sc. Ex', 'PC', 'SVT', 'SM'];

export default function App() {
  const [lang, setLang] = useState<Lang>('fr');
  const [profile, setProfile] = useState<StudentProfile | null>(() => loadProfile());
  const [role, setRole] = useState<UserRole>(() => loadProfile()?.role ?? 'student');
  const [completedIds, setCompletedIds] = useState<string[]>(() => loadCompleted());
  const [showWelcome, setShowWelcome] = useState<boolean>(() => !loadProfile());

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [viewMode, setViewMode] = useState<'overview' | 'lab'>('lab');
  const [labMode, setLabMode] = useState<LabMode>('lab');
  const [showCourse, setShowCourse] = useState(false);
  const [showCalc, setShowCalc] = useState(false);
  const [hideResults, setHideResults] = useState(false);
  const [projectorMode, setProjectorMode] = useState(false);

  const initialLab = ALL_LABS.find((l) => l.id === 'ohm-law') || ALL_LABS[0];
  const [activeLab, setActiveLab] = useState<LabDefinition>(initialLab);
  const [params, setParams] = useState<Record<string, number>>(() => getDefaultParams(initialLab));
  const [playing, setPlaying] = useState(true);
  const [resetSignal, setResetSignal] = useState(0);
  const [cameraResetSignal, setCameraResetSignal] = useState(0);
  const [simTime, setSimTime] = useState(0);

  const [search, setSearch] = useState('');
  const [cycleFilter, setCycleFilter] = useState<'All' | Cycle>('All');
  const [levelFilter, setLevelFilter] = useState<string>('Tous');
  const [streamFilter, setStreamFilter] = useState<string>('Toutes');

  const isAr = lang === 'ar';

  const handleStart = (nextProfile: StudentProfile) => {
    setProfile(nextProfile);
    setRole(nextProfile.role);
    try {
      localStorage.setItem(PROFILE_KEY, JSON.stringify(nextProfile));
    } catch {
      // ignore storage quota errors
    }
    setCycleFilter('All');
    const hasLevelLabs = ALL_LABS.some((l) => l.levels.includes(nextProfile.level));
    setLevelFilter(hasLevelLabs ? nextProfile.level : 'Tous');
    setStreamFilter(nextProfile.stream && nextProfile.stream !== 'Commun' ? nextProfile.stream : 'Toutes');

    const firstMatching =
      ALL_LABS.find(
        (l) =>
          l.levels.includes(nextProfile.level) &&
          (nextProfile.stream === 'Commun' || !l.streams || l.streams.includes(nextProfile.stream))
      ) ||
      ALL_LABS.find((l) => l.cycle === nextProfile.cycle) ||
      ALL_LABS[0];

    setActiveLab(firstMatching);
    setParams(getDefaultParams(firstMatching));
    setLabMode('lab');
    setHideResults(false);
    setResetSignal((n) => n + 1);
    setShowWelcome(false);
    setViewMode('lab');
  };

  const toggleRole = (nextRole: UserRole) => {
    setRole(nextRole);
    if (nextRole === 'student') {
      setHideResults(false);
      setProjectorMode(false);
    }
    if (profile) {
      const updated = { ...profile, role: nextRole };
      setProfile(updated);
      try {
        localStorage.setItem(PROFILE_KEY, JSON.stringify(updated));
      } catch {
        // ignore
      }
    }
  };

  const pedagogy = useMemo(
    () =>
      getLabPedagogy(
        activeLab.id,
        activeLab.curriculumId,
        activeLab.title.fr,
        activeLab.title.ar,
        activeLab.hypothesis.fr,
        activeLab.hypothesis.ar,
        getOfficialFileFallback(activeLab),
        activeLab.levels,
        activeLab.equations,
        getDefaultParams(activeLab)
      ),
    [activeLab]
  );

  const selectLab = (lab: LabDefinition) => {
    setActiveLab(lab);
    setLabMode('lab');
    setParams(getDefaultParams(lab));
    setPlaying(true);
    setSimTime(0);
    setResetSignal((n) => n + 1);
    setViewMode('lab');
  };

  const switchLabMode = (mode: LabMode) => {
    setLabMode(mode);
    setResetSignal((n) => n + 1);
    setSimTime(0);
    if (mode === 'real') {
      setParams({ ...pedagogy.realWorld.presetParams });
    } else {
      setParams(getDefaultParams(activeLab));
    }
  };

  const filteredLabs = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ALL_LABS.filter((lab) => {
      if (cycleFilter !== 'All' && lab.cycle !== cycleFilter) return false;
      if (levelFilter !== 'Tous' && !lab.levels.includes(levelFilter)) return false;
      if (streamFilter !== 'Toutes' && !(lab.streams ?? ['Commun']).includes(streamFilter)) return false;
      if (!q) return true;
      return (
        lab.title.fr.toLowerCase().includes(q) ||
        lab.title.ar.toLowerCase().includes(q) ||
        lab.curriculumId.toLowerCase().includes(q) ||
        lab.levels.some((lv) => lv.toLowerCase().includes(q)) ||
        (lab.streams ?? []).some((s) => s.toLowerCase().includes(q)) ||
        lab.domain.toLowerCase().includes(q)
      );
    });
  }, [search, cycleFilter, levelFilter, streamFilter]);

  const safeParams = useMemo(
    () => ({ ...getDefaultParams(activeLab), ...params }),
    [activeLab, params]
  );

  const computed = useMemo(() => activeLab.compute(safeParams, simTime), [activeLab, safeParams, simTime]);
  const goalCheck = labMode === 'real' && pedagogy.realWorld.checkGoal ? pedagogy.realWorld.checkGoal(safeParams) : null;

  // Record mastery automatically when student solves a Real-World Challenge
  useEffect(() => {
    if (goalCheck?.passed && !completedIds.includes(activeLab.id)) {
      const next = [...completedIds, activeLab.id];
      setCompletedIds(next);
      try {
        localStorage.setItem(PROGRESS_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
    }
  }, [goalCheck?.passed, activeLab.id, completedIds]);

  if (showWelcome) {
    return (
      <WelcomeScreen
        lang={lang}
        onToggleLang={() => setLang((l) => (l === 'fr' ? 'ar' : 'fr'))}
        initialProfile={profile}
        onStart={handleStart}
      />
    );
  }

  const accentClasses: Record<string, string> = {
    sky: 'text-sky-400',
    emerald: 'text-emerald-400',
    amber: 'text-amber-400',
    rose: 'text-rose-400',
  };

  const effectiveSidebarOpen = sidebarOpen && !projectorMode;

  return (
    <div dir={isAr ? 'rtl' : 'ltr'} className="flex h-screen w-screen flex-col overflow-hidden bg-[#0b1020] text-slate-100">
      {/* Top Header */}
      <header className="flex h-14 shrink-0 items-center justify-between gap-2 border-b border-slate-800/80 bg-[#0d1426] px-3 sm:px-4">
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => {
              if (projectorMode) setProjectorMode(false);
              setSidebarOpen((v) => !v);
            }}
            className="rounded-lg border border-slate-800 p-1.5 text-slate-300 transition hover:border-slate-700 hover:bg-slate-800/70"
            title={isAr ? 'إظهار / إخفاء القائمة' : 'Afficher / masquer le menu'}
          >
            {effectiveSidebarOpen ? <PanelLeftClose className="h-4 w-4" /> : <PanelLeftOpen className="h-4 w-4" />}
          </button>

          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-500/20 text-sky-400">
              <Atom className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-bold leading-tight text-white">
                {isAr ? 'المختبر الافتراضي 3D' : 'Maroc VirtualLab 3D'}
              </div>
              <div className="text-[10px] text-slate-400">
                {isAr ? `${ALL_LABS.length} تجربة 3D • 1AP–2BAC BIOF` : `${ALL_LABS.length} TP 3D • 1AP–2BAC (FR/AR BIOF)`}
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Student / Teacher Role Toggle */}
          <div className="hidden rounded-lg border border-slate-700/80 bg-[#0b1020] p-0.5 md:inline-flex">
            <button
              onClick={() => toggleRole('student')}
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-semibold transition ${
                role === 'student' ? 'bg-emerald-500/25 text-emerald-200' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <BookOpenCheck className="h-3.5 w-3.5" />
              {isAr ? 'تلميذ' : 'Élève'}
            </button>
            <button
              onClick={() => toggleRole('teacher')}
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-semibold transition ${
                role === 'teacher' ? 'bg-indigo-500/25 text-indigo-200' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <GraduationCap className="h-3.5 w-3.5" />
              {isAr ? 'أستاذ' : 'Professeur'}
            </button>
          </div>

          {/* Scientific SI Calculator */}
          <button
            onClick={() => setShowCalc((v) => !v)}
            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition ${
              showCalc
                ? 'border-amber-500/60 bg-amber-500/20 text-amber-200'
                : 'border-slate-700/80 bg-slate-800/40 text-slate-200 hover:bg-slate-800'
            }`}
            title={isAr ? 'آلة حاسبة علمية SI' : 'Calculatrice scientifique SI'}
          >
            <Calculator className="h-3.5 w-3.5 text-amber-400" />
            <span className="hidden xl:inline">{isAr ? 'حاسبة SI' : 'Calc SI'}</span>
          </button>

          {profile && (
            <button
              onClick={() => setShowWelcome(true)}
              className="hidden items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-800/40 px-2.5 py-1.5 text-xs text-slate-200 transition hover:border-sky-500/50 lg:inline-flex"
              title={isAr ? 'تغيير المستوى / الملف الشخصي' : 'Changer de profil / niveau'}
            >
              <UserCircle2 className="h-3.5 w-3.5 text-emerald-400" />
              <span className="max-w-[90px] truncate font-medium">{profile.name}</span>
              <span className="rounded bg-sky-500/20 px-1.5 py-0.5 font-mono text-[10px] text-sky-300">
                {profile.level}
                {profile.stream !== 'Commun' ? ` · ${profile.stream}` : ''}
              </span>
            </button>
          )}

          <button
            onClick={() => setViewMode(viewMode === 'overview' ? 'lab' : 'overview')}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition ${
              viewMode === 'overview'
                ? 'border-sky-500/60 bg-sky-500/20 text-sky-300'
                : 'border-slate-700/80 bg-slate-800/40 text-slate-200 hover:bg-slate-800'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{isAr ? 'البرنامج (165)' : 'Programme (165)'}</span>
          </button>

          <button
            onClick={() => setLang((l) => (l === 'fr' ? 'ar' : 'fr'))}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-800/40 px-2.5 py-1.5 text-xs font-semibold text-slate-100 transition hover:border-sky-500/50 hover:bg-slate-800"
          >
            <Languages className="h-3.5 w-3.5 text-sky-400" />
            {isAr ? 'FR' : 'العربية'}
          </button>
        </div>
      </header>

      {/* Main Body */}
      <div className="flex min-h-0 flex-1 overflow-hidden">
        {/* Sidebar */}
        {effectiveSidebarOpen && (
          <aside className="flex w-64 shrink-0 flex-col border-e border-slate-800/80 bg-[#0d1426] xl:w-72">
            <div className="space-y-2 border-b border-slate-800/80 p-3">
              <div className="relative">
                <Search className="pointer-events-none absolute start-2.5 top-2 h-3.5 w-3.5 text-slate-500" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={isAr ? 'بحث (درس، مستوى، شعبة...)' : 'Rechercher (TP, niveau, filière...)'}
                  className="w-full rounded-lg border border-slate-800 bg-[#0b1020] py-1.5 pe-3 ps-8 text-xs text-slate-100 placeholder-slate-500 outline-none focus:border-sky-500/60"
                />
              </div>

              <div className="flex flex-wrap gap-1">
                {(['All', 'Primaire', 'Collège', 'Lycée'] as const).map((c) => (
                  <button
                    key={c}
                    onClick={() => setCycleFilter(c)}
                    className={`rounded-md px-2 py-0.5 text-[10px] font-medium transition ${
                      cycleFilter === c
                        ? 'bg-sky-500/20 text-sky-300 ring-1 ring-sky-500/40'
                        : 'bg-slate-800/60 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {c === 'All'
                      ? isAr ? 'الكل' : 'Tous'
                      : c === 'Primaire'
                        ? isAr ? 'الابتدائي' : 'Primaire'
                        : c === 'Collège'
                          ? isAr ? 'الإعدادي' : 'Collège'
                          : isAr ? 'الثانوي' : 'Lycée'}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-1.5">
                <select
                  value={levelFilter}
                  onChange={(e) => setLevelFilter(e.target.value)}
                  aria-label={isAr ? 'تصفية حسب المستوى' : 'Filtrer par niveau'}
                  className="rounded-lg border border-slate-800 bg-[#0b1020] px-2 py-1 text-[11px] text-slate-200 outline-none focus:border-sky-500/60"
                >
                  {ALL_LEVEL_OPTIONS.map((lv) => (
                    <option key={lv} value={lv}>
                      {lv === 'Tous' ? (isAr ? 'كل المستويات' : 'Niveau : Tous') : lv}
                    </option>
                  ))}
                </select>
                <select
                  value={streamFilter}
                  onChange={(e) => setStreamFilter(e.target.value)}
                  aria-label={isAr ? 'تصفية حسب الشعبة' : 'Filtrer par filière'}
                  className="rounded-lg border border-slate-800 bg-[#0b1020] px-2 py-1 text-[11px] text-slate-200 outline-none focus:border-sky-500/60"
                >
                  {ALL_STREAM_OPTIONS.map((st) => (
                    <option key={st} value={st}>
                      {st === 'Toutes'
                        ? isAr ? 'كل الشعب' : 'Filière : Toutes'
                        : st === 'Commun'
                          ? isAr ? 'مشترك' : 'Commun'
                          : st}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto p-3">
              {filteredLabs.length === 0 ? (
                <div className="rounded-xl border border-slate-800 bg-[#0b1020] p-4 text-center text-xs text-slate-400">
                  <p>{isAr ? 'لا توجد تجارب مطابقة لهذا الفلتر.' : 'Aucun TP ne correspond à ce filtre.'}</p>
                  <button
                    onClick={() => {
                      setCycleFilter('All');
                      setLevelFilter('Tous');
                      setStreamFilter('Toutes');
                      setSearch('');
                    }}
                    className="mt-2 rounded-lg bg-sky-500/20 px-3 py-1 font-medium text-sky-300 hover:bg-sky-500/30"
                  >
                    {isAr ? `إظهار جميع التجارب (${ALL_LABS.length})` : `Afficher les ${ALL_LABS.length} TP`}
                  </button>
                </div>
              ) : (
                [1, 2, 3, 4, 5].map((batch) => {
                  const items = filteredLabs.filter((l) => l.batch === batch);
                  if (items.length === 0) return null;
                  return (
                    <div key={batch} className="space-y-1">
                      <div className="px-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                        {BATCH_INFO[batch][lang]}
                      </div>
                      {items.map((lab) => {
                        const active = viewMode === 'lab' && activeLab.id === lab.id;
                        const mastered = completedIds.includes(lab.id);
                        return (
                          <button
                            key={lab.id}
                            onClick={() => selectLab(lab)}
                            className={`w-full rounded-lg border px-2.5 py-2 text-start transition ${
                              active
                                ? 'border-sky-500/50 bg-sky-500/15 text-white'
                                : 'border-transparent text-slate-300 hover:bg-slate-800/60'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-1.5">
                              <span className="text-xs font-medium leading-snug">{lab.title[lang]}</span>
                              {mastered && <Trophy className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />}
                            </div>
                            <div className="mt-1 flex items-center justify-between gap-1 text-[10px] text-slate-500">
                              <span className="truncate">
                                {lab.levels.join(' · ')}
                                {lab.streams && lab.streams[0] !== 'Commun' ? ` (${lab.streams.join('/')})` : ''}
                              </span>
                              <span className="shrink-0 font-mono text-sky-400/80">{lab.priority}</span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  );
                })
              )}
            </div>
          </aside>
        )}

        {/* Content Area */}
        <main className="min-w-0 flex-1">
          {viewMode === 'overview' ? (
            <CurriculumOverview lang={lang} onSelectLab={selectLab} />
          ) : (
            <div className="flex h-full flex-col lg:flex-row">
              {/* 3D Viewport Area */}
              <div className="relative flex min-h-[340px] flex-1 flex-col">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 bg-[#0f172a]/90 px-4 py-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded bg-sky-500/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-sky-300">
                        {activeLab.levels.join(' / ')} • {activeLab.semester}
                      </span>
                      {activeLab.streams && (
                        <span className="rounded bg-amber-500/15 px-1.5 py-0.5 font-mono text-[10px] text-amber-300">
                          {activeLab.streams.join(' / ')}
                        </span>
                      )}
                      <span className="font-mono text-[10px] text-slate-500">{activeLab.curriculumId}</span>
                    </div>
                    <h1 className={`mt-0.5 font-bold text-white ${projectorMode ? 'text-lg' : 'text-sm'}`}>
                      {activeLab.title[lang]}
                    </h1>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <div className="inline-flex rounded-lg border border-slate-700 bg-[#0b1020] p-0.5">
                      <button
                        onClick={() => switchLabMode('lab')}
                        className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-medium transition ${
                          labMode === 'lab' ? 'bg-sky-500/25 text-sky-200' : 'text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        <FlaskConical className="h-3 w-3" />
                        {isAr ? 'وضع المختبر' : 'Mode Labo'}
                      </button>
                      <button
                        onClick={() => switchLabMode('real')}
                        className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-medium transition ${
                          labMode === 'real' ? 'bg-amber-500/25 text-amber-200' : 'text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        <Globe2 className="h-3 w-3" />
                        {isAr ? 'تطبيق واقعي' : 'Application Réelle'}
                      </button>
                    </div>

                    <button
                      onClick={() => setShowCourse(true)}
                      className="inline-flex items-center gap-1 rounded-lg border border-emerald-500/40 bg-emerald-500/15 px-2.5 py-1 text-[11px] font-semibold text-emerald-300 transition hover:bg-emerald-500/25"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      {isAr ? 'الدرس & اختبار' : 'Cours & Quiz'}
                    </button>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => setPlaying((p) => !p)}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800/80 px-2 py-1 text-xs font-medium text-slate-100 hover:bg-slate-700"
                      >
                        {playing ? <Pause className="h-3.5 w-3.5 text-amber-400" /> : <Play className="h-3.5 w-3.5 text-emerald-400" />}
                      </button>
                      <button
                        onClick={() => {
                          setResetSignal((n) => n + 1);
                          setSimTime(0);
                        }}
                        className="rounded-lg border border-slate-700 bg-slate-800/80 p-1.5 text-slate-200 hover:bg-slate-700"
                        title={isAr ? 'إعادة التجربة' : 'Réinitialiser la simulation'}
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => setCameraResetSignal((n) => n + 1)}
                        className="rounded-lg border border-slate-700 bg-slate-800/80 p-1.5 text-slate-200 hover:bg-slate-700"
                        title={isAr ? 'إعادة الكاميرا' : 'Recentrer la caméra'}
                      >
                        <Camera className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Canvas */}
                <div className="relative min-w-0 flex-1">
                  <LabViewport
                    key={`${activeLab.id}-${labMode}`}
                    labId={`${activeLab.id}-${labMode}`}
                    params={safeParams}
                    playing={playing}
                    hideLabels={hideResults}
                    resetSignal={resetSignal}
                    cameraResetSignal={cameraResetSignal}
                    createScene={() => createSceneForLab(activeLab, labMode)}
                    onSimTime={setSimTime}
                  />

                  {computed.statusNote && !hideResults && (
                    <div className="pointer-events-none absolute start-3 top-3 max-w-[78%] rounded-lg border border-sky-500/30 bg-[#0b1020]/85 px-3 py-1.5 text-xs font-semibold text-sky-300 shadow-lg backdrop-blur">
                      {computed.statusNote[lang].replace(/\u20D7/g, '')}
                    </div>
                  )}

                  <div className="pointer-events-none absolute bottom-2.5 end-3 rounded-lg bg-[#0b1020]/75 px-2.5 py-1 text-[10px] text-slate-400 backdrop-blur">
                    {isAr ? 'اسحب للدوران • عجلة الفأرة للتكبير' : 'Glisser : orbite • Molette : zoom'}
                  </div>
                </div>
              </div>

              {/* Right Inspector Panel */}
              <div
                className={`flex w-full min-w-0 shrink-0 flex-col gap-3 overflow-y-auto overflow-x-hidden border-s border-slate-800/80 bg-[#11182c] p-3.5 ${
                  projectorMode ? 'lg:w-[400px]' : 'lg:w-[355px] xl:w-[395px]'
                }`}
              >
                {/* Role-Specific Studio Card */}
                {role === 'teacher' ? (
                  <TeacherPanel
                    lab={activeLab}
                    sheet={pedagogy.courseSheet}
                    lang={lang}
                    hideResults={hideResults}
                    onToggleHideResults={() => setHideResults((h) => !h)}
                    projectorMode={projectorMode}
                    onToggleProjectorMode={() => setProjectorMode((p) => !p)}
                  />
                ) : (
                  <StudentIntuitionCard
                    lab={activeLab}
                    sheet={pedagogy.courseSheet}
                    lang={lang}
                    completedIds={completedIds}
                    totalLabs={ALL_LABS.length}
                  />
                )}

                {/* Real-World Application Card */}
                {labMode === 'real' && (
                  <div className="space-y-2 rounded-xl border border-amber-500/40 bg-amber-500/10 p-3 text-xs">
                    <div className="flex items-center gap-1.5 font-semibold text-amber-300">
                      <Globe2 className="h-4 w-4" />
                      {pedagogy.realWorld.title[lang]}
                    </div>
                    <p className="leading-relaxed text-slate-200">{pedagogy.realWorld.context[lang]}</p>
                    <p className="font-medium text-amber-200/90">{pedagogy.realWorld.challenge[lang]}</p>
                    {goalCheck && (
                      <div
                        className={`flex items-center gap-2 rounded-lg border px-2.5 py-1.5 font-semibold ${
                          goalCheck.passed
                            ? 'border-emerald-500/50 bg-emerald-500/20 text-emerald-300'
                            : 'border-rose-500/40 bg-rose-500/15 text-rose-200'
                        }`}
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0" />
                        <span>{goalCheck.message[lang]}</span>
                      </div>
                    )}
                  </div>
                )}

                {/* Scenarios */}
                <div className="space-y-1.5">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    {isAr ? 'سيناريوهات جاهزة' : 'Scénarios d’expérimentation'}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {activeLab.scenarios.map((sc) => (
                      <button
                        key={sc.id}
                        onClick={() => {
                          setParams({ ...sc.params });
                          setResetSignal((n) => n + 1);
                        }}
                        title={sc.description[lang]}
                        className="rounded-lg border border-slate-700/80 bg-[#0d1426] px-2.5 py-1 text-[11px] font-medium text-slate-200 transition hover:border-sky-500/50 hover:text-sky-300"
                      >
                        {sc.label[lang]}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Outputs (maskable in Teacher mode for classroom board calculations!) */}
                <div className="grid grid-cols-2 gap-2">
                  {computed.outputs.map((out) => (
                    <div key={out.symbol} className="rounded-xl border border-slate-800/80 bg-[#0d1426] p-2.5">
                      <div className="flex items-center justify-between text-[10px] text-slate-400">
                        <span>{out.label[lang]}</span>
                        <span className="font-mono text-slate-500">{out.symbol}</span>
                      </div>
                      <div
                        className={`mt-1 font-mono font-bold ${projectorMode ? 'text-lg' : 'text-base'} ${
                          hideResults ? 'text-slate-600 select-none blur-[4px]' : accentClasses[out.accent || 'sky']
                        }`}
                      >
                        {hideResults ? '???' : out.value}{' '}
                        <span className="text-xs font-normal text-slate-400">{out.unit}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Inputs / Sliders */}
                <div className="space-y-3 rounded-xl border border-slate-800/80 bg-[#0d1426] p-3">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-200">
                    <Sliders className="h-3.5 w-3.5 text-sky-400" />
                    {isAr ? 'المتغيرات القابلة للضبط' : 'Paramètres manipulables (SI)'}
                  </div>
                  {activeLab.params.map((p) => (
                    <div key={p.key} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-300">
                          {p.label[lang]} <span className="font-mono text-slate-500">({p.symbol})</span>
                        </span>
                        <span className="font-mono font-semibold text-sky-300">
                          {p.type === 'select'
                            ? p.options?.find((o) => o.value === params[p.key])?.label[lang]
                            : `${params[p.key]} ${p.unit}`}
                        </span>
                      </div>
                      {p.type === 'select' && p.options ? (
                        <div className="flex flex-wrap gap-1">
                          {p.options.map((opt) => (
                            <button
                              key={opt.value}
                              onClick={() => setParams((prev) => ({ ...prev, [p.key]: opt.value }))}
                              className={`flex-1 rounded-md px-2 py-1 text-[11px] font-medium transition ${
                                params[p.key] === opt.value
                                  ? 'bg-sky-500/25 text-sky-200 ring-1 ring-sky-500/50'
                                  : 'bg-slate-800/70 text-slate-400 hover:text-slate-200'
                              }`}
                            >
                              {opt.label[lang]}
                            </button>
                          ))}
                        </div>
                      ) : (
                        <input
                          type="range"
                          className="lab-slider"
                          min={p.min}
                          max={p.max}
                          step={p.step}
                          value={params[p.key]}
                          onChange={(e) =>
                            setParams((prev) => ({ ...prev, [p.key]: parseFloat(e.target.value) }))
                          }
                        />
                      )}
                    </div>
                  ))}
                </div>

                {/* Live Graph */}
                {computed.graph && !hideResults && <ChartPanel graph={computed.graph} lang={lang} />}

                {/* Interactive Lab Notebook (Capture measurements & export TP report) */}
                <LabNotebook
                  lab={activeLab}
                  params={safeParams}
                  outputs={computed.outputs}
                  lang={lang}
                  studentName={profile?.name}
                />

                <button
                  onClick={() => setShowCourse(true)}
                  className="flex items-center justify-between rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-2.5 text-start text-xs font-medium text-emerald-200 transition hover:bg-emerald-500/20"
                >
                  <span>
                    {isAr
                      ? 'عرض الدرس، الملاحظات، التفسيرات والاختبار التقييمي'
                      : 'Afficher le cours, les constats, interprétations et Quiz Examen'}
                  </span>
                  <BookOpen className="h-4 w-4 shrink-0 text-emerald-300" />
                </button>
              </div>
            </div>
          )}
        </main>
      </div>

      {showCourse && (
        <CourseModal
          lab={activeLab}
          sheet={pedagogy.courseSheet}
          lang={lang}
          onClose={() => setShowCourse(false)}
        />
      )}

      {showCalc && <SciCalculator lang={lang} onClose={() => setShowCalc(false)} />}
    </div>
  );
}
