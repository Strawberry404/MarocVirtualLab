import { describe, expect, it } from 'vitest';
import { OFFICIAL_COURSES } from '../data/courseCatalog';
import { ALL_DOMAINS, DOMAIN_META, countByDomain, filterByDomains, toggleDomain } from '../data/domains';
import { ALL_LABS } from '../labs';

describe('Topic tags (courses & simulations)', () => {
  it('every course and simulation has a known tag, labelled in FR and AR', () => {
    for (const item of [...OFFICIAL_COURSES, ...ALL_LABS]) {
      expect(ALL_DOMAINS).toContain(item.domain);
    }
    for (const domain of ALL_DOMAINS) {
      expect(DOMAIN_META[domain].fr).toBe(domain);
      expect(DOMAIN_META[domain].ar).toMatch(/[\u0600-\u06FF]/);
    }
  });

  it('no tag selected shows everything', () => {
    expect(filterByDomains(ALL_LABS, [])).toHaveLength(ALL_LABS.length);
  });

  it('each tag returns only its own items, as many as its counter says', () => {
    for (const items of [OFFICIAL_COURSES, ALL_LABS]) {
      const counts = countByDomain(items);
      for (const domain of ALL_DOMAINS) {
        const found = filterByDomains<{ domain: (typeof ALL_DOMAINS)[number] }>(items, [domain]);
        expect(found.length).toBeGreaterThan(0);
        expect(found).toHaveLength(counts[domain]);
        expect(found.every((x) => x.domain === domain)).toBe(true);
      }
      expect(Object.values(counts).reduce((a, b) => a + b, 0)).toBe(items.length);
    }
  });

  it('several tags add up, and toggling twice removes a tag', () => {
    const counts = countByDomain(ALL_LABS);
    const both = toggleDomain(toggleDomain([], 'Mécanique'), 'Chimie');
    expect(filterByDomains(ALL_LABS, both)).toHaveLength(counts['Mécanique'] + counts['Chimie']);
    expect(toggleDomain(both, 'Mécanique')).toEqual(['Chimie']);
  });
});
