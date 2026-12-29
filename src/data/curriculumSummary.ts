import { CurriculumLevelSummary } from '../types/lab';

export const CURRICULUM_SUMMARY: CurriculumLevelSummary[] = [
  { code: '1AP', cycle: 'Primaire', label: { fr: '1ère Année Primaire', ar: 'السنة الأولى ابتدائي' }, file: 'docs/curriculum/primaire/1ap.md', lessons: 4, tps: 4, p1: 3, p2: 1, p3: 0, verified: 4, toVerify: 0 },
  { code: '2AP', cycle: 'Primaire', label: { fr: '2ème Année Primaire', ar: 'السنة الثانية ابتدائي' }, file: 'docs/curriculum/primaire/2ap.md', lessons: 6, tps: 6, p1: 5, p2: 1, p3: 0, verified: 6, toVerify: 0 },
  { code: '3AP', cycle: 'Primaire', label: { fr: '3ème Année Primaire', ar: 'السنة الثالثة ابتدائي' }, file: 'docs/curriculum/primaire/3ap.md', lessons: 6, tps: 7, p1: 6, p2: 1, p3: 0, verified: 6, toVerify: 0 },
  { code: '4AP', cycle: 'Primaire', label: { fr: '4ème Année Primaire', ar: 'السنة الرابعة ابتدائي' }, file: 'docs/curriculum/primaire/4ap.md', lessons: 6, tps: 6, p1: 6, p2: 0, p3: 0, verified: 6, toVerify: 0 },
  { code: '5AP', cycle: 'Primaire', label: { fr: '5ème Année Primaire', ar: 'السنة الخامسة ابتدائي' }, file: 'docs/curriculum/primaire/5ap.md', lessons: 6, tps: 6, p1: 6, p2: 0, p3: 0, verified: 6, toVerify: 0 },
  { code: '6AP', cycle: 'Primaire', label: { fr: '6ème Année Primaire', ar: 'السنة السادسة ابتدائي' }, file: 'docs/curriculum/primaire/6ap.md', lessons: 6, tps: 6, p1: 6, p2: 0, p3: 0, verified: 6, toVerify: 0 },
  { code: '1AC', cycle: 'Collège', label: { fr: '1ère Année Collège', ar: 'الأولى إعدادي' }, file: 'docs/curriculum/college/1ac.md', lessons: 21, tps: 26, p1: 22, p2: 4, p3: 0, verified: 21, toVerify: 0 },
  { code: '2AC', cycle: 'Collège', label: { fr: '2ème Année Collège', ar: 'الثانية إعدادي' }, file: 'docs/curriculum/college/2ac.md', lessons: 16, tps: 19, p1: 14, p2: 4, p3: 1, verified: 16, toVerify: 0 },
  { code: '3AC', cycle: 'Collège', label: { fr: '3ème Année Collège', ar: 'الثالثة إعدادي' }, file: 'docs/curriculum/college/3ac.md', lessons: 15, tps: 18, p1: 16, p2: 1, p3: 1, verified: 15, toVerify: 0 },
  { code: 'TC', cycle: 'Lycée', label: { fr: 'Tronc Commun (TCS/TCT)', ar: 'الجذع المشترك العلمي' }, file: 'docs/curriculum/lycee/tc.md', lessons: 23, tps: 28, p1: 20, p2: 7, p3: 1, verified: 23, toVerify: 0 },
  { code: '1BAC', cycle: 'Lycée', label: { fr: '1ère Bac (Sc. Ex / SM)', ar: 'الأولى باكالوريا' }, file: 'docs/curriculum/lycee/1bac.md', lessons: 27, tps: 31, p1: 22, p2: 7, p3: 2, verified: 27, toVerify: 0 },
  { code: '2BAC', cycle: 'Lycée', label: { fr: '2ème Bac (PC / SVT / SM)', ar: 'الثانية باكالوريا' }, file: 'docs/curriculum/lycee/2bac.md', lessons: 29, tps: 36, p1: 23, p2: 12, p3: 1, verified: 29, toVerify: 0 },
];

export const CURRICULUM_TOTALS = CURRICULUM_SUMMARY.reduce(
  (acc, item) => ({
    lessons: acc.lessons + item.lessons,
    tps: acc.tps + item.tps,
    p1: acc.p1 + item.p1,
    p2: acc.p2 + item.p2,
    p3: acc.p3 + item.p3,
    verified: acc.verified + item.verified,
    toVerify: acc.toVerify + item.toVerify,
  }),
  { lessons: 0, tps: 0, p1: 0, p2: 0, p3: 0, verified: 0, toVerify: 0 }
);
