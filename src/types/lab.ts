export type Lang = 'fr' | 'ar';
export type Cycle = 'Primaire' | 'Collège' | 'Lycée';
export type LabMode = 'lab' | 'real' | 'build';
export type Domain =
  | 'Électricité'
  | 'Optique'
  | 'Mécanique'
  | 'Chimie'
  | 'Ondes'
  | 'Nucléaire'
  | 'Matière';

export interface BilingualText {
  fr: string;
  ar: string;
}

export interface LabParamDef {
  key: string;
  label: BilingualText;
  symbol: string;
  unit: string;
  min: number;
  max: number;
  step: number;
  defaultValue: number;
  type?: 'range' | 'select';
  options?: { value: number; label: BilingualText }[];
}

export interface LabScenario {
  id: string;
  label: BilingualText;
  description: BilingualText;
  params: Record<string, number>;
}

export interface LabOutput {
  label: BilingualText;
  symbol: string;
  value: string;
  unit: string;
  accent?: 'sky' | 'emerald' | 'amber' | 'rose';
}

export interface GraphPoint {
  x: number;
  y: number;
}

export interface GraphSeries {
  label: string;
  color: string;
  data: GraphPoint[];
  dashed?: boolean;
}

export interface GraphMarker {
  x?: number;
  y?: number;
  label: string;
  color: string;
}

export interface GraphData {
  title: BilingualText;
  xLabel: string;
  yLabel: string;
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
  series: GraphSeries[];
  markers?: GraphMarker[];
}

export interface LabQuizQuestion {
  question: BilingualText;
  options: BilingualText[];
  correctIndex: number;
  explanation: BilingualText;
}

export interface CourseSheet {
  officialFile: string;
  stream: string;
  objectives: BilingualText[];
  summary: BilingualText;
  keyPoints: BilingualText[];
  observations: BilingualText[];
  interpretations: BilingualText[];
  toTest: BilingualText[];
  quiz?: LabQuizQuestion[];
}

export interface RealWorldApp {
  title: BilingualText;
  context: BilingualText;
  challenge: BilingualText;
  presetParams: Record<string, number>;
  checkGoal?: (params: Record<string, number>) => {
    passed: boolean;
    message: BilingualText;
  };
}

export interface LabDefinition {
  id: string;
  curriculumId: string;
  batch: 1 | 2 | 3 | 4 | 5;
  cycle: Cycle;
  levels: string[];
  streams?: string[];
  semester: 'S1' | 'S2' | 'S1/S2';
  domain: Domain;
  priority: 'P1' | 'P2' | 'P3';
  mode: '3D' | 'Hybride' | '2D-schematique';
  status: 'verified' | 'to-verify';
  title: BilingualText;
  subtitle: BilingualText;
  hypothesis: BilingualText;
  equations: string[];
  assumptions: BilingualText;
  params: LabParamDef[];
  scenarios: LabScenario[];
  compute: (params: Record<string, number>, simTime: number) => {
    outputs: LabOutput[];
    graph?: GraphData;
    statusNote?: BilingualText;
  };
}

export interface CurriculumLevelSummary {
  code: string;
  cycle: Cycle;
  label: BilingualText;
  file: string;
  lessons: number;
  tps: number;
  p1: number;
  p2: number;
  p3: number;
  verified: number;
  toVerify: number;
}
