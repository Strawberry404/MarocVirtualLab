import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  BookOpenCheck,
  Calculator,
  Camera,
  CheckCircle2,
  ClipboardList,
  Download,
  FlaskConical,
  Globe2,
  GraduationCap,
  Languages,
  Maximize2,
  Minimize2,
  Moon,
  Pause,
  Play,
  RotateCcw,
  Search,
  Sliders,
  Sun,
  Timer,
  Trophy,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { ALL_LABS, createSceneForLab, getOfficialFileFallback } from './labs';
import { getLabPedagogy } from './labs/pedagogyData';
import { LabDefinition, LabMode, Lang } from './types/lab';
import type { StudentProfile, UserRole } from './components/WelcomeScreen';
import { BrandLogo } from './components/BrandLogo';
import { isSoundEnabled, playClick, playVictory, setSoundEnabled } from './utils/soundFx';

// Lazy-loaded components
const ChartPanel = lazy(() => import('./components/ChartPanel').then((m) => ({ default: m.ChartPanel })));
const WelcomeScreen = lazy(() => import('./components/WelcomeScreen').then((m) => ({ default: m.WelcomeScreen })));
const ClassCoursesView = lazy(() => import('./components/ClassCoursesView').then((m) => ({ default: m.ClassCoursesView })));
const CurriculumOverview = lazy(() => import('./components/CurriculumOverview').then((m) => ({ default: m.CurriculumOverview })));
const LabViewport = lazy(() => import('./components/LabViewport').then((m) => ({ default: m.LabViewport })));
const CourseModal = lazy(() => import('./components/CourseModal').then((m) => ({ default: m.CourseModal })));
const ExamModeModal = lazy(() => import('./components/ExamModeModal').then((m) => ({ default: m.ExamModeModal })));
const GlobalSearchModal = lazy(() => import('./components/GlobalSearchModal').then((m) => ({ default: m.GlobalSearchModal })));
const ProgressModal = lazy(() => import('./components/ProgressModal').then((m) => ({ default: m.ProgressModal })));
// Chargée à la première ouverture (éditeur mathématique MathLive)
const SciCalculator = lazy(() => import('./components/SciCalculator').then((m) => ({ default: m.SciCalculator })));
const TeacherPanel = lazy(() => import('./components/TeacherPanel').then((m) => ({ default: m.TeacherPanel })));
const LabNotebook = lazy(() => import('./components/LabNotebook').then((m) => ({ default: m.LabNotebook })));
const MathFormula = lazy(() => import('./components/MathFormula').then((m) => ({ default: m.MathFormula })));
const MathText = lazy(() => import('./components/MathFormula').then((m) => ({ default: m.MathText })));

const PROFILE_KEY = 'maroc-virtuallab-profile';
const PROGRESS_KEY = 'maroc-virtuallab-completed';
const THEME_KEY = 'maroc-virtuallab-theme';

const VALID_LEVELS = new Set([
  '1AP', '2AP', '3AP', '4AP', '5AP', '6AP',
  '1AC', '2AC', '3AC',
  'TC', '1BAC', '2BAC',
]);

type AppScreen = 'welcome' | 'courses' | 'lab' | 'overview';
type InspectorTab = 'manipulate' | 'course' | 'notebook';
type AppTheme = 'light' | 'dark';

type ParsedRoute =
  | { screen: 'welcome'; invalid?: true }
  | { screen: 'courses'; level: string }
  | { screen: 'lab'; lab: LabDefinition; mode: LabMode; hide?: boolean; sharedParams?: Record<string, number> }
  | { screen: 'overview' };

function safeDecode(s: string): string {
  try {
    return decodeURIComponent(s);
  } catch {
    return '';
  }
}

function normalizeLevel(raw: string): string | null {
  const upper = raw.trim().toUpperCase();
  return VALID_LEVELS.has(upper) ? upper : null;
}

function defaultStreamForLevel(level: string): string {
  if (level.endsWith('AP') || level.endsWith('AC')) return 'Commun';
  if (level === 'TC') return 'TCS';
  if (level === '1BAC') return 'Sc. Ex';
  return 'PC';
}

function parseBrowserRoute(pathname: string, search: string): ParsedRoute {
  const trimmed = pathname.replace(/\/+$/, '') || '/';
  const lower = trimmed.toLowerCase();

  if (lower === '/' || lower === '/home') {
    return { screen: 'welcome' };
  }
  if (lower === '/programme' || lower === '/officiel') {
    return { screen: 'overview' };
  }
  if (lower.startsWith('/cours/')) {
    const rawLevel = safeDecode(trimmed.slice('/cours/'.length).split('/')[0] || '');
    const level = normalizeLevel(rawLevel);
    if (level) return { screen: 'courses', level };
  }
  if (lower.startsWith('/lab/')) {
    const rawId = safeDecode(trimmed.slice('/lab/'.length).split('/')[0] || '');
    const lab = ALL_LABS.find((l) => l.id === rawId || l.id.toLowerCase() === rawId.toLowerCase());
    if (lab) {
      const qs = new URLSearchParams(search);
      const mode: LabMode = qs.get('mode') === 'real' ? 'real' : 'lab';
      const hide = qs.get('hide') === '1';
      let sharedParams: Record<string, number> | undefined;
      const rawP = qs.get('p');
      if (rawP) {
        try {
          const parsed = JSON.parse(rawP) as Record<string, unknown>;
          const clean: Record<string, number> = {};
          for (const [k, v] of Object.entries(parsed)) {
            if (typeof v === 'number' && Number.isFinite(v)) clean[k] = v;
          }
          if (Object.keys(clean).length > 0) sharedParams = clean;
        } catch {
          // ignore invalid shared params
        }
      }
      return { screen: 'lab', lab, mode, hide, sharedParams };
    }
  }
  return { screen: 'welcome', invalid: true };
}

function pushBrowserUrl(url: string, replace = false) {
  if (typeof window === 'undefined') return;
  const current = `${window.location.pathname}${window.location.search}`;
  if (current === url) return;
  if (replace) {
    window.history.replaceState(null, '', url);
  } else {
    window.history.pushState(null, '', url);
  }
}

function PageLoader({ lang }: { lang: Lang }) {
  return (
    <div className="flex h-full min-h-[200px] w-full flex-col items-center justify-center gap-3 bg-slate-50 text-slate-600 dark:bg-[#0b1020] dark:text-slate-300">
      <div className="h-7 w-7 animate-spin rounded-full border-2 border-sky-500/30 border-t-sky-500" />
      <span className="text-xs font-medium">
        {lang === 'ar' ? 'جاري التحميل...' : 'Chargement...'}
      </span>
    </div>
  );
}

function loadTheme(): AppTheme {
  try {
    const raw = localStorage.getItem(THEME_KEY);
    return raw === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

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

function inferCycle(level: string): 'Primaire' | 'Collège' | 'Lycée' {
  if (level.endsWith('AP')) return 'Primaire';
  if (level.endsWith('AC')) return 'Collège';
  return 'Lycée';
}

export default function App() {
  const initialRoute = useMemo<ParsedRoute>(
    () =>
      typeof window !== 'undefined'
        ? parseBrowserRoute(window.location.pathname, window.location.search)
        : { screen: 'welcome' },
    []
  );

  const [lang, setLang] = useState<Lang>('fr');
  const [theme, setTheme] = useState<AppTheme>(() => loadTheme());
  const [profile, setProfile] = useState<StudentProfile | null>(() => {
    const saved = loadProfile();
    if (initialRoute.screen === 'courses') {
      if (!saved || saved.level !== initialRoute.level) {
        return {
          name: saved?.name || 'Élève',
          role: saved?.role ?? 'student',
          cycle: inferCycle(initialRoute.level),
          level: initialRoute.level,
          stream:
            saved?.level === initialRoute.level
              ? saved.stream
              : defaultStreamForLevel(initialRoute.level),
        };
      }
    }
    return saved;
  });
  const [role, setRole] = useState<UserRole>(() => loadProfile()?.role ?? 'student');
  const [completedIds, setCompletedIds] = useState<string[]>(() => loadCompleted());

  useEffect(() => {
    if (initialRoute.screen === 'welcome' && initialRoute.invalid && typeof window !== 'undefined') {
      window.history.replaceState(null, '', '/');
    }
  }, [initialRoute]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === 'light' ? 'dark' : 'light'));

  const [screen, setScreen] = useState<AppScreen>(initialRoute.screen);
  const [inspectorTab, setInspectorTab] = useState<InspectorTab>('manipulate');

  const [labMode, setLabMode] = useState<LabMode>(
    initialRoute.screen === 'lab' ? initialRoute.mode : 'lab'
  );
  const [showCourseModal, setShowCourseModal] = useState(false);
  const [showExamModal, setShowExamModal] = useState(false);
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [showProgressModal, setShowProgressModal] = useState(false);
  const [showChrono, setShowChrono] = useState(false);
  const [chronoZero, setChronoZero] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showCalc, setShowCalc] = useState(false);
  const [soundOn, setSoundOn] = useState<boolean>(() => isSoundEnabled());
  const [hideResults, setHideResults] = useState<boolean>(() =>
    initialRoute.screen === 'lab' ? Boolean(initialRoute.hide) : false
  );
  const [projectorMode, setProjectorMode] = useState(false);

  const viewportBoxRef = useRef<HTMLDivElement>(null);
  const screenshotFnRef = useRef<(() => string | null) | null>(null);

  // Global Ctrl+K / Cmd+K quick search shortcut
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setShowSearchModal((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const handleCapturePng = () => {
    const dataUrl = screenshotFnRef.current?.();
    if (!dataUrl) return;
    playClick();
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `MarocVirtualLab-${activeLab.id}.png`;
    a.click();
  };

  const handleToggleFullscreen = () => {
    playClick();
    const el = viewportBoxRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else {
      el.requestFullscreen?.().catch(() => {});
    }
  };

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    setSoundEnabled(next);
    if (next) playClick();
  };

  const initialLab =
    initialRoute.screen === 'lab'
      ? initialRoute.lab
      : ALL_LABS.find((l) => l.id === 'dipole-rc') || ALL_LABS[0];
  const [activeLab, setActiveLab] = useState<LabDefinition>(initialLab);
  const [params, setParams] = useState<Record<string, number>>(() => {
    const base =
      initialRoute.screen === 'lab' && initialRoute.mode === 'real'
        ? {
            ...getLabPedagogy(
              initialLab.id,
              initialLab.curriculumId,
              initialLab.title.fr,
              initialLab.title.ar,
              initialLab.hypothesis.fr,
              initialLab.hypothesis.ar,
              getOfficialFileFallback(initialLab),
              initialLab.levels,
              initialLab.equations,
              getDefaultParams(initialLab)
            ).realWorld.presetParams,
          }
        : getDefaultParams(initialLab);
    if (initialRoute.screen === 'lab' && initialRoute.sharedParams) {
      return { ...base, ...initialRoute.sharedParams };
    }
    return base;
  });
  const [playing, setPlaying] = useState(true);
  const [resetSignal, setResetSignal] = useState(0);
  const [cameraResetSignal, setCameraResetSignal] = useState(0);
  const [simTime, setSimTime] = useState(0);

  const isAr = lang === 'ar';
  const currentLevel = profile?.level ?? '2BAC';
  const currentStream = profile?.stream ?? 'PC';

  const saveProfile = useCallback((next: StudentProfile) => {
    setProfile(next);
    setRole(next.role);
    try {
      localStorage.setItem(PROFILE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  }, []);

  const openLabInternal = useCallback(
    (
      lab: LabDefinition,
      mode: LabMode,
      syncUrl: boolean,
      opts?: { hide?: boolean; sharedParams?: Record<string, number> }
    ) => {
      setActiveLab(lab);
      setLabMode(mode);
      const ped = getLabPedagogy(
        lab.id,
        lab.curriculumId,
        lab.title.fr,
        lab.title.ar,
        lab.hypothesis.fr,
        lab.hypothesis.ar,
        getOfficialFileFallback(lab),
        lab.levels,
        lab.equations,
        getDefaultParams(lab)
      );
      const baseParams = mode === 'real' ? { ...ped.realWorld.presetParams } : getDefaultParams(lab);
      setParams(opts?.sharedParams ? { ...baseParams, ...opts.sharedParams } : baseParams);
      setHideResults(Boolean(opts?.hide));
      setInspectorTab('manipulate');
      setPlaying(true);
      setSimTime(0);
      setResetSignal((n) => n + 1);
      setScreen('lab');
      if (syncUrl) {
        const qs = new URLSearchParams();
        if (mode === 'real') qs.set('mode', 'real');
        if (opts?.hide) qs.set('hide', '1');
        const query = qs.toString();
        pushBrowserUrl(`/lab/${lab.id}${query ? `?${query}` : ''}`);
      }
    },
    []
  );

  // Sync with Browser Back / Forward navigation
  useEffect(() => {
    const handlePopState = () => {
      const route = parseBrowserRoute(window.location.pathname, window.location.search);
      setProjectorMode(false);
      setShowCourseModal(false);
      setShowExamModal(false);
      setShowSearchModal(false);
      setShowProgressModal(false);
      if (route.screen === 'welcome') {
        setHideResults(false);
        setScreen('welcome');
      } else if (route.screen === 'overview') {
        setHideResults(false);
        setScreen('overview');
      } else if (route.screen === 'courses') {
        setHideResults(false);
        setProfile((prev) => {
          if (prev && prev.level === route.level) return prev;
          const updated: StudentProfile = {
            name: prev?.name || 'Élève',
            role: prev?.role ?? 'student',
            cycle: inferCycle(route.level),
            level: route.level,
            stream: defaultStreamForLevel(route.level),
          };
          try {
            localStorage.setItem(PROFILE_KEY, JSON.stringify(updated));
          } catch {
            // ignore
          }
          return updated;
        });
        setScreen('courses');
      } else if (route.screen === 'lab') {
        openLabInternal(route.lab, route.mode, false, {
          hide: route.hide,
          sharedParams: route.sharedParams,
        });
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [openLabInternal]);

  const handleStartFromWelcome = (nextProfile: StudentProfile) => {
    saveProfile(nextProfile);
    setHideResults(false);
    setProjectorMode(false);
    setScreen('courses');
    pushBrowserUrl(`/cours/${nextProfile.level.toLowerCase()}`);
  };

  const handleChangeLevel = (nextLevel: string, nextStream: string) => {
    const updated: StudentProfile = {
      name: profile?.name ?? (role === 'teacher' ? (isAr ? 'أستاذ' : 'Professeur') : isAr ? 'تلميذ' : 'Élève'),
      role,
      cycle: inferCycle(nextLevel),
      level: nextLevel,
      stream: nextStream,
    };
    saveProfile(updated);
    if (screen === 'courses') {
      pushBrowserUrl(`/cours/${nextLevel.toLowerCase()}`);
    }
  };

  const toggleRole = (nextRole: UserRole) => {
    setRole(nextRole);
    if (nextRole === 'student') {
      setHideResults(false);
      setProjectorMode(false);
    }
    if (profile) {
      saveProfile({ ...profile, role: nextRole });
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

  const launchLab = (lab: LabDefinition, mode: LabMode = 'lab') => {
    openLabInternal(lab, mode, true);
  };

  const switchLabMode = (mode: LabMode) => {
    setLabMode(mode);
    setResetSignal((n) => n + 1);
    setSimTime(0);
    setParams(mode === 'real' ? { ...pedagogy.realWorld.presetParams } : getDefaultParams(activeLab));
    const qs = new URLSearchParams();
    if (mode === 'real') qs.set('mode', 'real');
    if (hideResults) qs.set('hide', '1');
    const query = qs.toString();
    pushBrowserUrl(`/lab/${activeLab.id}${query ? `?${query}` : ''}`);
  };

  const safeParams = useMemo(
    () => ({ ...getDefaultParams(activeLab), ...params }),
    [activeLab, params]
  );

  const computed = useMemo(() => activeLab.compute(safeParams, simTime), [activeLab, safeParams, simTime]);
  const goalCheck = labMode === 'real' && pedagogy.realWorld.checkGoal ? pedagogy.realWorld.checkGoal(safeParams) : null;

  useEffect(() => {
    if (goalCheck?.passed && !completedIds.includes(activeLab.id)) {
      playVictory();
      const next = [...completedIds, activeLab.id];
      setCompletedIds(next);
      try {
        localStorage.setItem(PROGRESS_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
    }
  }, [goalCheck?.passed, activeLab.id, completedIds]);

  if (screen === 'welcome') {
    return (
      <Suspense fallback={<div className="h-screen w-screen"><PageLoader lang={lang} /></div>}>
        <WelcomeScreen
          lang={lang}
          onToggleLang={() => setLang((l) => (l === 'fr' ? 'ar' : 'fr'))}
          theme={theme}
          onToggleTheme={toggleTheme}
          initialProfile={profile}
          onStart={handleStartFromWelcome}
        />
      </Suspense>
    );
  }

  const accentClasses: Record<string, string> = {
    sky: 'text-sky-600 dark:text-sky-400',
    emerald: 'text-emerald-600 dark:text-emerald-400',
    amber: 'text-amber-600 dark:text-amber-400',
    rose: 'text-rose-600 dark:text-rose-400',
  };

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="flex h-screen w-screen flex-col overflow-hidden bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-[#0b1020] dark:text-slate-100"
    >
      {/* Clean, Minimal Top Header */}
      <header className="flex h-14 shrink-0 items-center justify-between gap-2 border-b border-slate-200 bg-white/95 px-4 shadow-sm shadow-slate-200/50 backdrop-blur dark:border-slate-800/80 dark:bg-[#0d1426] dark:shadow-none">
        <div className="flex items-center gap-3">
          {screen === 'lab' || screen === 'overview' ? (
            <button
              onClick={() => {
                setProjectorMode(false);
                setScreen('courses');
                pushBrowserUrl(`/cours/${currentLevel.toLowerCase()}`);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-sky-400 hover:bg-sky-50 hover:text-sky-700 dark:border-slate-700/80 dark:bg-slate-800/60 dark:text-slate-100 dark:hover:border-sky-500/60 dark:hover:bg-slate-800 dark:hover:text-sky-300"
            >
              <ArrowLeft className={`h-3.5 w-3.5 ${isAr ? 'rotate-180' : ''}`} />
              <span>{isAr ? `دروس ${currentLevel}` : `Mes cours (${currentLevel})`}</span>
            </button>
          ) : null}

          <button
            onClick={() => {
              setScreen('welcome');
              pushBrowserUrl('/');
            }}
            className="flex items-center gap-2 text-start transition hover:opacity-90"
            title={isAr ? 'العودة إلى الصفحة الرئيسية' : 'Retour à l’accueil'}
          >
            <BrandLogo size={32} className="shrink-0" />
            <div className="hidden sm:block">
              <div className="text-sm font-bold leading-tight text-slate-900 dark:text-white">
                {isAr ? 'المختبر الافتراضي 3D' : 'Maroc VirtualLab 3D'}
              </div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400">
                {isAr ? 'البرنامج الرسمي المغربي' : 'Programme Officiel Marocain'}
              </div>
            </div>
          </button>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Global Quick Search (Ctrl+K) */}
          <button
            onClick={() => {
              playClick();
              setShowSearchModal(true);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-100/80 px-2.5 py-1.5 text-xs font-medium text-slate-600 transition hover:border-sky-400 hover:bg-sky-50 hover:text-sky-700 dark:border-slate-700/80 dark:bg-slate-800/40 dark:text-slate-300 dark:hover:border-sky-500/60 dark:hover:bg-slate-800"
            title={isAr ? 'بحث سريع في جميع الدروس (Ctrl+K)' : 'Recherche rapide (Ctrl+K)'}
          >
            <Search className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
            <span className="hidden lg:inline">{isAr ? 'بحث' : 'Rechercher'}</span>
            <kbd className="hidden rounded border border-slate-300 bg-white px-1 py-0.5 font-mono text-[9px] text-slate-500 xl:inline dark:border-slate-600 dark:bg-slate-900 dark:text-slate-400">
              Ctrl K
            </kbd>
          </button>

          {/* Student Progress & Certificate ("Mon Parcours") */}
          <button
            onClick={() => {
              playClick();
              setShowProgressModal(true);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-100/80 px-2 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-amber-400 hover:bg-amber-50 hover:text-amber-700 dark:border-slate-700/80 dark:bg-slate-800/40 dark:text-slate-200 dark:hover:border-amber-500/50 dark:hover:bg-slate-800"
            title={isAr ? 'مساري العلمي والشهادة' : 'Mon Parcours & Attestation'}
          >
            <Trophy className="h-3.5 w-3.5 text-amber-500" />
            <span className="hidden font-mono text-[11px] xl:inline">{completedIds.length}/{ALL_LABS.length}</span>
          </button>

          {/* Mobile compact Role Toggle (< md) */}
          <button
            onClick={() => toggleRole(role === 'teacher' ? 'student' : 'teacher')}
            className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1.5 text-[11px] font-semibold transition md:hidden ${
              role === 'teacher'
                ? 'border-indigo-300 bg-indigo-50 text-indigo-700 dark:border-indigo-500/50 dark:bg-indigo-500/20 dark:text-indigo-200'
                : 'border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-500/50 dark:bg-emerald-500/20 dark:text-emerald-200'
            }`}
            title={role === 'teacher' ? (isAr ? 'تبديل إلى وضع التلميذ' : 'Passer en mode Élève') : isAr ? 'تبديل إلى وضع الأستاذ' : 'Passer en mode Professeur'}
          >
            {role === 'teacher' ? <GraduationCap className="h-3.5 w-3.5" /> : <BookOpenCheck className="h-3.5 w-3.5" />}
          </button>

          {/* Clean Role Switch (Desktop) */}
          <div className="hidden rounded-lg border border-slate-200 bg-slate-100 p-0.5 md:inline-flex dark:border-slate-700/80 dark:bg-[#0b1020]">
            <button
              onClick={() => toggleRole('student')}
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-semibold transition ${
                role === 'student'
                  ? 'bg-white text-emerald-700 shadow-sm dark:bg-emerald-500/25 dark:text-emerald-200 dark:shadow-none'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              <BookOpenCheck className="h-3.5 w-3.5" />
              {isAr ? 'تلميذ' : 'Élève'}
            </button>
            <button
              onClick={() => toggleRole('teacher')}
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-semibold transition ${
                role === 'teacher'
                  ? 'bg-white text-indigo-700 shadow-sm dark:bg-indigo-500/25 dark:text-indigo-200 dark:shadow-none'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              <GraduationCap className="h-3.5 w-3.5" />
              {isAr ? 'أستاذ' : 'Professeur'}
            </button>
          </div>

          {screen === 'lab' && (
            <button
              onClick={() => setShowCalc((v) => !v)}
              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition ${
                showCalc
                  ? 'border-amber-400 bg-amber-100 text-amber-800 dark:border-amber-500/60 dark:bg-amber-500/20 dark:text-amber-200'
                  : 'border-slate-200 bg-slate-100/80 text-slate-700 hover:bg-slate-200/70 dark:border-slate-700/80 dark:bg-slate-800/40 dark:text-slate-200 dark:hover:bg-slate-800'
              }`}
              title={isAr ? 'آلة حاسبة علمية SI' : 'Calculatrice SI'}
            >
              <Calculator className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
              <span className="hidden lg:inline">{isAr ? 'حاسبة' : 'Calc SI'}</span>
            </button>
          )}

          {/* Sound Effects Mute / Unmute Toggle */}
          <button
            onClick={toggleSound}
            className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1.5 text-xs font-semibold transition active:scale-95 ${
              soundOn
                ? 'border-slate-200 bg-slate-100/80 text-slate-700 hover:border-emerald-400/70 hover:bg-emerald-50 hover:text-emerald-700 dark:border-slate-700/80 dark:bg-slate-800/40 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-emerald-300'
                : 'border-slate-200 bg-slate-100/40 text-slate-400 hover:bg-slate-200/70 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-500'
            }`}
            title={soundOn ? (isAr ? 'كتم الصوت' : 'Couper les sons') : isAr ? 'تفعيل الصوت' : 'Activer les sons'}
            aria-label={soundOn ? (isAr ? 'كتم الصوت' : 'Couper les sons') : isAr ? 'تفعيل الصوت' : 'Activer les sons'}
          >
            {soundOn ? <Volume2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" /> : <VolumeX className="h-3.5 w-3.5" />}
          </button>

          {/* Animated Light / Dark Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="group inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-100/80 px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition-all duration-200 hover:border-amber-400/70 hover:bg-amber-50 hover:text-amber-700 active:scale-95 dark:border-slate-700/80 dark:bg-slate-800/40 dark:text-slate-200 dark:hover:border-amber-400/60 dark:hover:bg-slate-800 dark:hover:text-amber-300"
            title={
              theme === 'dark'
                ? isAr
                  ? 'التبديل إلى الوضع النهاري'
                  : 'Passer au mode clair'
                : isAr
                  ? 'التبديل إلى الوضع الليلي'
                  : 'Passer au mode sombre'
            }
            aria-label={
              theme === 'dark'
                ? isAr
                  ? 'التبديل إلى الوضع النهاري'
                  : 'Passer au mode clair'
                : isAr
                  ? 'التبديل إلى الوضع الليلي'
                  : 'Passer au mode sombre'
            }
          >
            {theme === 'dark' ? (
              <Sun className="h-3.5 w-3.5 text-amber-400 transition-transform duration-300 group-hover:rotate-45" />
            ) : (
              <Moon className="h-3.5 w-3.5 text-indigo-600 transition-transform duration-300 group-hover:-rotate-12" />
            )}
            <span className="hidden xl:inline">
              {theme === 'dark' ? (isAr ? 'نهاري' : 'Clair') : isAr ? 'ليلي' : 'Sombre'}
            </span>
          </button>

          <button
            onClick={() => setLang((l) => (l === 'fr' ? 'ar' : 'fr'))}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-100/80 px-3 py-1.5 text-xs font-semibold text-slate-800 transition hover:border-sky-400 hover:bg-sky-50 hover:text-sky-700 dark:border-slate-700/80 dark:bg-slate-800/40 dark:text-slate-100 dark:hover:border-sky-500/50 dark:hover:bg-slate-800"
          >
            <Languages className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
            {isAr ? 'FR' : 'العربية'}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="min-h-0 flex-1 overflow-hidden">
        {screen === 'courses' && (
          <Suspense fallback={<PageLoader lang={lang} />}>
            <ClassCoursesView
              lang={lang}
              theme={theme}
              level={currentLevel}
              stream={currentStream}
              role={role}
              studentName={profile?.name}
              completedIds={completedIds}
              onChangeLevel={handleChangeLevel}
              onLaunchLab={(lab, mode) => launchLab(lab, mode ?? 'lab')}
              onOpenFullIndex={() => {
                setScreen('overview');
                pushBrowserUrl('/programme');
              }}
              onStartExam={() => {
                playClick();
                setShowExamModal(true);
              }}
            />
          </Suspense>
        )}

        {screen === 'overview' && (
          <div className="h-full">
            <Suspense fallback={<PageLoader lang={lang} />}>
              <CurriculumOverview
                lang={lang}
                onSelectLab={(lab) => launchLab(lab, 'lab')}
                onSelectLevel={(lvl) => {
                  handleChangeLevel(lvl, defaultStreamForLevel(lvl));
                  setScreen('courses');
                  pushBrowserUrl(`/cours/${lvl.toLowerCase()}`);
                }}
              />
            </Suspense>
          </div>
        )}

        {screen === 'lab' && (
          <div className="flex h-full flex-col md:flex-row">
            {/* Spacious 3D Viewport (~65–72% width even on scaled laptops!) */}
            <div className="relative flex min-h-[300px] min-w-0 flex-1 flex-col overflow-hidden">
              {/* Clean Lab Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-white/95 px-4 py-2 dark:border-slate-800/80 dark:bg-[#0f172a]/90">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-[10px]">
                    <span className="rounded bg-sky-100 px-1.5 py-0.5 font-mono font-semibold text-sky-700 dark:bg-sky-500/15 dark:text-sky-300">
                      {activeLab.levels.join(' / ')} • {activeLab.semester}
                    </span>
                    <span className="truncate font-mono text-slate-500">{activeLab.curriculumId}</span>
                  </div>
                  <h1 className={`mt-0.5 truncate font-bold text-slate-900 dark:text-white ${projectorMode ? 'text-lg' : 'text-sm'}`}>
                    {activeLab.title[lang]}
                  </h1>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {/* Dual Mode Switcher */}
                  <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-0.5 dark:border-slate-700 dark:bg-[#0b1020]">
                    <button
                      onClick={() => switchLabMode('lab')}
                      className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-medium transition ${
                        labMode === 'lab'
                          ? 'bg-white text-sky-700 shadow-sm dark:bg-sky-500/25 dark:text-sky-200 dark:shadow-none'
                          : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                      }`}
                    >
                      <FlaskConical className="h-3 w-3" />
                      {isAr ? 'وضع المختبر' : 'Mode Labo'}
                    </button>
                    <button
                      onClick={() => switchLabMode('real')}
                      className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-medium transition ${
                        labMode === 'real'
                          ? 'bg-white text-amber-700 shadow-sm dark:bg-amber-500/25 dark:text-amber-200 dark:shadow-none'
                          : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                      }`}
                    >
                      <Globe2 className="h-3 w-3" />
                      {isAr ? 'تطبيق واقعي' : 'Application Réelle'}
                    </button>
                  </div>

                  {/* Playback Controls */}
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => setPlaying((p) => !p)}
                      className="rounded-lg border border-slate-200 bg-slate-100 p-1.5 text-slate-700 transition hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100 dark:hover:bg-slate-700"
                      title={playing ? (isAr ? 'إيقاف' : 'Pause') : isAr ? 'تشغيل' : 'Play'}
                    >
                      {playing ? (
                        <Pause className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
                      ) : (
                        <Play className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                      )}
                    </button>
                    <button
                      onClick={() => {
                        setResetSignal((n) => n + 1);
                        setSimTime(0);
                      }}
                      className="rounded-lg border border-slate-200 bg-slate-100 p-1.5 text-slate-700 transition hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-slate-700"
                      title={isAr ? 'إعادة التجربة' : 'Réinitialiser'}
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={() => setCameraResetSignal((n) => n + 1)}
                      className="rounded-lg border border-slate-200 bg-slate-100 p-1.5 text-slate-700 transition hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-slate-700"
                      title={isAr ? 'توسيط الكاميرا' : 'Recentrer la caméra'}
                    >
                      <Camera className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={() => {
                        playClick();
                        setShowChrono((v) => !v);
                        setChronoZero(simTime);
                      }}
                      className={`rounded-lg border p-1.5 transition ${
                        showChrono
                          ? 'border-sky-400 bg-sky-100 text-sky-700 dark:border-sky-500/60 dark:bg-sky-500/20 dark:text-sky-300'
                          : 'border-slate-200 bg-slate-100 text-slate-700 hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-slate-700'
                      }`}
                      title={isAr ? 'كرونومتر افتراضي' : 'Chronomètre virtuel'}
                    >
                      <Timer className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={handleCapturePng}
                      className="rounded-lg border border-slate-200 bg-slate-100 p-1.5 text-slate-700 transition hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-slate-700"
                      title={isAr ? 'التقاط صورة PNG للمختبر 3D' : 'Capturer en PNG 3D'}
                    >
                      <Download className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={handleToggleFullscreen}
                      className="rounded-lg border border-slate-200 bg-slate-100 p-1.5 text-slate-700 transition hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-slate-700"
                      title={isFullscreen ? (isAr ? 'خروج من ملء الشاشة' : 'Quitter plein écran') : isAr ? 'ملء الشاشة 3D' : 'Plein écran 3D'}
                    >
                      {isFullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
                    </button>
                  </div>
                </div>
              </div>

              {/* 3D Canvas */}
              <div ref={viewportBoxRef} className="relative min-w-0 flex-1">
                <Suspense
                  fallback={
                    <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[#0a0f1f] text-slate-200">
                      <div className="h-8 w-8 animate-spin rounded-full border-2 border-sky-400/30 border-t-sky-400" />
                      <div className="text-xs font-medium tracking-wide text-sky-200">
                        {isAr ? 'جاري تحميل المختبر 3D...' : 'Chargement de la scène 3D...'}
                      </div>
                    </div>
                  }
                >
                  <LabViewport
                    key={`${activeLab.id}-${labMode}`}
                    labId={`${activeLab.id}-${labMode}`}
                    lang={lang}
                    params={safeParams}
                    playing={playing}
                    hideLabels={hideResults}
                    resetSignal={resetSignal}
                    cameraResetSignal={cameraResetSignal}
                    createScene={() => createSceneForLab(activeLab, labMode)}
                    onSimTime={setSimTime}
                    onScreenshotReady={(fn) => {
                      screenshotFnRef.current = fn;
                    }}
                  />
                </Suspense>

                {showChrono && (
                  <div className="absolute end-3 top-3 flex items-center gap-2 rounded-lg border border-sky-300/80 bg-white/92 px-3 py-1.5 font-mono text-xs font-bold text-slate-800 shadow-md backdrop-blur dark:border-sky-500/40 dark:bg-[#0b1020]/90 dark:text-sky-200">
                    <Timer className="h-3.5 w-3.5 text-sky-500" />
                    <span dir="ltr">{Math.max(0, simTime - chronoZero).toFixed(2)} s</span>
                    <button
                      onClick={() => setChronoZero(simTime)}
                      className="rounded bg-sky-100 px-1.5 py-0.5 font-sans text-[10px] font-semibold text-sky-700 hover:bg-sky-200 dark:bg-sky-500/20 dark:text-sky-300"
                    >
                      0.00
                    </button>
                  </div>
                )}

                {computed.statusNote && !hideResults && (
                  <div className="pointer-events-none absolute start-3 top-3 max-w-[75%] rounded-lg border border-sky-300/80 bg-white/90 px-3 py-1.5 text-xs font-semibold text-sky-800 shadow-md backdrop-blur dark:border-sky-500/30 dark:bg-[#0b1020]/85 dark:text-sky-300 dark:shadow-lg">
                    {computed.statusNote[lang].replace(/\u20D7/g, '')}
                  </div>
                )}

                <div className="pointer-events-none absolute bottom-2.5 end-3 rounded-lg bg-white/85 px-2.5 py-1 text-[10px] font-medium text-slate-600 shadow-sm backdrop-blur dark:bg-[#0b1020]/75 dark:text-slate-400 dark:shadow-none">
                  {isAr ? 'اسحب للدوران • عجلة الفأرة للتكبير' : 'Glisser : orbite • Molette : zoom'}
                </div>
              </div>
            </div>

            {/* Clean, Decluttered 3-Tab Right Inspector Panel */}
            <aside
              className={`flex max-h-[48vh] w-full min-w-0 shrink-0 flex-col border-t border-slate-200 bg-slate-50 md:max-h-none md:border-s md:border-t-0 dark:border-slate-800/80 dark:bg-[#11182c] ${
                projectorMode ? 'md:w-[360px] lg:w-[400px]' : 'md:w-[335px] lg:w-[375px] xl:w-[400px]'
              }`}
            >
              {/* 3 Clean Tabs */}
              <div className="grid shrink-0 grid-cols-3 gap-1 border-b border-slate-200 bg-white p-1.5 text-xs font-semibold dark:border-slate-800/80 dark:bg-[#0d1426]">
                <button
                  onClick={() => setInspectorTab('manipulate')}
                  className={`flex items-center justify-center gap-1.5 rounded-lg py-2 transition ${
                    inspectorTab === 'manipulate'
                      ? 'bg-sky-100 text-sky-700 dark:bg-sky-500/20 dark:text-sky-300'
                      : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-transparent dark:hover:text-slate-200'
                  }`}
                >
                  <Sliders className="h-3.5 w-3.5" />
                  {isAr ? 'المناولة' : 'Manipuler'}
                </button>
                <button
                  onClick={() => setInspectorTab('course')}
                  className={`flex items-center justify-center gap-1.5 rounded-lg py-2 transition ${
                    inspectorTab === 'course'
                      ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300'
                      : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-transparent dark:hover:text-slate-200'
                  }`}
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  {isAr ? 'الدرس' : 'Cours'}
                </button>
                <button
                  onClick={() => setInspectorTab('notebook')}
                  className={`flex items-center justify-center gap-1.5 rounded-lg py-2 transition ${
                    inspectorTab === 'notebook'
                      ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300'
                      : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-transparent dark:hover:text-slate-200'
                  }`}
                >
                  <ClipboardList className="h-3.5 w-3.5" />
                  {role === 'teacher' ? (isAr ? 'الأستاذ' : 'Prof & TP') : isAr ? 'الدفتر' : 'Cahier TP'}
                </button>
              </div>

              {/* Tab Content */}
              <div className="flex-1 space-y-3.5 overflow-y-auto overflow-x-hidden p-4">
                {inspectorTab === 'manipulate' && (
                  <>
                    {/* Compact Real-World Challenge Banner (only in Application Réelle mode) */}
                    {labMode === 'real' && (
                      <div className="space-y-2 rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs dark:border-amber-500/40 dark:bg-amber-500/10">
                        <div className="font-semibold text-amber-800 dark:text-amber-300">{pedagogy.realWorld.title[lang]}</div>
                        <p className="text-slate-700 dark:text-slate-200">{pedagogy.realWorld.challenge[lang]}</p>
                        {goalCheck && (
                          <div
                            className={`flex items-center gap-2 rounded-lg border px-2.5 py-1.5 font-semibold ${
                              goalCheck.passed
                                ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-500/50 dark:bg-emerald-500/20 dark:text-emerald-300'
                                : 'border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-500/40 dark:bg-rose-500/15 dark:text-rose-200'
                            }`}
                          >
                            <CheckCircle2 className="h-4 w-4 shrink-0" />
                            <span>{goalCheck.message[lang]}</span>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Live Measurements */}
                    <div className="grid grid-cols-2 gap-2">
                      {computed.outputs.map((out) => (
                        <div
                          key={out.symbol}
                          className="rounded-xl border border-slate-200 bg-white p-2.5 shadow-sm shadow-slate-200/40 dark:border-slate-800/80 dark:bg-[#0d1426] dark:shadow-none"
                        >
                          <div className="flex items-center justify-between text-[10px] text-slate-500 dark:text-slate-400">
                            <span className="truncate">{out.label[lang]}</span>
                            <span dir="ltr" className="font-mono text-slate-400 dark:text-slate-500">{out.symbol}</span>
                          </div>
                          <div
                            dir="ltr"
                            className={`mt-1 font-mono font-bold ${projectorMode ? 'text-lg' : 'text-base'} ${
                              hideResults ? 'select-none text-slate-400 blur-[4px] dark:text-slate-600' : accentClasses[out.accent || 'sky']
                            }`}
                          >
                            {hideResults ? '???' : out.value}{' '}
                            <span className="text-xs font-normal text-slate-500 dark:text-slate-400">{out.unit}</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Sliders */}
                    <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm shadow-slate-200/40 dark:border-slate-800/80 dark:bg-[#0d1426] dark:shadow-none">
                      {activeLab.params.map((p) => (
                        <div key={p.key} className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-slate-700 dark:text-slate-300">
                              {p.label[lang]} <span dir="ltr" className="font-mono text-slate-400 dark:text-slate-500">({p.symbol})</span>
                            </span>
                            <span
                              dir={p.type === 'select' ? undefined : 'ltr'}
                              className="font-mono font-semibold text-sky-700 dark:text-sky-300"
                            >
                              {p.type === 'select'
                                ? p.options?.find((o) => o.value === safeParams[p.key])?.label[lang]
                                : `${safeParams[p.key]} ${p.unit}`}
                            </span>
                          </div>
                          {p.type === 'select' && p.options ? (
                            <div className="flex flex-wrap gap-1">
                              {p.options.map((opt) => (
                                <button
                                  key={opt.value}
                                  onClick={() => setParams((prev) => ({ ...prev, [p.key]: opt.value }))}
                                  className={`flex-1 rounded-md px-2 py-1 text-[11px] font-medium transition ${
                                    safeParams[p.key] === opt.value
                                      ? 'bg-sky-100 text-sky-800 ring-1 ring-sky-400/60 dark:bg-sky-500/25 dark:text-sky-200 dark:ring-sky-500/50'
                                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200/80 hover:text-slate-900 dark:bg-slate-800/70 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200'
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
                              value={safeParams[p.key]}
                              onChange={(e) =>
                                setParams((prev) => ({ ...prev, [p.key]: parseFloat(e.target.value) }))
                              }
                            />
                          )}
                        </div>
                      ))}
                    </div>

                    {/* Compact Presets */}
                    <div className="flex flex-wrap gap-1.5">
                      {activeLab.scenarios.map((sc) => (
                        <button
                          key={sc.id}
                          onClick={() => {
                            setParams({ ...sc.params });
                            setResetSignal((n) => n + 1);
                          }}
                          className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-700 shadow-sm shadow-slate-200/40 transition hover:border-sky-400 hover:bg-sky-50 hover:text-sky-700 dark:border-slate-700/80 dark:bg-[#0d1426] dark:text-slate-300 dark:shadow-none dark:hover:border-sky-500/50 dark:hover:bg-[#0d1426] dark:hover:text-sky-300"
                        >
                          {sc.label[lang]}
                        </button>
                      ))}
                    </div>

                    {/* Live Graph */}
                    {computed.graph && !hideResults && (
                      <div className="light-adaptive-panel rounded-xl">
                        <Suspense fallback={null}>
                          <ChartPanel graph={computed.graph} lang={lang} />
                        </Suspense>
                      </div>
                    )}
                  </>
                )}

                {inspectorTab === 'course' && (
                  <div className="space-y-3 text-xs">
                    <div className="space-y-2 rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm shadow-slate-200/40 dark:border-slate-800 dark:bg-[#0d1426] dark:shadow-none">
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                        {isAr ? 'ملخص الدرس الرسمي' : 'Synthèse officielle'}
                      </div>
                      <p className="leading-relaxed text-slate-700 dark:text-slate-200">
                        <Suspense fallback={pedagogy.courseSheet.summary[lang]}>
                          <MathText text={pedagogy.courseSheet.summary[lang]} />
                        </Suspense>
                      </p>
                    </div>

                    <div className="space-y-1.5 rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm shadow-slate-200/40 dark:border-slate-800 dark:bg-[#0d1426] dark:shadow-none">
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-sky-700 dark:text-sky-400">
                        {isAr ? 'القوانين الأساسية (SI)' : 'Relations clés (SI)'}
                      </div>
                      <div dir="ltr" className="space-y-1.5 text-xs text-emerald-700 dark:text-emerald-300">
                        <Suspense fallback={<div className="font-mono text-[11px] text-slate-400">...</div>}>
                          {activeLab.equations.map((eq) => (
                            <div key={eq} className="flex items-baseline gap-1.5">
                              <span className="text-emerald-500">•</span>
                              <MathFormula expression={eq} />
                            </div>
                          ))}
                        </Suspense>
                      </div>
                    </div>

                    <div className="space-y-1.5 rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm shadow-slate-200/40 dark:border-slate-800 dark:bg-[#0d1426] dark:shadow-none">
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                        {isAr ? 'الملاحظات والتفسيرات' : 'Constats & Interprétations'}
                      </div>
                      <ul className="space-y-1.5 text-slate-700 dark:text-slate-300">
                        <Suspense fallback={null}>
                          {pedagogy.courseSheet.observations.map((o, i) => (
                            <li key={i}>• <MathText text={o[lang]} /></li>
                          ))}
                        </Suspense>
                      </ul>
                    </div>

                    <button
                      onClick={() => setShowCourseModal(true)}
                      className="btn-shimmer flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 py-2.5 text-xs font-bold text-white shadow-md shadow-emerald-600/20 transition hover:bg-emerald-500 dark:bg-emerald-500 dark:text-slate-950 dark:shadow-emerald-500/20 dark:hover:bg-emerald-400"
                    >
                      <BookOpen className="h-4 w-4" />
                      {isAr ? 'فتح الدرس الكامل والاختبار التقييمي (Quiz)' : 'Ouvrir la Fiche complète & Quiz Examen'}
                    </button>
                  </div>
                )}

                {inspectorTab === 'notebook' && (
                  <div className="space-y-3">
                    <Suspense fallback={<PageLoader lang={lang} />}>
                      {role === 'teacher' && (
                        <div className="light-adaptive-panel rounded-xl">
                          <TeacherPanel
                            lab={activeLab}
                            sheet={pedagogy.courseSheet}
                            lang={lang}
                            hideResults={hideResults}
                            onToggleHideResults={() => setHideResults((h) => !h)}
                            projectorMode={projectorMode}
                            onToggleProjectorMode={() => setProjectorMode((p) => !p)}
                            params={safeParams}
                            labMode={labMode}
                          />
                        </div>
                      )}
                      <div className="light-adaptive-panel rounded-xl">
                        <LabNotebook
                          lab={activeLab}
                          params={safeParams}
                          outputs={computed.outputs}
                          lang={lang}
                          studentName={profile?.name}
                        />
                      </div>
                    </Suspense>
                  </div>
                )}
              </div>
            </aside>
          </div>
        )}
      </main>

      {showCourseModal && (
        <div className="light-adaptive-panel contents">
          <Suspense fallback={null}>
            <CourseModal
              lab={activeLab}
              sheet={pedagogy.courseSheet}
              lang={lang}
              onClose={() => setShowCourseModal(false)}
            />
          </Suspense>
        </div>
      )}

      {showCalc && (
        <div className="light-adaptive-panel contents">
          <Suspense fallback={null}>
            <SciCalculator lang={lang} onClose={() => setShowCalc(false)} />
          </Suspense>
        </div>
      )}

      {showExamModal && (
        <Suspense fallback={null}>
          <ExamModeModal
            lang={lang}
            level={currentLevel}
            stream={currentStream}
            studentName={profile?.name}
            onClose={() => setShowExamModal(false)}
          />
        </Suspense>
      )}

      {showSearchModal && (
        <Suspense fallback={null}>
          <GlobalSearchModal
            lang={lang}
            onClose={() => setShowSearchModal(false)}
            onSelectLab={(lab) => {
              setShowSearchModal(false);
              launchLab(lab, 'lab');
            }}
            onSelectLevel={(lvl) => {
              setShowSearchModal(false);
              handleChangeLevel(lvl, defaultStreamForLevel(lvl));
              setScreen('courses');
              pushBrowserUrl(`/cours/${lvl.toLowerCase()}`);
            }}
          />
        </Suspense>
      )}

      {showProgressModal && (
        <Suspense fallback={null}>
          <ProgressModal
            lang={lang}
            studentName={profile?.name}
            level={currentLevel}
            completedIds={completedIds}
            onClose={() => setShowProgressModal(false)}
            onSelectLab={(lab) => {
              setShowProgressModal(false);
              launchLab(lab, 'lab');
            }}
          />
        </Suspense>
      )}
    </div>
  );
}
