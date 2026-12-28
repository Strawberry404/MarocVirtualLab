import { useState } from 'react';
import { ArrowRight, Atom, BookOpenCheck, GraduationCap, Languages, User } from 'lucide-react';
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

const LEVELS_BY_CYCLE: Record<Cycle, string[]> = {
  Primaire: ['1AP', '2AP', '3AP', '4AP', '5AP', '6AP'],
  Collège: ['1AC', '2AC', '3AC'],
  Lycée: ['TC', '1BAC', '2BAC'],
};

const STREAMS_BY_LEVEL: Record<string, { value: string; fr: string; ar: string }[]> = {
  TC: [
    { value: 'TCS', fr: 'Tronc Commun Scientifique (TCS)', ar: 'الجذع المشترك العلمي' },
    { value: 'TCT', fr: 'Tronc Commun Technologique (TCT)', ar: 'الجذع المشترك التكنولوجي' },
  ],
  '1BAC': [
    { value: 'Sc. Ex', fr: 'Sciences Expérimentales', ar: 'العلوم التجريبية' },
    { value: 'SM', fr: 'Sciences Mathématiques', ar: 'العلوم الرياضية' },
  ],
  '2BAC': [
    { value: 'PC', fr: 'Sciences Physiques (PC)', ar: 'العلوم الفيزيائية (PC)' },
    { value: 'SVT', fr: 'Sciences de la Vie et de la Terre (SVT)', ar: 'علوم الحياة والأرض (SVT)' },
    { value: 'SM', fr: 'Sciences Mathématiques (SM A & B)', ar: 'العلوم الرياضية (SM)' },
  ],
};

export function WelcomeScreen({ lang, onToggleLang, initialProfile, onStart }: WelcomeScreenProps) {
  const isAr = lang === 'ar';
  const [name, setName] = useState(initialProfile?.name ?? '');
  const [role, setRole] = useState<UserRole>(initialProfile?.role ?? 'student');
  const [cycle, setCycle] = useState<Cycle>(initialProfile?.cycle ?? 'Lycée');
  const [level, setLevel] = useState<string>(initialProfile?.level ?? '2BAC');
  const [stream, setStream] = useState<string>(initialProfile?.stream ?? 'PC');

  const handleCycleChange = (nextCycle: Cycle) => {
    setCycle(nextCycle);
    const defaultLv = LEVELS_BY_CYCLE[nextCycle][LEVELS_BY_CYCLE[nextCycle].length - 1];
    setLevel(defaultLv);
    const streams = STREAMS_BY_LEVEL[defaultLv];
    setStream(streams ? streams[0].value : 'Commun');
  };

  const handleLevelChange = (nextLevel: string) => {
    setLevel(nextLevel);
    const streams = STREAMS_BY_LEVEL[nextLevel];
    setStream(streams ? streams[0].value : 'Commun');
  };

  const availableStreams = STREAMS_BY_LEVEL[level] ?? null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onStart({
      name: name.trim() || (role === 'teacher' ? (isAr ? 'أستاذ' : 'Professeur') : isAr ? 'تلميذ' : 'Élève'),
      role,
      cycle,
      level,
      stream: availableStreams ? stream : 'Commun',
    });
  };

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="flex min-h-screen w-screen flex-col items-center justify-center bg-[#0b1020] p-4 text-slate-100"
    >
      <div className="fixed end-4 top-4">
        <button
          onClick={onToggleLang}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-[#11182c] px-3 py-1.5 text-xs font-semibold text-slate-100 transition hover:border-sky-500/60"
        >
          <Languages className="h-3.5 w-3.5 text-sky-400" />
          {isAr ? 'Français' : 'العربية'}
        </button>
      </div>

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md space-y-4 rounded-2xl border border-slate-800 bg-[#11182c] p-6 shadow-2xl"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-500/20 text-sky-400">
            <Atom className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white">
              {isAr ? 'المختبر الافتراضي 3D — المغرب' : 'Maroc VirtualLab 3D'}
            </h1>
            <p className="text-xs text-slate-400">
              {isAr ? '34 تجربة 3D • البرنامج الرسمي (1AP – 2BAC)' : '34 TP 3D • Programme officiel (1AP – 2BAC)'}
            </p>
          </div>
        </div>

        {/* Role Selector: Élève vs Professeur */}
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-slate-300">
            {isAr ? 'اختر الفضاء المناسب' : 'Choisissez votre espace'}
          </label>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setRole('student')}
              className={`flex items-center justify-center gap-2 rounded-xl border py-2.5 text-xs font-bold transition ${
                role === 'student'
                  ? 'border-emerald-500 bg-emerald-500/20 text-emerald-200'
                  : 'border-slate-800 bg-[#0b1020] text-slate-400 hover:border-slate-700 hover:text-slate-200'
              }`}
            >
              <BookOpenCheck className="h-4 w-4" />
              {isAr ? 'فضاء التلميذ' : 'Espace Élève'}
            </button>
            <button
              type="button"
              onClick={() => setRole('teacher')}
              className={`flex items-center justify-center gap-2 rounded-xl border py-2.5 text-xs font-bold transition ${
                role === 'teacher'
                  ? 'border-indigo-500 bg-indigo-500/20 text-indigo-200'
                  : 'border-slate-800 bg-[#0b1020] text-slate-400 hover:border-slate-700 hover:text-slate-200'
              }`}
            >
              <GraduationCap className="h-4 w-4" />
              {isAr ? 'فضاء الأستاذ' : 'Espace Professeur'}
            </button>
          </div>
        </div>

        {/* Name */}
        <div className="space-y-1.5">
          <label className="flex items-center gap-1.5 text-xs font-medium text-slate-300">
            <User className="h-3.5 w-3.5 text-sky-400" />
            {role === 'teacher'
              ? isAr ? 'اسم الأستاذ(ة)' : 'Nom de l’enseignant(e)'
              : isAr ? 'اسم التلميذ(ة)' : 'Nom de l’élève'}
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={
              role === 'teacher'
                ? isAr ? 'مثال : ذ. كريم بنعلي' : 'Ex. : Pr. Karim Benali'
                : isAr ? 'مثال : ياسين العلمي' : 'Ex. : Yassine El Alami'
            }
            className="w-full rounded-xl border border-slate-700/80 bg-[#0b1020] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-sky-500"
          />
        </div>

        {/* Cycle */}
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-slate-300">
            {isAr ? 'السلك التعليمي' : 'Cycle scolaire'}
          </label>
          <div className="grid grid-cols-3 gap-2">
            {(['Primaire', 'Collège', 'Lycée'] as Cycle[]).map((c) => (
              <button
                type="button"
                key={c}
                onClick={() => handleCycleChange(c)}
                className={`rounded-xl border py-2 text-xs font-semibold transition ${
                  cycle === c
                    ? 'border-sky-500 bg-sky-500/20 text-sky-200'
                    : 'border-slate-800 bg-[#0b1020] text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                {c === 'Primaire'
                  ? isAr ? 'الابتدائي' : 'Primaire'
                  : c === 'Collège'
                    ? isAr ? 'الإعدادي' : 'Collège'
                    : isAr ? 'الثانوي' : 'Lycée'}
              </button>
            ))}
          </div>
        </div>

        {/* Level */}
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-slate-300">
            {isAr ? 'المستوى الدراسي' : 'Niveau'}
          </label>
          <div className="flex flex-wrap gap-1.5">
            {LEVELS_BY_CYCLE[cycle].map((lv) => (
              <button
                type="button"
                key={lv}
                onClick={() => handleLevelChange(lv)}
                className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold transition ${
                  level === lv
                    ? 'border-emerald-500 bg-emerald-500/20 text-emerald-200'
                    : 'border-slate-800 bg-[#0b1020] text-slate-400 hover:text-slate-200'
                }`}
              >
                {lv}
              </button>
            ))}
          </div>
        </div>

        {/* Filière */}
        {availableStreams && (
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-slate-300">
              {isAr ? 'الشعبة / المسلك' : 'Filière'}
            </label>
            <div className="space-y-1.5">
              {availableStreams.map((st) => (
                <button
                  type="button"
                  key={st.value}
                  onClick={() => setStream(st.value)}
                  className={`w-full rounded-xl border px-3 py-2 text-start text-xs font-medium transition ${
                    stream === st.value
                      ? 'border-amber-500/80 bg-amber-500/15 text-amber-200'
                      : 'border-slate-800 bg-[#0b1020] text-slate-400 hover:border-slate-700 hover:text-slate-200'
                  }`}
                >
                  {isAr ? st.ar : st.fr}
                </button>
              ))}
            </div>
          </div>
        )}

        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-sky-500 py-3 text-sm font-bold text-slate-950 transition hover:bg-sky-400"
        >
          <span>{isAr ? 'لنبدأ التجارب' : 'On commence'}</span>
          <ArrowRight className={`h-4 w-4 ${isAr ? 'rotate-180' : ''}`} />
        </button>
      </form>
    </div>
  );
}
