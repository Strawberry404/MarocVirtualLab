import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import {
  CurriculumOverview,
  getCurriculumOverviewStats,
} from '../components/CurriculumOverview';
import { ALL_LABS } from '../labs';
import { OFFICIAL_COURSES } from '../data/courseCatalog';

const ROOT_DIR = path.resolve(__dirname, '../..');

describe('CurriculumOverview & Curriculum Index (100% coverage)', () => {
  it('computes exact 100% coverage stats across 165/165 courses, 144 labs (288 experiences), and 12/12 levels', () => {
    const stats = getCurriculumOverviewStats();

    expect(stats.totalCourses).toBe(165);
    expect(stats.coveredCourses).toBe(165);
    expect(stats.totalCourses).toBe(OFFICIAL_COURSES.length);
    expect(stats.totalLabs).toBe(144);
    expect(stats.totalLabs).toBe(ALL_LABS.length);
    expect(stats.totalExperiences).toBe(288);
    expect(stats.totalLevels).toBe(12);
    expect(stats.completedLevels).toBe(12);
    expect(stats.coveragePct).toBe(100);

    for (const level of stats.levels) {
      expect(level.isComplete).toBe(true);
      expect(level.coveragePct).toBe(100);
      expect(level.coveredCourses).toBe(level.courses);
      expect(level.uniqueLabs).toBeGreaterThan(0);
    }
  });

  it('renders clean FR (LTR) markup celebrating 100% coverage with zero stale WIP/to-verify text', () => {
    const html = renderToStaticMarkup(
      React.createElement(CurriculumOverview, {
        lang: 'fr',
        onSelectLab: () => {},
        onSelectLevel: () => {},
      })
    );

    expect(html).toContain('dir="ltr"');
    expect(html).toContain('165 / 165');
    expect(html).toContain('144');
    expect(html).toContain('288');
    expect(html).toContain('12 / 12');
    expect(html).toContain('100 %');

    for (const code of [
      '1AP', '2AP', '3AP', '4AP', '5AP', '6AP',
      '1AC', '2AC', '3AC', 'TC', '1BAC', '2BAC',
    ]) {
      expect(html).toContain(`>${code}<`);
    }

    // No stale WIP / draft / unverified badges or obsolete counts
    expect(html.toLowerCase()).not.toContain('to-verify');
    expect(html.toLowerCase()).not.toContain('to verify');
    expect(html.toLowerCase()).not.toContain('en attente');
    expect(html.toLowerCase()).not.toContain('en cours');
    expect(html).not.toContain('124');
    expect(html).not.toContain('145');
  });

  it('renders clean AR (RTL) markup celebrating 100% coverage with zero stale badges', () => {
    const html = renderToStaticMarkup(
      React.createElement(CurriculumOverview, {
        lang: 'ar',
        onSelectLab: () => {},
        onSelectLevel: () => {},
      })
    );

    expect(html).toContain('dir="rtl"');
    expect(html).toContain('165 / 165');
    expect(html).toContain('144');
    expect(html).toContain('288');
    expect(html).toContain('12 / 12');
    expect(html).toContain('100%');
    expect(html).toContain('مكتمل');

    expect(html.toLowerCase()).not.toContain('to-verify');
    expect(html).not.toContain('قيد التحقق');
    expect(html).not.toContain('قريباً');
  });

  it('docs/curriculum/00-index.md reflects 100% v1.0/v2.0 completion status', () => {
    const indexPath = path.join(ROOT_DIR, 'docs/curriculum/00-index.md');
    const content = fs.readFileSync(indexPath, 'utf8');

    expect(content).toContain('165 / 165');
    expect(content).toContain('144');
    expect(content).toContain('288');
    expect(content).toContain('12 / 12');
    expect(content).toContain('1 030+');
    expect(content).not.toContain('Documentation & spécifications uniquement');
    expect(content).not.toContain('`to-verify` (leçons)');
  });
});
