import { Domain } from '../types/lab';

/** Topic tags, in the order they are shown everywhere in the app. */
export const ALL_DOMAINS: Domain[] = [
  'Mécanique',
  'Électricité',
  'Optique',
  'Chimie',
  'Ondes',
  'Nucléaire',
  'Matière',
];

export const DOMAIN_META: Record<
  Domain,
  { fr: string; ar: string; badgeClass: string; activeClass: string }
> = {
  Électricité: {
    fr: 'Électricité',
    ar: 'الكهرباء',
    badgeClass:
      'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300',
    activeClass: 'border-amber-700 bg-amber-700 text-white dark:border-amber-400 dark:bg-amber-400 dark:text-slate-950',
  },
  Mécanique: {
    fr: 'Mécanique',
    ar: 'الميكانيك',
    badgeClass:
      'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300',
    activeClass:
      'border-emerald-700 bg-emerald-700 text-white dark:border-emerald-400 dark:bg-emerald-400 dark:text-slate-950',
  },
  Optique: {
    fr: 'Optique',
    ar: 'البصريات',
    badgeClass:
      'border-cyan-300 bg-cyan-50 text-cyan-800 dark:border-cyan-500/30 dark:bg-cyan-500/10 dark:text-cyan-300',
    activeClass: 'border-cyan-700 bg-cyan-700 text-white dark:border-cyan-400 dark:bg-cyan-400 dark:text-slate-950',
  },
  Chimie: {
    fr: 'Chimie',
    ar: 'الكيمياء',
    badgeClass:
      'border-violet-300 bg-violet-50 text-violet-800 dark:border-violet-500/30 dark:bg-violet-500/10 dark:text-violet-300',
    activeClass:
      'border-violet-700 bg-violet-700 text-white dark:border-violet-400 dark:bg-violet-400 dark:text-slate-950',
  },
  Ondes: {
    fr: 'Ondes',
    ar: 'الموجات',
    badgeClass:
      'border-sky-300 bg-sky-50 text-sky-800 dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-sky-300',
    activeClass: 'border-sky-700 bg-sky-700 text-white dark:border-sky-400 dark:bg-sky-400 dark:text-slate-950',
  },
  Nucléaire: {
    fr: 'Nucléaire',
    ar: 'النووي',
    badgeClass:
      'border-rose-300 bg-rose-50 text-rose-800 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300',
    activeClass: 'border-rose-700 bg-rose-700 text-white dark:border-rose-400 dark:bg-rose-400 dark:text-slate-950',
  },
  Matière: {
    fr: 'Matière',
    ar: 'المادة',
    badgeClass:
      'border-teal-300 bg-teal-50 text-teal-800 dark:border-teal-500/30 dark:bg-teal-500/10 dark:text-teal-300',
    activeClass: 'border-teal-700 bg-teal-700 text-white dark:border-teal-400 dark:bg-teal-400 dark:text-slate-950',
  },
};

/** Keeps the items carrying one of the selected tags. No tag selected = everything. */
export function filterByDomains<T extends { domain: Domain }>(items: readonly T[], selected: readonly Domain[]): T[] {
  return selected.length === 0 ? [...items] : items.filter((item) => selected.includes(item.domain));
}

export function countByDomain(items: readonly { domain: Domain }[]): Record<Domain, number> {
  const counts = Object.fromEntries(ALL_DOMAINS.map((d) => [d, 0])) as Record<Domain, number>;
  for (const item of items) counts[item.domain] += 1;
  return counts;
}

export function toggleDomain(selected: readonly Domain[], domain: Domain): Domain[] {
  return selected.includes(domain) ? selected.filter((d) => d !== domain) : [...selected, domain];
}
