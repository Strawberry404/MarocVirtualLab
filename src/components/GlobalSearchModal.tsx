import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CornerDownLeft,
  FlaskConical,
  GraduationCap,
  Layers,
  Loader2,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { OFFICIAL_COURSES, OfficialCourseEntry } from '../data/courseCatalog';
import { CURRICULUM_SUMMARY } from '../data/curriculumSummary';
import { DOMAIN_META, countByDomain } from '../data/domains';
import { LAB_METADATA_INDEX, type LabMetadataEntry } from '../data/labMetadataIndex';
import { loadLabDefinitionById } from '../labs/lazyLoaders';
import { Domain, LabDefinition, Lang } from '../types/lab';
import { DomainFilter } from './DomainFilter';

const ALL_LAB_META: LabMetadataEntry[] = Object.values(LAB_METADATA_INDEX);

function inferCycles(levels: string[]): string[] {
  const cycles = new Set<string>();
  for (const lvl of levels) {
    if (lvl.endsWith('AP')) cycles.add('Primaire');
    else if (lvl.endsWith('AC')) cycles.add('Collège');
    else cycles.add('Lycée');
  }
  return Array.from(cycles);
}

export interface GlobalSearchModalProps {
  lang: Lang;
  onClose: () => void;
  onSelectLab: (lab: LabDefinition) => void;
  onSelectLevel: (level: string) => void;
}

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[\u064B-\u065F\u0670]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .trim();
}

type SearchActionItem =
  | {
      kind: 'level';
      id: string;
      levelCode: string;
      labelFr: string;
      labelAr: string;
      cycle: string;
      labCount: number;
    }
  | {
      kind: 'lab';
      id: string;
      lab: LabMetadataEntry;
      matchedCourseTitle?: string;
    }
  | {
      kind: 'course';
      id: string;
      course: OfficialCourseEntry;
      linkedLab?: LabMetadataEntry;
    };

export function GlobalSearchModal({
  lang,
  onClose,
  onSelectLab,
  onSelectLevel,
}: GlobalSearchModalProps) {
  const isAr = lang === 'ar';
  const [query, setQuery] = useState('');
  const [domains, setDomains] = useState<Domain[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [loadingItemId, setLoadingItemId] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const labsCountByLevel = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const lab of ALL_LAB_META) {
      for (const lvl of lab.levels) {
        counts[lvl] = (counts[lvl] ?? 0) + 1;
      }
    }
    return counts;
  }, []);

  // Map each lab to the official courses that reference it so course titles also help match labs
  const coursesByLabId = useMemo(() => {
    const map = new Map<string, OfficialCourseEntry[]>();
    for (const course of OFFICIAL_COURSES) {
      for (const lid of course.labIds) {
        const list = map.get(lid) ?? [];
        list.push(course);
        map.set(lid, list);
      }
    }
    return map;
  }, []);

  const { levelItems, labItems, courseItems, flatItems, domainCounts } = useMemo(() => {
    const q = normalizeText(query);
    const tokens = q ? q.split(/\s+/).filter(Boolean) : [];

    const hasTags = domains.length > 0;
    const inTags = (d: Domain) => !hasTags || domains.includes(d);

    const matchesAllTokens = (haystack: string) =>
      tokens.every((tok) => haystack.includes(tok));

    // 1. Level quick jumps
    const matchedLevels: SearchActionItem[] = CURRICULUM_SUMMARY.filter((lvl) => {
      if (tokens.length === 0) return true;
      const hay = normalizeText(
        `${lvl.code} ${lvl.label.fr} ${lvl.label.ar} ${lvl.cycle}`
      );
      return matchesAllTokens(hay);
    }).map((lvl) => ({
      kind: 'level',
      id: `level-${lvl.code}`,
      levelCode: lvl.code,
      labelFr: lvl.label.fr,
      labelAr: lvl.label.ar,
      cycle: lvl.cycle,
      labCount: labsCountByLevel[lvl.code] ?? 0,
    }));

    // 2. Matching 3D Labs (search across FR/AR titles, curriculumId, levels, domain, streams, linked official courses)
    const scoredLabs: { item: SearchActionItem; score: number }[] = [];
    for (const lab of ALL_LAB_META) {
      const linkedCourses = coursesByLabId.get(lab.id) ?? [];
      if (tokens.length === 0) {
        scoredLabs.push({
          item: { kind: 'lab', id: `lab-${lab.id}`, lab },
          score: 1,
        });
        continue;
      }

      const domainAr = DOMAIN_META[lab.domain].ar;
      const labHay = normalizeText(
        [
          lab.title.fr,
          lab.title.ar,
          lab.curriculumId,
          lab.id,
          lab.domain,
          domainAr,
          ...inferCycles(lab.levels),
          ...lab.levels,
          ...lab.streams,
        ].join(' ')
      );

      let matchedCourse: OfficialCourseEntry | undefined;
      let combinedHay = labHay;
      if (linkedCourses.length > 0) {
        for (const c of linkedCourses) {
          const cHay = normalizeText(
            `${c.title.fr} ${c.title.ar} ${c.curriculumId} ${c.level} ${c.domain}`
          );
          combinedHay += ' ' + cHay;
          if (!matchedCourse && matchesAllTokens(cHay)) {
            matchedCourse = c;
          }
        }
      }

      if (matchesAllTokens(combinedHay)) {
        let score = 10;
        const titleNorm = normalizeText(`${lab.title.fr} ${lab.title.ar}`);
        if (titleNorm.includes(q)) score += 20;
        if (normalizeText(lab.curriculumId).includes(q)) score += 15;
        if (lab.levels.some((l) => normalizeText(l) === q)) score += 12;
        if (normalizeText(`${lab.domain} ${domainAr}`).includes(q)) score += 8;
        scoredLabs.push({
          item: {
            kind: 'lab',
            id: `lab-${lab.id}`,
            lab,
            matchedCourseTitle: matchedCourse?.title[lang],
          },
          score,
        });
      }
    }

    scoredLabs.sort((a, b) => b.score - a.score);
    // A tag lists everything it covers; without one, the list stays short
    const matchedLabs = scoredLabs
      .map((s) => s.item)
      .filter((item) => item.kind === 'lab' && inTags(item.lab.domain))
      .slice(0, hasTags ? undefined : tokens.length === 0 ? 12 : 24);

    // 3. Matching Official Courses (shown when user types a query or picks a tag)
    const matchedCourses: SearchActionItem[] = [];
    const courseHits: OfficialCourseEntry[] = [];
    if (tokens.length > 0 || hasTags) {
      for (const course of OFFICIAL_COURSES) {
        const domainAr = DOMAIN_META[course.domain].ar;
        const hay = normalizeText(
          `${course.title.fr} ${course.title.ar} ${course.curriculumId} ${course.level} ${course.cycle} ${course.domain} ${domainAr} ${course.streams.join(' ')}`
        );
        if (!matchesAllTokens(hay)) continue;
        courseHits.push(course);
        if (!inTags(course.domain) || (!hasTags && matchedCourses.length >= 12)) continue;
        const linkedLab = course.labIds
          .map((id) => LAB_METADATA_INDEX[id])
          .find((l): l is LabMetadataEntry => Boolean(l));
        matchedCourses.push({
          kind: 'course',
          id: `course-${course.curriculumId}-${course.level}-${course.number}`,
          course,
          linkedLab,
        });
      }
    }

    // Results behind each tag for the current text: simulations + courses
    const labHits = scoredLabs.flatMap((s) => (s.item.kind === 'lab' ? [s.item.lab] : []));
    const counts = countByDomain([...labHits, ...(tokens.length > 0 ? courseHits : OFFICIAL_COURSES)]);

    // Levels carry no tag: leave them out while filtering by tag
    const levelsToShow = hasTags ? [] : tokens.length === 0 ? matchedLevels : matchedLevels.slice(0, 6);
    const flat = [...levelsToShow, ...matchedLabs, ...matchedCourses];

    return {
      levelItems: levelsToShow,
      labItems: matchedLabs,
      courseItems: matchedCourses,
      flatItems: flat,
      domainCounts: counts,
    };
  }, [query, domains, coursesByLabId, labsCountByLevel, lang]);

  // Auto-focus search input on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Clamp selected index when results change
  useEffect(() => {
    setSelectedIndex(0);
  }, [query, domains]);

  // Scroll active item into view
  useEffect(() => {
    const el = itemRefs.current[selectedIndex];
    if (el) {
      el.scrollIntoView({ block: 'nearest' });
    }
  }, [selectedIndex]);

  const executeItem = async (item: SearchActionItem) => {
    if (loadingItemId) return;
    if (item.kind === 'level') {
      onSelectLevel(item.levelCode);
      onClose();
    } else if (item.kind === 'lab') {
      setLoadingItemId(item.id);
      try {
        const loaded = await loadLabDefinitionById(item.lab.id);
        if (loaded && mountedRef.current) {
          onSelectLab(loaded);
          onClose();
        }
      } finally {
        if (mountedRef.current) setLoadingItemId(null);
      }
    } else if (item.kind === 'course') {
      if (item.linkedLab) {
        setLoadingItemId(item.id);
        try {
          const loaded = await loadLabDefinitionById(item.linkedLab.id);
          if (loaded && mountedRef.current) {
            onSelectLab(loaded);
            onClose();
          }
        } finally {
          if (mountedRef.current) setLoadingItemId(null);
        }
      } else {
        onSelectLevel(item.course.level);
        onClose();
      }
    }
  };

  // Global keyboard handler (Escape, ArrowUp, ArrowDown, Enter)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      // Enter on a focused tag toggles that tag instead of opening the highlighted result
      if (e.key === 'Enter' && e.target instanceof Element && e.target.closest('[data-domain-filter]')) return;
      if (flatItems.length === 0) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % flatItems.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + flatItems.length) % flatItems.length);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const target = flatItems[selectedIndex];
        if (target) void executeItem(target);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [flatItems, selectedIndex, onClose, loadingItemId]);

  const levelOffset = 0;
  const labOffset = levelItems.length;
  const courseOffset = levelItems.length + labItems.length;

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/65 p-3 pt-12 backdrop-blur-sm sm:pt-20"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={isAr ? 'بحث شامل في المختبرات والدروس' : 'Recherche globale des TP et cours'}
        className="flex max-h-[82vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-2xl dark:border-slate-700/80 dark:bg-[#0d1426] dark:text-slate-100"
      >
        {/* Search Input Header */}
        <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3.5 dark:border-slate-800">
          <Search className="h-5 w-5 shrink-0 text-sky-600 dark:text-sky-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              isAr
                ? 'ابحث عن تجربة 3D، درس رسمي، مستوى (1AP–2BAC)، أو مجال...'
                : 'Rechercher un TP 3D, cours officiel, niveau (1AP–2BAC), domaine ou ID...'
            }
            className="w-full bg-transparent text-sm font-medium text-slate-900 placeholder-slate-400 outline-none dark:text-slate-100 dark:placeholder-slate-500"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                inputRef.current?.focus();
              }}
              className="rounded-lg px-2 py-1 text-xs font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200"
            >
              {isAr ? 'مسح' : 'Effacer'}
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label={isAr ? 'إغلاق' : 'Fermer'}
            className="rounded-lg border border-slate-200 p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <DomainFilter
          lang={lang}
          selected={domains}
          onChange={setDomains}
          counts={domainCounts}
          className="border-b border-slate-200 px-4 py-2.5 dark:border-slate-800"
        />

        {/* Results Body */}
        <div className="flex-1 overflow-y-auto p-3 space-y-4">
          {flatItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-400 dark:bg-slate-800/80 dark:text-slate-500">
                <Search className="h-6 w-6" />
              </div>
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                {isAr ? 'لم يتم العثور على نتائج مطابقة' : 'Aucun résultat trouvé'}
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {isAr
                  ? 'جرّب كلمات مثل: 2BAC، أوم، RC، البصريات، الكيمياء، أو الموجات.'
                  : 'Essayez : 2BAC, Ohm, RC, Optique, Chimie, Projectile, ou 3AC.'}
              </p>
            </div>
          ) : (
            <>
              {/* Quick Level Jumps */}
              {levelItems.length > 0 && (
                <div>
                  <div className="mb-2 flex items-center justify-between px-2">
                    <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      <GraduationCap className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
                      {isAr ? 'الانتقال السريع للمستوى (1AP–2BAC)' : 'Accès rapide par niveau (1AP–2BAC)'}
                    </span>
                    <span className="text-[11px] text-slate-400 dark:text-slate-500">
                      {levelItems.length}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                    {levelItems.map((item, idx) => {
                      if (item.kind !== 'level') return null;
                      const flatIdx = levelOffset + idx;
                      const active = flatIdx === selectedIndex;
                      return (
                        <button
                          key={item.id}
                          ref={(el) => {
                            itemRefs.current[flatIdx] = el;
                          }}
                          type="button"
                          onMouseEnter={() => setSelectedIndex(flatIdx)}
                          onClick={() => executeItem(item)}
                          className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-start transition ${
                            active
                              ? 'border-sky-500 bg-sky-50 text-sky-900 shadow-sm dark:border-sky-400/70 dark:bg-sky-500/15 dark:text-sky-100'
                              : 'border-slate-200 bg-slate-50/70 text-slate-700 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-200'
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span className="rounded-md bg-sky-600/15 px-1.5 py-0.5 font-mono text-[11px] font-bold text-sky-700 dark:bg-sky-400/20 dark:text-sky-300">
                                {item.levelCode}
                              </span>
                              <span className="truncate text-xs font-semibold">
                                {isAr ? item.labelAr : item.labelFr}
                              </span>
                            </div>
                          </div>
                          <span className="shrink-0 text-[10px] font-medium text-slate-500 dark:text-slate-400">
                            {item.labCount} TP
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Matching 3D Labs */}
              {labItems.length > 0 && (
                <div>
                  <div className="mb-2 flex items-center justify-between px-2">
                    <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      <FlaskConical className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                      {query.trim() || domains.length > 0
                        ? isAr
                          ? `المختبرات ثلاثية الأبعاد المطابقة (${labItems.length})`
                          : `TP 3D correspondants (${labItems.length})`
                        : isAr
                          ? `مختبرات ثلاثية الأبعاد مقترحة (${ALL_LAB_META.length} إجمالاً)`
                          : `TP 3D à explorer (${ALL_LAB_META.length} au total)`}
                    </span>
                  </div>
                  <div className="space-y-1">
                    {labItems.map((item, idx) => {
                      if (item.kind !== 'lab') return null;
                      const flatIdx = labOffset + idx;
                      const active = flatIdx === selectedIndex;
                      const { lab } = item;
                      return (
                        <button
                          key={item.id}
                          ref={(el) => {
                            itemRefs.current[flatIdx] = el;
                          }}
                          type="button"
                          onMouseEnter={() => setSelectedIndex(flatIdx)}
                          onClick={() => void executeItem(item)}
                          disabled={loadingItemId !== null}
                          className={`flex w-full items-center justify-between gap-3 rounded-xl border px-3 py-2.5 text-start transition ${
                            active
                              ? 'border-sky-500 bg-sky-50/90 shadow-sm dark:border-sky-400/70 dark:bg-sky-500/15'
                              : 'border-transparent bg-transparent hover:bg-slate-100/80 dark:hover:bg-slate-800/60'
                          }`}
                        >
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                                {lab.title[lang]}
                              </span>
                              <span
                                className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold ${DOMAIN_META[lab.domain].badgeClass}`}
                              >
                                {DOMAIN_META[lab.domain][lang]}
                              </span>
                            </div>
                            <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                              <span className="font-mono text-[10px] text-slate-400 dark:text-slate-500">
                                {lab.curriculumId}
                              </span>
                              <span>•</span>
                              {lab.levels.map((lvl) => (
                                <span
                                  key={lvl}
                                  className="rounded bg-slate-200/80 px-1.5 py-0.5 font-mono text-[10px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                                >
                                  {lvl}
                                </span>
                              ))}
                              {item.matchedCourseTitle && (
                                <span className="truncate text-[10px] text-sky-700 dark:text-sky-300">
                                  • {item.matchedCourseTitle}
                                </span>
                              )}
                            </div>
                          </div>
                          {loadingItemId === item.id ? (
                            <Loader2 className="h-4 w-4 shrink-0 animate-spin text-sky-600 dark:text-sky-400" />
                          ) : (
                            <ArrowRight
                              className={`h-4 w-4 shrink-0 transition ${
                                isAr ? 'rotate-180' : ''
                              } ${
                                active
                                  ? 'text-sky-600 dark:text-sky-400'
                                  : 'text-slate-400 dark:text-slate-600'
                              }`}
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Matching Official Courses */}
              {courseItems.length > 0 && (
                <div>
                  <div className="mb-2 flex items-center justify-between px-2">
                    <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      <BookOpen className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
                      {isAr
                        ? `الدروس الرسمية المطابقة (${courseItems.length})`
                        : `Cours officiels correspondants (${courseItems.length})`}
                    </span>
                  </div>
                  <div className="space-y-1">
                    {courseItems.map((item, idx) => {
                      if (item.kind !== 'course') return null;
                      const flatIdx = courseOffset + idx;
                      const active = flatIdx === selectedIndex;
                      const { course, linkedLab } = item;
                      return (
                        <button
                          key={item.id}
                          ref={(el) => {
                            itemRefs.current[flatIdx] = el;
                          }}
                          type="button"
                          onMouseEnter={() => setSelectedIndex(flatIdx)}
                          onClick={() => void executeItem(item)}
                          disabled={loadingItemId !== null}
                          className={`flex w-full items-center justify-between gap-3 rounded-xl border px-3 py-2 text-start transition ${
                            active
                              ? 'border-indigo-500 bg-indigo-50/90 shadow-sm dark:border-indigo-400/70 dark:bg-indigo-500/15'
                              : 'border-transparent bg-transparent hover:bg-slate-100/80 dark:hover:bg-slate-800/60'
                          }`}
                        >
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="rounded bg-indigo-600/15 px-1.5 py-0.5 font-mono text-[10px] font-bold text-indigo-700 dark:bg-indigo-400/20 dark:text-indigo-300">
                                {course.level}
                              </span>
                              <span className="truncate text-xs font-semibold text-slate-800 dark:text-slate-100">
                                {course.title[lang]}
                              </span>
                            </div>
                            <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[10px] text-slate-500 dark:text-slate-400">
                              <span
                                className={`inline-flex items-center rounded-full border px-1.5 py-0.5 font-semibold ${DOMAIN_META[course.domain].badgeClass}`}
                              >
                                {DOMAIN_META[course.domain][lang]}
                              </span>
                              <span className="font-mono">{course.curriculumId}</span>
                              {linkedLab ? (
                                <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-300">
                                  <Sparkles className="h-3 w-3" />
                                  {isAr ? 'مرتبط بتجربة 3D' : 'TP 3D disponible'}
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 text-slate-400">
                                  <Layers className="h-3 w-3" />
                                  {isAr ? 'فتح المستوى' : 'Ouvrir le niveau'}
                                </span>
                              )}
                            </div>
                          </div>
                          {loadingItemId === item.id ? (
                            <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin text-indigo-600 dark:text-indigo-400" />
                          ) : (
                            <CornerDownLeft
                              className={`h-3.5 w-3.5 shrink-0 ${
                                active
                                  ? 'text-indigo-600 dark:text-indigo-400'
                                  : 'text-slate-400 dark:text-slate-600'
                              }`}
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Keyboard Hints Footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-slate-50 px-4 py-2 text-[11px] text-slate-500 dark:border-slate-800 dark:bg-[#090e1c] dark:text-slate-400">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <kbd className="rounded border border-slate-300 bg-white px-1.5 py-0.5 font-mono text-[10px] font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                ↑
              </kbd>
              <kbd className="rounded border border-slate-300 bg-white px-1.5 py-0.5 font-mono text-[10px] font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                ↓
              </kbd>
              {isAr ? 'تنقل' : 'Naviguer'}
            </span>
            <span className="flex items-center gap-1">
              <kbd className="rounded border border-slate-300 bg-white px-1.5 py-0.5 font-mono text-[10px] font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                Enter
              </kbd>
              {isAr ? 'فتح' : 'Ouvrir'}
            </span>
            <span className="flex items-center gap-1">
              <kbd className="rounded border border-slate-300 bg-white px-1.5 py-0.5 font-mono text-[10px] font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                Esc
              </kbd>
              {isAr ? 'إغلاق' : 'Fermer'}
            </span>
          </div>
          <span className="font-medium text-slate-500 dark:text-slate-400">
            {ALL_LAB_META.length} {isAr ? 'مختبر 3D' : 'TP 3D'} • {OFFICIAL_COURSES.length}{' '}
            {isAr ? 'درس رسمي' : 'cours officiels'}
          </span>
        </div>
      </div>
    </div>
  );
}
