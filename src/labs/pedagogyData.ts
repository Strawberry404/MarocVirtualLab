import { CourseSheet, RealWorldApp } from '../types/lab';
import { COURSE_SHEETS_DATA } from './courseSheetsData';
import { REAL_WORLD_DATA } from './realWorldData';
import { EXTENDED_COURSE_SHEETS, EXTENDED_REAL_WORLD } from './extendedPedagogy';
import { WAVE2_COURSE_SHEETS, WAVE2_REAL_WORLD } from './wave2Pedagogy';
import { COMPLETE_A_COURSE_SHEETS, COMPLETE_A_REAL_WORLD } from './completeAPedagogy';
import { COMPLETE_B_COURSE_SHEETS, COMPLETE_B_REAL_WORLD } from './completeBPedagogy';
import { COMPLETE_C_COURSE_SHEETS, COMPLETE_C_REAL_WORLD } from './completeCPedagogy';
import { COMPLETE_D_COURSE_SHEETS, COMPLETE_D_REAL_WORLD } from './completeDPedagogy';
import { WAVE3_PRIMAIRE_COURSE_SHEETS, WAVE3_PRIMAIRE_REAL_WORLD } from './wave3PrimairePedagogy';
import { WAVE3_LYCEE_COURSE_SHEETS, WAVE3_LYCEE_REAL_WORLD } from './wave3LyceePedagogy';
import { WAVE4_PRIMAIRE_COURSE_SHEETS, WAVE4_PRIMAIRE_REAL_WORLD } from './wave4PrimairePedagogy';
import { WAVE4_COLLEGE_COURSE_SHEETS, WAVE4_COLLEGE_REAL_WORLD } from './wave4CollegePedagogy';
import { WAVE5_LYCEE_A_COURSE_SHEETS, WAVE5_LYCEE_A_REAL_WORLD } from './wave5LyceeAPedagogy';
import { WAVE5_LYCEE_B_COURSE_SHEETS, WAVE5_LYCEE_B_REAL_WORLD } from './wave5LyceeBPedagogy';
import { WAVE6_PRIMAIRE_COURSE_SHEETS, WAVE6_PRIMAIRE_REAL_WORLD } from './wave6PrimairePedagogy';
import { WAVE6_COLLEGE_COURSE_SHEETS, WAVE6_COLLEGE_REAL_WORLD } from './wave6CollegePedagogy';
import { WAVE6_TC_COURSE_SHEETS, WAVE6_TC_REAL_WORLD } from './wave6TCPedagogy';
import { WAVE6_BAC_COURSE_SHEETS, WAVE6_BAC_REAL_WORLD } from './wave6BacPedagogy';
import { WAVE7_A_COURSE_SHEETS, WAVE7_A_REAL_WORLD } from './wave7A_Pedagogy';
import { WAVE7_B_COURSE_SHEETS, WAVE7_B_REAL_WORLD } from './wave7B_Pedagogy';
import { WAVE7_C_COURSE_SHEETS, WAVE7_C_REAL_WORLD } from './wave7C_Pedagogy';
import { WAVE8_A_COURSE_SHEETS, WAVE8_A_REAL_WORLD } from './wave8A_Pedagogy';
import { WAVE8_B_COURSE_SHEETS, WAVE8_B_REAL_WORLD } from './wave8B_Pedagogy';
import { WAVE8_C_COURSE_SHEETS, WAVE8_C_REAL_WORLD } from './wave8C_Pedagogy';
import { WAVE9_A_COURSE_SHEETS, WAVE9_A_REAL_WORLD } from './wave9A_Pedagogy';
import { WAVE9_B_COURSE_SHEETS, WAVE9_B_REAL_WORLD } from './wave9B_Pedagogy';
import { WAVE9_C_COURSE_SHEETS, WAVE9_C_REAL_WORLD } from './wave9C_Pedagogy';
import { WAVE9_D_COURSE_SHEETS, WAVE9_D_REAL_WORLD } from './wave9D_Pedagogy';

export const ALL_COURSE_SHEETS: Record<string, CourseSheet> = {
  ...COURSE_SHEETS_DATA,
  ...EXTENDED_COURSE_SHEETS,
  ...WAVE2_COURSE_SHEETS,
  ...COMPLETE_A_COURSE_SHEETS,
  ...COMPLETE_B_COURSE_SHEETS,
  ...COMPLETE_C_COURSE_SHEETS,
  ...COMPLETE_D_COURSE_SHEETS,
  ...WAVE3_PRIMAIRE_COURSE_SHEETS,
  ...WAVE3_LYCEE_COURSE_SHEETS,
  ...WAVE4_PRIMAIRE_COURSE_SHEETS,
  ...WAVE4_COLLEGE_COURSE_SHEETS,
  ...WAVE5_LYCEE_A_COURSE_SHEETS,
  ...WAVE5_LYCEE_B_COURSE_SHEETS,
  ...WAVE6_PRIMAIRE_COURSE_SHEETS,
  ...WAVE6_COLLEGE_COURSE_SHEETS,
  ...WAVE6_TC_COURSE_SHEETS,
  ...WAVE6_BAC_COURSE_SHEETS,
  ...WAVE7_A_COURSE_SHEETS,
  ...WAVE7_B_COURSE_SHEETS,
  ...WAVE7_C_COURSE_SHEETS,
  ...WAVE8_A_COURSE_SHEETS,
  ...WAVE8_B_COURSE_SHEETS,
  ...WAVE8_C_COURSE_SHEETS,
  ...WAVE9_A_COURSE_SHEETS,
  ...WAVE9_B_COURSE_SHEETS,
  ...WAVE9_C_COURSE_SHEETS,
  ...WAVE9_D_COURSE_SHEETS,
};

export const ALL_REAL_WORLD: Record<string, RealWorldApp> = {
  ...REAL_WORLD_DATA,
  ...EXTENDED_REAL_WORLD,
  ...WAVE2_REAL_WORLD,
  ...COMPLETE_A_REAL_WORLD,
  ...COMPLETE_B_REAL_WORLD,
  ...COMPLETE_C_REAL_WORLD,
  ...COMPLETE_D_REAL_WORLD,
  ...WAVE3_PRIMAIRE_REAL_WORLD,
  ...WAVE3_LYCEE_REAL_WORLD,
  ...WAVE4_PRIMAIRE_REAL_WORLD,
  ...WAVE4_COLLEGE_REAL_WORLD,
  ...WAVE5_LYCEE_A_REAL_WORLD,
  ...WAVE5_LYCEE_B_REAL_WORLD,
  ...WAVE6_PRIMAIRE_REAL_WORLD,
  ...WAVE6_COLLEGE_REAL_WORLD,
  ...WAVE6_TC_REAL_WORLD,
  ...WAVE6_BAC_REAL_WORLD,
  ...WAVE7_A_REAL_WORLD,
  ...WAVE7_B_REAL_WORLD,
  ...WAVE7_C_REAL_WORLD,
  ...WAVE8_A_REAL_WORLD,
  ...WAVE8_B_REAL_WORLD,
  ...WAVE8_C_REAL_WORLD,
  ...WAVE9_A_REAL_WORLD,
  ...WAVE9_B_REAL_WORLD,
  ...WAVE9_C_REAL_WORLD,
  ...WAVE9_D_REAL_WORLD,
};

export interface LabPedagogy {
  courseSheet: CourseSheet;
  realWorld: RealWorldApp;
}

export function getLabPedagogy(
  labId: string,
  curriculumId: string,
  titleFr: string,
  titleAr: string,
  hypothesisFr: string,
  hypothesisAr: string,
  fileFallback: string,
  levels: string[],
  equations: string[],
  defaultParams: Record<string, number>
): LabPedagogy {
  const courseSheet: CourseSheet = ALL_COURSE_SHEETS[labId] ?? {
    officialFile: fileFallback,
    stream: levels.join(' / '),
    objectives: [{ fr: hypothesisFr, ar: hypothesisAr }],
    summary: {
      fr: `Fiche officielle du cours « ${titleFr} » (${curriculumId}). ${hypothesisFr}`,
      ar: `البطاقة الرسمية لدرس « ${titleAr} » (${curriculumId}). ${hypothesisAr}`,
    },
    keyPoints: equations.map((eq) => ({ fr: eq, ar: eq })),
    observations: [
      {
        fr: 'Observer la variation des grandeurs mesurables en modifiant un seul paramètre à la fois.',
        ar: 'ملاحظة تغير المقادير الفيزيائية بتغيير متغير واحد في كل مرة.',
      },
    ],
    interpretations: [{ fr: hypothesisFr, ar: hypothesisAr }],
    toTest: [
      {
        fr: 'Tester les scénarios préconfigurés et vérifier les lois en unités SI.',
        ar: 'اختبار السيناريوهات الجاهزة والتحقق من القوانين بالوحدات العالمية.',
      },
    ],
  };

  const realWorld: RealWorldApp = ALL_REAL_WORLD[labId] ?? {
    title: { fr: `Application réelle : ${titleFr}`, ar: `تطبيق واقعي : ${titleAr}` },
    context: { fr: hypothesisFr, ar: hypothesisAr },
    challenge: {
      fr: 'Ajustez les paramètres pour tester le comportement en conditions réelles.',
      ar: 'اضبط المتغيرات لاختبار السلوك في ظروف واقعية.',
    },
    presetParams: defaultParams,
  };

  return { courseSheet, realWorld };
}
