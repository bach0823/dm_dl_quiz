import rawData from './annotatedNotebooks.json';

export interface AnnotatedLine {
  n: number;
  code: string;
  exp: string;
  why?: string;
  stateBefore?: string;
  stateAfter?: string;
}

export interface AnnotatedDrill {
  q: string;
  a: string;
}

export interface AnnotatedOutput {
  kind: string;
  text: string;
}

export interface AnnotatedCell {
  step: number;
  cell: number;
  priority: number;
  session: number;
  title: string;
  section: string;
  summary: string;
  concepts: string[];
  drills: AnnotatedDrill[];
  lines: AnnotatedLine[];
  outputs: AnnotatedOutput[];
}

export interface AnnotatedPriorityMeta {
  label: string;
  short: string;
  desc: string;
}

export interface AnnotatedSession {
  id: number;
  title: string;
  cells: number[];
  goal: string;
}

export interface AnnotatedChartCheat {
  task: string;
  syntax: string;
  note: string;
}

export interface AnnotatedNotebookBundle {
  id: 'income_prediction' | 'urbansound8k_cnn';
  shortName: string;
  title: string;
  subtitle: string;
  sessionsIntro: string;
  chartsTitle: string;
  chartsIntro: string;
  data: {
    priorities: Record<string, AnnotatedPriorityMeta>;
    sessions: AnnotatedSession[];
    chartCheatsheet: AnnotatedChartCheat[];
    cells: AnnotatedCell[];
  };
}

export const ANNOTATED_NOTEBOOKS = rawData as unknown as Record<
  'income_prediction' | 'urbansound8k_cnn',
  AnnotatedNotebookBundle
>;

export const ANNOTATED_NOTEBOOK_LIST: AnnotatedNotebookBundle[] = [
  ANNOTATED_NOTEBOOKS.urbansound8k_cnn,
  ANNOTATED_NOTEBOOKS.income_prediction,
];
