import { ALL_DOMAINS, DOMAIN_META, toggleDomain } from '../data/domains';
import { Domain, Lang } from '../types/lab';

interface Props {
  lang: Lang;
  selected: Domain[];
  onChange: (next: Domain[]) => void;
  /** Number of results behind each tag. */
  counts: Record<Domain, number>;
  /** Tags to offer (default: all). */
  available?: Domain[];
  className?: string;
}

/** Row of topic tags (Mécanique, Chimie...). Several tags can be combined; "Tous" clears them. */
export function DomainFilter({ lang, selected, onChange, counts, available = ALL_DOMAINS, className = '' }: Props) {
  const isAr = lang === 'ar';
  const base =
    'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500';

  return (
    <div
      role="group"
      aria-label={isAr ? 'التصفية حسب المجال' : 'Filtrer par thème'}
      data-domain-filter
      // Clicking a tag leaves the keyboard focus where it was (search field)
      onMouseDown={(e) => e.preventDefault()}
      className={`flex flex-wrap items-center gap-1.5 ${className}`.trim()}
    >
      <span className="me-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">
        {isAr ? 'المجال :' : 'Thème :'}
      </span>
      <button
        type="button"
        aria-pressed={selected.length === 0}
        onClick={() => onChange([])}
        className={`${base} ${
          selected.length === 0
            ? 'border-sky-600 bg-sky-600 text-white dark:border-sky-500 dark:bg-sky-500 dark:text-slate-950'
            : 'border-slate-200 bg-white text-slate-600 hover:border-slate-400 dark:border-slate-700 dark:bg-[#0b1020]/80 dark:text-slate-300 dark:hover:border-slate-500'
        }`}
      >
        {isAr ? 'الكل' : 'Tous'}
      </button>
      {ALL_DOMAINS.filter((d) => available.includes(d)).map((domain) => {
        const active = selected.includes(domain);
        const meta = DOMAIN_META[domain];
        return (
          <button
            key={domain}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(toggleDomain(selected, domain))}
            className={`${base} ${active ? meta.activeClass : `${meta.badgeClass} hover:brightness-95 dark:hover:brightness-125`} ${
              counts[domain] === 0 && !active ? 'opacity-50' : ''
            }`}
          >
            <span>{meta[lang]}</span>
            <span className="font-mono text-[10px] opacity-80">{counts[domain]}</span>
          </button>
        );
      })}
    </div>
  );
}
