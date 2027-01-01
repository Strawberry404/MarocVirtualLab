import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Box,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Filter,
  Layers,
  Lightbulb,
  RotateCcw,
  Shuffle,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import {
  FLASHCARD_DOMAINS,
  FLASHCARD_DOMAIN_LABELS,
  FLASHCARD_LEVELS,
  FlashcardDomain,
  FlashcardLevel,
  STUDY_FLASHCARDS,
  StudyFlashcard,
} from '../data/flashcardsData';
import { Lang } from '../types/lab';
import { MathFormula, MathText } from './MathFormula';

export interface FlashcardsModalProps {
  lang: Lang;
  initialLevel?: string;
  onClose: () => void;
  onOpenLab: (labId: string) => void;
}

type CardRating = 'mastered' | 'review';
type MasteryMap = Record<string, CardRating>;
type LevelFilter = 'ALL' | FlashcardLevel;
type DomainFilter = 'ALL' | FlashcardDomain;

const STORAGE_KEY = 'maroc-virtuallab-flashcards-v1';

const DOMAIN_BADGE_STYLES: Record<FlashcardDomain, string> = {
  Mécanique:
    'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-500/40 dark:bg-emerald-500/15 dark:text-emerald-200',
  Électricité:
    'border-indigo-200 bg-indigo-50 text-indigo-800 dark:border-indigo-500/40 dark:bg-indigo-500/15 dark:text-indigo-200',
  Optique:
    'border-violet-200 bg-violet-50 text-violet-800 dark:border-violet-500/40 dark:bg-violet-500/15 dark:text-violet-200',
  Ondes:
    'border-cyan-200 bg-cyan-50 text-cyan-800 dark:border-cyan-500/40 dark:bg-cyan-500/15 dark:text-cyan-200',
  Nucléaire:
    'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-500/40 dark:bg-amber-500/15 dark:text-amber-200',
  Chimie:
    'border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-500/40 dark:bg-rose-500/15 dark:text-rose-200',
};

function isFlashcardLevel(value: string | undefined): value is FlashcardLevel {
  return !!value && (FLASHCARD_LEVELS as readonly string[]).includes(value);
}

function loadMastery(): MasteryMap {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') {
      const cleaned: MasteryMap = {};
      for (const [k, v] of Object.entries(parsed)) {
        if (v === 'mastered' || v === 'review') cleaned[k] = v;
      }
      return cleaned;
    }
  } catch {
    // Ignore storage read errors
  }
  return {};
}

function saveMastery(map: MasteryMap): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignore quota/privacy errors
  }
}

function shuffleWithSeed<T>(items: T[], seed: number): T[] {
  const arr = [...items];
  let s = seed || 1;
  for (let i = arr.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) >>> 0;
    const j = s % (i + 1);
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

export function FlashcardsModal({
  lang,
  initialLevel,
  onClose,
  onOpenLab,
}: FlashcardsModalProps) {
  const isAr = lang === 'ar';

  const [levelFilter, setLevelFilter] = useState<LevelFilter>(() =>
    isFlashcardLevel(initialLevel) ? initialLevel : 'ALL'
  );
  const [domainFilter, setDomainFilter] = useState<DomainFilter>('ALL');
  const [reviewOnly, setReviewOnly] = useState(false);
  const [isShuffled, setIsShuffled] = useState(false);
  const [shuffleSeed, setShuffleSeed] = useState(42);
  const [mastery, setMastery] = useState<MasteryMap>(() => loadMastery());
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // Filtered deck before reviewOnly (used for mastery progress bar denominator)
  const scopeCards = useMemo<StudyFlashcard[]>(() => {
    return STUDY_FLASHCARDS.filter((card) => {
      if (levelFilter !== 'ALL' && card.level !== levelFilter) return false;
      if (domainFilter !== 'ALL' && card.domain !== domainFilter) return false;
      return true;
    });
  }, [levelFilter, domainFilter]);

  const deck = useMemo<StudyFlashcard[]>(() => {
    const filtered = reviewOnly
      ? scopeCards.filter((card) => mastery[card.id] !== 'mastered')
      : scopeCards;
    return isShuffled ? shuffleWithSeed(filtered, shuffleSeed) : filtered;
  }, [scopeCards, reviewOnly, mastery, isShuffled, shuffleSeed]);

  const masteredInScope = useMemo(
    () => scopeCards.filter((c) => mastery[c.id] === 'mastered').length,
    [scopeCards, mastery]
  );

  const progressPct =
    scopeCards.length > 0 ? Math.round((masteredInScope / scopeCards.length) * 100) : 0;

  const safeIndex = deck.length > 0 ? Math.min(currentIndex, deck.length - 1) : 0;
  const currentCard: StudyFlashcard | undefined = deck[safeIndex];

  const goPrev = useCallback(() => {
    if (deck.length === 0) return;
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + deck.length) % deck.length);
  }, [deck.length]);

  const goNext = useCallback(() => {
    if (deck.length === 0) return;
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % deck.length);
  }, [deck.length]);

  const handleToggleFlip = useCallback(() => {
    if (!currentCard) return;
    setIsFlipped((prev) => !prev);
  }, [currentCard]);

  const handleRate = useCallback(
    (rating: CardRating) => {
      if (!currentCard) return;
      const nextMap: MasteryMap = { ...mastery, [currentCard.id]: rating };
      setMastery(nextMap);
      saveMastery(nextMap);
      setIsFlipped(false);

      // If rating 'mastered' while reviewOnly is active, the card drops from the deck
      if (reviewOnly && rating === 'mastered') {
        setCurrentIndex((prev) => (deck.length <= 1 ? 0 : Math.min(prev, deck.length - 2)));
      } else if (deck.length > 1) {
        setCurrentIndex((prev) => (prev + 1) % deck.length);
      }
    },
    [currentCard, mastery, reviewOnly, deck.length]
  );

  const handleToggleShuffle = () => {
    setIsFlipped(false);
    setCurrentIndex(0);
    if (!isShuffled) {
      setShuffleSeed((s) => s + 137);
      setIsShuffled(true);
    } else {
      setIsShuffled(false);
    }
  };

  const handleResetProgress = () => {
    setMastery({});
    saveMastery({});
    setIsFlipped(false);
    setCurrentIndex(0);
  };

  const handleSelectLevel = (lvl: LevelFilter) => {
    setLevelFilter(lvl);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const handleSelectDomain = (dom: DomainFilter) => {
    setDomainFilter(dom);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  // Keyboard shortcuts: Escape to close, Space to flip, ArrowLeft / ArrowRight to navigate
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.code === 'Space' || e.key === ' ') {
        e.preventDefault();
        handleToggleFlip();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        if (isAr) goPrev();
        else goNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (isAr) goNext();
        else goPrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose, handleToggleFlip, goNext, goPrev, isAr]);

  const currentStatus = currentCard ? mastery[currentCard.id] : undefined;

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      role="dialog"
      aria-modal="true"
      aria-label={isAr ? 'بطاقات المراجعة النشطة' : 'Flashcards de révision active'}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-2 backdrop-blur-sm sm:p-4"
      onClick={onClose}
    >
      <div
        className="flex max-h-[94vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-2xl dark:border-slate-700/80 dark:bg-slate-900 dark:text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-slate-200 bg-gradient-to-r from-indigo-50 via-white to-sky-50 px-4 py-3.5 dark:border-slate-800 dark:from-indigo-950/50 dark:via-slate-900 dark:to-sky-950/40 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-md shadow-indigo-500/25">
              <Layers className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold tracking-tight text-slate-900 dark:text-white sm:text-lg">
                {isAr
                  ? 'بطاقات المراجعة النشطة — التكرار المتباعد'
                  : 'Flashcards de Révision Active — Répétition Espacée'}
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                {isAr
                  ? '60 بطاقة مركزة للبرنامج المغربي (1AC إلى 2BAC) • اضغط مسافة للقلب'
                  : '60 cartes essentielles du programme marocain (1AC → 2BAC) • Espace pour retourner'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={isAr ? 'إغلاق' : 'Fermer'}
            className="rounded-xl border border-slate-200 bg-white p-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Filters & Mastery Progress */}
        <div className="space-y-3 border-b border-slate-200 bg-slate-50/80 px-4 py-3 dark:border-slate-800 dark:bg-slate-900/70 sm:px-6">
          {/* Level pills + controls */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => handleSelectLevel('ALL')}
                className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                  levelFilter === 'ALL'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                {isAr ? 'الكل' : 'Tous'}
              </button>
              {FLASHCARD_LEVELS.map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => handleSelectLevel(lvl)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                    levelFilter === lvl
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleToggleShuffle}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                  isShuffled
                    ? 'border-indigo-500 bg-indigo-50 text-indigo-700 dark:border-indigo-400 dark:bg-indigo-500/20 dark:text-indigo-200'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                <Shuffle className="h-3.5 w-3.5" />
                {isAr ? 'خلط' : 'Mélanger'}
              </button>

              <button
                type="button"
                onClick={() => {
                  setReviewOnly((v) => !v);
                  setCurrentIndex(0);
                  setIsFlipped(false);
                }}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                  reviewOnly
                    ? 'border-amber-500 bg-amber-50 text-amber-800 dark:border-amber-400 dark:bg-amber-500/20 dark:text-amber-200'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                <Filter className="h-3.5 w-3.5" />
                {isAr ? 'للمراجعة فقط' : 'À revoir uniquement'}
              </button>

              {Object.keys(mastery).length > 0 && (
                <button
                  type="button"
                  onClick={handleResetProgress}
                  title={isAr ? 'إعادة تعيين التقدم' : 'Réinitialiser la progression'}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs font-medium text-slate-500 transition hover:border-rose-300 hover:text-rose-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400 dark:hover:border-rose-500/50 dark:hover:text-rose-300"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{isAr ? 'إعادة ضبط' : 'Réinitialiser'}</span>
                </button>
              )}
            </div>
          </div>

          {/* Domain pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => handleSelectDomain('ALL')}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                domainFilter === 'ALL'
                  ? 'bg-slate-800 text-white dark:bg-slate-200 dark:text-slate-900'
                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300 dark:hover:bg-slate-700'
              }`}
            >
              {isAr ? 'جميع المجالات' : 'Tous les domaines'}
            </button>
            {FLASHCARD_DOMAINS.map((dom) => (
              <button
                key={dom}
                type="button"
                onClick={() => handleSelectDomain(dom)}
                className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                  domainFilter === dom
                    ? 'bg-slate-800 text-white dark:bg-slate-200 dark:text-slate-900'
                    : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                {FLASHCARD_DOMAIN_LABELS[dom][lang]}
              </button>
            ))}
          </div>

          {/* Mastery progress bar */}
          <div className="flex items-center gap-3">
            <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <span className="shrink-0 text-xs font-bold text-slate-700 dark:text-slate-200">
              {isAr
                ? `${masteredInScope} / ${scopeCards.length} متقنة (${progressPct}%)`
                : `${masteredInScope} / ${scopeCards.length} maîtrisées (${progressPct}%)`}
            </span>
          </div>
        </div>

        {/* Main Card Area */}
        <div className="flex-1 overflow-y-auto px-4 py-5 sm:px-6">
          {!currentCard ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-emerald-300 bg-emerald-50/60 px-6 py-12 text-center dark:border-emerald-500/40 dark:bg-emerald-950/20">
              <CheckCircle2 className="mb-3 h-12 w-12 text-emerald-500" />
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                {reviewOnly
                  ? isAr
                    ? 'أحسنت! جميع البطاقات في هذا القسم متقنة.'
                    : 'Bravo ! Toutes les cartes de cette sélection sont maîtrisées.'
                  : isAr
                    ? 'لا توجد بطاقات مطابقة لهذا الفلتر.'
                    : 'Aucune carte ne correspond à ce filtre.'}
              </h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                {reviewOnly
                  ? isAr
                    ? 'يمكنك إلغاء فلتر "للمراجعة فقط" لاستعراض جميع البطاقات.'
                    : 'Désactivez « À revoir uniquement » pour parcourir tout le paquet.'
                  : isAr
                    ? 'جرّب اختيار مستوى أو مجال آخر.'
                    : 'Essayez un autre niveau ou domaine.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setReviewOnly(false);
                  setDomainFilter('ALL');
                  setCurrentIndex(0);
                }}
                className="mt-4 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
              >
                {isAr ? 'عرض جميع البطاقات' : 'Afficher toutes les cartes'}
              </button>
            </div>
          ) : (
            <div className="mx-auto max-w-2xl space-y-4">
              {/* Interactive Flip Card */}
              <div
                role="button"
                tabIndex={0}
                onClick={handleToggleFlip}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleToggleFlip();
                  }
                }}
                className={`group relative min-h-[300px] cursor-pointer rounded-2xl border-2 p-5 shadow-lg transition-all duration-300 sm:min-h-[330px] sm:p-7 ${
                  isFlipped
                    ? 'border-indigo-400 bg-gradient-to-br from-indigo-50/90 via-white to-sky-50/80 dark:border-indigo-500/70 dark:from-slate-800/95 dark:via-slate-900 dark:to-indigo-950/50'
                    : 'border-slate-200 bg-white hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-800/80 dark:hover:border-indigo-500/60'
                }`}
              >
                {/* Card top meta bar */}
                <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-slate-900 px-2.5 py-0.5 text-xs font-bold text-white dark:bg-slate-100 dark:text-slate-900">
                      {currentCard.level}
                    </span>
                    <span
                      className={`rounded-md border px-2.5 py-0.5 text-xs font-semibold ${DOMAIN_BADGE_STYLES[currentCard.domain]}`}
                    >
                      {FLASHCARD_DOMAIN_LABELS[currentCard.domain][lang]}
                    </span>
                    {currentStatus === 'mastered' && (
                      <span className="inline-flex items-center gap-1 rounded-md border border-emerald-300 bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 dark:border-emerald-500/40 dark:bg-emerald-500/15 dark:text-emerald-300">
                        <CheckCircle2 className="h-3 w-3" />
                        {isAr ? 'متقنة' : 'Maîtrisée'}
                      </span>
                    )}
                    {currentStatus === 'review' && (
                      <span className="inline-flex items-center gap-1 rounded-md border border-amber-300 bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-800 dark:border-amber-500/40 dark:bg-amber-500/15 dark:text-amber-300">
                        <RotateCcw className="h-3 w-3" />
                        {isAr ? 'للمراجعة' : 'À revoir'}
                      </span>
                    )}
                  </div>

                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                    {safeIndex + 1} / {deck.length}
                  </span>
                </div>

                {!isFlipped ? (
                  /* FRONT: QUESTION */
                  <div className="flex min-h-[210px] flex-col justify-between">
                    <div>
                      <div className="mb-2 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                        <Sparkles className="h-3.5 w-3.5" />
                        {isAr ? 'السؤال' : 'Question'}
                      </div>
                      <p className="text-lg font-bold leading-relaxed text-slate-900 dark:text-white sm:text-xl">
                        <MathText text={currentCard.question[lang]} />
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500 dark:border-slate-700/70 dark:text-slate-400">
                      <span>
                        {isAr
                          ? 'انقر على البطاقة أو اضغط Espace لإظهار الإجابة'
                          : 'Cliquez sur la carte ou appuyez sur Espace pour voir la réponse'}
                      </span>
                      <span className="font-semibold text-indigo-600 group-hover:underline dark:text-indigo-400">
                        {isAr ? 'قلب البطاقة ↻' : 'Retourner ↻'}
                      </span>
                    </div>
                  </div>
                ) : (
                  /* BACK: ANSWER + FORMULA + TIP + 3D LAB CTA */
                  <div className="space-y-4">
                    <div>
                      <div className="mb-1.5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        {isAr ? 'الإجابة النموذجية' : 'Réponse clé'}
                      </div>
                      <p className="text-sm leading-relaxed text-slate-800 dark:text-slate-100 sm:text-base">
                        <MathText text={currentCard.answer[lang]} />
                      </p>
                    </div>

                    {currentCard.formula && (
                      <div
                        dir="ltr"
                        className="overflow-x-auto rounded-xl border border-indigo-200 bg-white/95 px-4 py-3 text-center shadow-inner dark:border-indigo-500/30 dark:bg-slate-950/70"
                      >
                        <MathFormula
                          expression={currentCard.formula}
                          displayMode
                          className="text-base text-indigo-950 dark:text-indigo-100"
                        />
                      </div>
                    )}

                    {currentCard.tip && (
                      <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50/90 px-3.5 py-2.5 text-xs text-amber-950 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200 sm:text-sm">
                        <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                        <div>
                          <span className="font-bold">
                            {isAr ? 'نصيحة الامتحان: ' : 'Astuce examen : '}
                          </span>
                          <MathText text={currentCard.tip[lang]} />
                        </div>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/80 pt-3 dark:border-slate-700/80">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenLab(currentCard.linkedLabId);
                        }}
                        className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-600 to-indigo-600 px-4 py-2 text-xs font-bold text-white shadow-md shadow-indigo-500/20 transition hover:from-sky-500 hover:to-indigo-500 sm:text-sm"
                      >
                        <Box className="h-4 w-4" />
                        {isAr ? 'محاكاة ثلاثية الأبعاد (3D)' : 'Simuler en 3D'}
                      </button>

                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {isAr ? 'انقر للعودة إلى السؤال' : 'Cliquez pour revoir la question'}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Self-rating & Navigation controls */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={goPrev}
                  disabled={deck.length <= 1}
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 sm:text-sm"
                >
                  {isAr ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
                  {isAr ? 'السابقة' : 'Précédente'}
                </button>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleRate('review')}
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-bold transition sm:text-sm ${
                      currentStatus === 'review'
                        ? 'border-amber-500 bg-amber-500 text-white shadow-md shadow-amber-500/25'
                        : 'border-amber-300 bg-amber-50 text-amber-800 hover:bg-amber-100 dark:border-amber-500/50 dark:bg-amber-500/15 dark:text-amber-200 dark:hover:bg-amber-500/25'
                    }`}
                  >
                    <RotateCcw className="h-4 w-4" />
                    {isAr ? 'للمراجعة ↻' : 'À revoir ↻'}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleRate('mastered')}
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-bold transition sm:text-sm ${
                      currentStatus === 'mastered'
                        ? 'border-emerald-600 bg-emerald-600 text-white shadow-md shadow-emerald-500/25'
                        : 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-500/50 dark:bg-emerald-500/15 dark:text-emerald-200 dark:hover:bg-emerald-500/25'
                    }`}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    {isAr ? 'أُتقنها ✓' : 'Je maîtrise ✓'}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={goNext}
                  disabled={deck.length <= 1}
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 sm:text-sm"
                >
                  {isAr ? 'التالية' : 'Suivante'}
                  {isAr ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default FlashcardsModal;
