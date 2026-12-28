import { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Atom,
  BookOpen,
  BookOpenCheck,
  Calculator,
  Camera,
  CheckCircle2,
  ClipboardList,
  FlaskConical,
  Globe2,
  GraduationCap,
  Languages,
  Pause,
  Play,
  RotateCcw,
  Sliders,
} from 'lucide-react';
import { ALL_LABS, createSceneForLab, getOfficialFileFallback } from './labs';
import { getLabPedagogy } from './labs/pedagogyData';
import { LabDefinition, LabMode, Lang } from './types/lab';
import { LabViewport } from './components/LabViewport';
import { ChartPanel } from './components/ChartPanel';
import { CurriculumOverview } from './components/CurriculumOverview';
import { CourseModal } from './components/CourseModal';
import { StudentProfile, UserRole, WelcomeScreen } from './components/WelcomeScreen';
import { ClassCoursesView } from './components/ClassCoursesView';
import { LabNotebook } from './components/LabNotebook';
import { TeacherPanel } from './components/TeacherPanel';

// Chargée à la première ouverture (éditeur mathématique MathLive)
const SciCalculator = lazy(() => import('./components/SciCalculator').then((m) => ({ default: m.SciCalculator })));

const PROFILE_KEY = 'maroc-virtuallab-profile';
const PROGRESS_KEY = 'maroc-virtuallab-completed';

type AppScreen = 'welcome' | 'courses' | 'lab' | 'overview';
type InspectorTab = 'manipulate' | 'course' | 'notebook';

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
  const [lang, setLang] = useState<Lang>('fr');
  const [profile, setProfile] = useState<StudentProfile | null>(() => loadProfile());
  const [role, setRole] = useState<UserRole>(() => loadProfile()?.role ?? 'student');
  const [completedIds, setCompletedIds] = useState<string[]>(() => loadCompleted());

  // Always start on the clean educational landing page when no profile is saved,
  // or directly on the student's class course list when returning!
  const [screen, setScreen] = useState<AppScreen>(() => (loadProfile() ? 'courses' : 'welcome'));
  const [inspectorTab, setInspectorTab] = useState<InspectorTab>('manipulate');

  const [labMode, setLabMode] = useState<LabMode>('lab');
  const [showCourseModal, setShowCourseModal] = useState(false);
  const [showCalc, setShowCalc] = useState(false);
  const [hideResults, setHideResults] = useState(false);
  const [projectorMode, setProjectorMode] = useState(false);

  const initialLab = ALL_LABS.find((l) => l.id === 'dipole-rc') || ALL_LABS[0];
  const [activeLab, setActiveLab] = useState<LabDefinition>(initialLab);
  const [params, setParams] = useState<Record<string, number>>(() => getDefaultParams(initialLab));
  const [playing, setPlaying] = useState(true);
  const [resetSignal, setResetSignal] = useState(0);
  const [cameraResetSignal, setCameraResetSignal] = useState(0);
  const [simTime, setSimTime] = useState(0);

  const isAr = lang === 'ar';
  const currentLevel = profile?.level ?? '2BAC';
  const currentStream = profile?.stream ?? 'PC';

  const saveProfile = (next: StudentProfile) => {
    setProfile(next);
    setRole(next.role);
    try {
      localStorage.setItem(PROFILE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  const handleStartFromWelcome = (nextProfile: StudentProfile) => {
    saveProfile(nextProfile);
    setHideResults(false);
    setProjectorMode(false);
    setScreen('courses');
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
    setParams(mode === 'real' ? { ...ped.realWorld.presetParams } : getDefaultParams(lab));
    setInspectorTab('manipulate');
    setPlaying(true);
    setSimTime(0);
    setResetSignal((n) => n + 1);
    setScreen('lab');
  };

  const switchLabMode = (mode: LabMode) => {
    setLabMode(mode);
    setResetSignal((n) => n + 1);
    setSimTime(0);
    setParams(mode === 'real' ? { ...pedagogy.realWorld.presetParams } : getDefaultParams(activeLab));
  };

  const safeParams = useMemo(
    () => ({ ...getDefaultParams(activeLab), ...params }),
    [activeLab, params]
  );

  const computed = useMemo(() => activeLab.compute(safeParams, simTime), [activeLab, safeParams, simTime]);
  const goalCheck = labMode === 'real' && pedagogy.realWorld.checkGoal ? pedagogy.realWorld.checkGoal(safeParams) : null;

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

  if (screen === 'welcome') {
    return (
      <WelcomeScreen
        lang={lang}
        onToggleLang={() => setLang((l) => (l === 'fr' ? 'ar' : 'fr'))}
        initialProfile={profile}
        onStart={handleStartFromWelcome}
      />
    );
  }

  const accentClasses: Record<string, string> = {
    sky: 'text-sky-400',
    emerald: 'text-emerald-400',
    amber: 'text-amber-400',
    rose: 'text-rose-400',
  };

  return (
    <div dir={isAr ? 'rtl' : 'ltr'} className="flex h-screen w-screen flex-col overflow-hidden bg-[#0b1020] text-slate-100">
      {/* Clean, Minimal Top Header */}
      <header className="flex h-14 shrink-0 items-center justify-between gap-2 border-b border-slate-800/80 bg-[#0d1426] px-4">
        <div className="flex items-center gap-3">
          {screen === 'lab' || screen === 'overview' ? (
            <button
              onClick={() => {
                setProjectorMode(false);
                setScreen('courses');
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-800/60 px-3 py-1.5 text-xs font-semibold text-slate-100 transition hover:border-sky-500/60 hover:text-sky-300"
            >
              <ArrowLeft className={`h-3.5 w-3.5 ${isAr ? 'rotate-180' : ''}`} />
              <span>{isAr ? `دروس ${currentLevel}` : `Mes cours (${currentLevel})`}</span>
            </button>
          ) : null}

          <button
            onClick={() => setScreen('welcome')}
            className="flex items-center gap-2 text-start transition hover:opacity-90"
            title={isAr ? 'العودة إلى الصفحة الرئيسية' : 'Retour à l’accueil'}
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-500/20 text-sky-400">
              <Atom className="h-5 w-5" />
            </div>
            <div className="hidden sm:block">
              <div className="text-sm font-bold leading-tight text-white">
                {isAr ? 'المختبر الافتراضي 3D' : 'Maroc VirtualLab 3D'}
              </div>
              <div className="text-[10px] text-slate-400">
                {isAr ? 'البرنامج الرسمي المغربي' : 'Programme Officiel Marocain'}
              </div>
            </div>
          </button>
        </div>

        <div className="flex items-center gap-2">
          {/* Clean Role Switch */}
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

          {screen === 'lab' && (
            <button
              onClick={() => setShowCalc((v) => !v)}
              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition ${
                showCalc
                  ? 'border-amber-500/60 bg-amber-500/20 text-amber-200'
                  : 'border-slate-700/80 bg-slate-800/40 text-slate-200 hover:bg-slate-800'
              }`}
              title={isAr ? 'آلة حاسبة علمية SI' : 'Calculatrice SI'}
            >
              <Calculator className="h-3.5 w-3.5 text-amber-400" />
              <span className="hidden lg:inline">{isAr ? 'حاسبة' : 'Calc SI'}</span>
            </button>
          )}

          <button
            onClick={() => setLang((l) => (l === 'fr' ? 'ar' : 'fr'))}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-800/40 px-3 py-1.5 text-xs font-semibold text-slate-100 transition hover:border-sky-500/50 hover:bg-slate-800"
          >
            <Languages className="h-3.5 w-3.5 text-sky-400" />
            {isAr ? 'FR' : 'العربية'}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="min-h-0 flex-1 overflow-hidden">
        {screen === 'courses' && (
          <ClassCoursesView
            lang={lang}
            level={currentLevel}
            stream={currentStream}
            role={role}
            studentName={profile?.name}
            completedIds={completedIds}
            onChangeLevel={handleChangeLevel}
            onLaunchLab={(lab, mode) => launchLab(lab, mode ?? 'lab')}
            onOpenFullIndex={() => setScreen('overview')}
          />
        )}

        {screen === 'overview' && (
          <CurriculumOverview lang={lang} onSelectLab={(lab) => launchLab(lab, 'lab')} />
        )}

        {screen === 'lab' && (
          <div className="flex h-full flex-col md:flex-row">
            {/* Spacious 3D Viewport (~65–72% width even on scaled laptops!) */}
            <div className="relative flex min-h-[300px] min-w-0 flex-1 flex-col overflow-hidden">
              {/* Clean Lab Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 bg-[#0f172a]/90 px-4 py-2">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-[10px]">
                    <span className="rounded bg-sky-500/15 px-1.5 py-0.5 font-mono font-semibold text-sky-300">
                      {activeLab.levels.join(' / ')} • {activeLab.semester}
                    </span>
                    <span className="truncate font-mono text-slate-500">{activeLab.curriculumId}</span>
                  </div>
                  <h1 className={`mt-0.5 truncate font-bold text-white ${projectorMode ? 'text-lg' : 'text-sm'}`}>
                    {activeLab.title[lang]}
                  </h1>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {/* Dual Mode Switcher */}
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

                  {/* Playback Controls */}
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => setPlaying((p) => !p)}
                      className="rounded-lg border border-slate-700 bg-slate-800/80 p-1.5 text-slate-100 hover:bg-slate-700"
                      title={playing ? (isAr ? 'إيقاف' : 'Pause') : isAr ? 'تشغيل' : 'Play'}
                    >
                      {playing ? <Pause className="h-3.5 w-3.5 text-amber-400" /> : <Play className="h-3.5 w-3.5 text-emerald-400" />}
                    </button>
                    <button
                      onClick={() => {
                        setResetSignal((n) => n + 1);
                        setSimTime(0);
                      }}
                      className="rounded-lg border border-slate-700 bg-slate-800/80 p-1.5 text-slate-200 hover:bg-slate-700"
                      title={isAr ? 'إعادة التجربة' : 'Réinitialiser'}
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={() => setCameraResetSignal((n) => n + 1)}
                      className="rounded-lg border border-slate-700 bg-slate-800/80 p-1.5 text-slate-200 hover:bg-slate-700"
                      title={isAr ? 'توسيط الكاميرا' : 'Recentrer la caméra'}
                    >
                      <Camera className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* 3D Canvas */}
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
                  <div className="pointer-events-none absolute start-3 top-3 max-w-[75%] rounded-lg border border-sky-500/30 bg-[#0b1020]/85 px-3 py-1.5 text-xs font-semibold text-sky-300 shadow-lg backdrop-blur">
                    {computed.statusNote[lang].replace(/\u20D7/g, '')}
                  </div>
                )}

                <div className="pointer-events-none absolute bottom-2.5 end-3 rounded-lg bg-[#0b1020]/75 px-2.5 py-1 text-[10px] text-slate-400 backdrop-blur">
                  {isAr ? 'اسحب للدوران • عجلة الفأرة للتكبير' : 'Glisser : orbite • Molette : zoom'}
                </div>
              </div>
            </div>

            {/* Clean, Decluttered 3-Tab Right Inspector Panel */}
            <aside
              className={`flex w-full min-w-0 shrink-0 flex-col border-s border-slate-800/80 bg-[#11182c] ${
                projectorMode ? 'md:w-[360px] lg:w-[400px]' : 'md:w-[335px] lg:w-[375px] xl:w-[400px]'
              }`}
            >
              {/* 3 Clean Tabs */}
              <div className="grid shrink-0 grid-cols-3 border-b border-slate-800/80 bg-[#0d1426] p-1.5 text-xs font-semibold">
                <button
                  onClick={() => setInspectorTab('manipulate')}
                  className={`flex items-center justify-center gap-1.5 rounded-lg py-2 transition ${
                    inspectorTab === 'manipulate'
                      ? 'bg-sky-500/20 text-sky-300'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Sliders className="h-3.5 w-3.5" />
                  {isAr ? 'المناولة' : 'Manipuler'}
                </button>
                <button
                  onClick={() => setInspectorTab('course')}
                  className={`flex items-center justify-center gap-1.5 rounded-lg py-2 transition ${
                    inspectorTab === 'course'
                      ? 'bg-emerald-500/20 text-emerald-300'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  {isAr ? 'الدرس' : 'Cours'}
                </button>
                <button
                  onClick={() => setInspectorTab('notebook')}
                  className={`flex items-center justify-center gap-1.5 rounded-lg py-2 transition ${
                    inspectorTab === 'notebook'
                      ? 'bg-indigo-500/20 text-indigo-300'
                      : 'text-slate-400 hover:text-slate-200'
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
                      <div className="space-y-2 rounded-xl border border-amber-500/40 bg-amber-500/10 p-3 text-xs">
                        <div className="font-semibold text-amber-300">{pedagogy.realWorld.title[lang]}</div>
                        <p className="text-slate-200">{pedagogy.realWorld.challenge[lang]}</p>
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

                    {/* Live Measurements */}
                    <div className="grid grid-cols-2 gap-2">
                      {computed.outputs.map((out) => (
                        <div key={out.symbol} className="rounded-xl border border-slate-800/80 bg-[#0d1426] p-2.5">
                          <div className="flex items-center justify-between text-[10px] text-slate-400">
                            <span className="truncate">{out.label[lang]}</span>
                            <span className="font-mono text-slate-500">{out.symbol}</span>
                          </div>
                          <div
                            className={`mt-1 font-mono font-bold ${projectorMode ? 'text-lg' : 'text-base'} ${
                              hideResults ? 'select-none text-slate-600 blur-[4px]' : accentClasses[out.accent || 'sky']
                            }`}
                          >
                            {hideResults ? '???' : out.value}{' '}
                            <span className="text-xs font-normal text-slate-400">{out.unit}</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Sliders */}
                    <div className="space-y-3 rounded-xl border border-slate-800/80 bg-[#0d1426] p-3.5">
                      {activeLab.params.map((p) => (
                        <div key={p.key} className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-slate-300">
                              {p.label[lang]} <span className="font-mono text-slate-500">({p.symbol})</span>
                            </span>
                            <span className="font-mono font-semibold text-sky-300">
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
                          className="rounded-lg border border-slate-700/80 bg-[#0d1426] px-2.5 py-1 text-[11px] font-medium text-slate-300 transition hover:border-sky-500/50 hover:text-sky-300"
                        >
                          {sc.label[lang]}
                        </button>
                      ))}
                    </div>

                    {/* Live Graph */}
                    {computed.graph && !hideResults && <ChartPanel graph={computed.graph} lang={lang} />}
                  </>
                )}

                {inspectorTab === 'course' && (
                  <div className="space-y-3 text-xs">
                    <div className="rounded-xl border border-slate-800 bg-[#0d1426] p-3.5 space-y-2">
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-emerald-400">
                        {isAr ? 'ملخص الدرس الرسمي' : 'Synthèse officielle'}
                      </div>
                      <p className="leading-relaxed text-slate-200">{pedagogy.courseSheet.summary[lang]}</p>
                    </div>

                    <div className="rounded-xl border border-slate-800 bg-[#0d1426] p-3.5 space-y-1.5">
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-sky-400">
                        {isAr ? 'القوانين الأساسية (SI)' : 'Relations clés (SI)'}
                      </div>
                      <div dir="ltr" className="space-y-1 font-mono text-[11px] text-emerald-300">
                        {activeLab.equations.map((eq) => (
                          <div key={eq}>• {eq}</div>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-xl border border-slate-800 bg-[#0d1426] p-3.5 space-y-1.5">
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-amber-400">
                        {isAr ? 'الملاحظات والتفسيرات' : 'Constats & Interprétations'}
                      </div>
                      <ul className="space-y-1.5 text-slate-300">
                        {pedagogy.courseSheet.observations.map((o, i) => (
                          <li key={i}>• {o[lang]}</li>
                        ))}
                      </ul>
                    </div>

                    <button
                      onClick={() => setShowCourseModal(true)}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 py-2.5 text-xs font-bold text-slate-950 transition hover:bg-emerald-400"
                    >
                      <BookOpen className="h-4 w-4" />
                      {isAr ? 'فتح الدرس الكامل والاختبار التقييمي (Quiz)' : 'Ouvrir la Fiche complète & Quiz Examen'}
                    </button>
                  </div>
                )}

                {inspectorTab === 'notebook' && (
                  <div className="space-y-3">
                    {role === 'teacher' && (
                      <TeacherPanel
                        lab={activeLab}
                        sheet={pedagogy.courseSheet}
                        lang={lang}
                        hideResults={hideResults}
                        onToggleHideResults={() => setHideResults((h) => !h)}
                        projectorMode={projectorMode}
                        onToggleProjectorMode={() => setProjectorMode((p) => !p)}
                      />
                    )}
                    <LabNotebook
                      lab={activeLab}
                      params={safeParams}
                      outputs={computed.outputs}
                      lang={lang}
                      studentName={profile?.name}
                    />
                  </div>
                )}
              </div>
            </aside>
          </div>
        )}
      </main>

      {showCourseModal && (
        <CourseModal
          lab={activeLab}
          sheet={pedagogy.courseSheet}
          lang={lang}
          onClose={() => setShowCourseModal(false)}
        />
      )}

      {showCalc && (
        <Suspense fallback={null}>
          <SciCalculator lang={lang} onClose={() => setShowCalc(false)} />
        </Suspense>
      )}
    </div>
  );
}
