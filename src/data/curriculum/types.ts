export type NotebookId = 'urbansound8k' | 'income_prediction' | 'shared' | 'general';

export type DifficultyLevel = 'basic' | 'intermediate' | 'advanced';

export type TopicCategory =
  | 'python_core'
  | 'python_intermediate'
  | 'numpy_math'
  | 'matplotlib_viz'
  | 'pandas_dm'
  | 'seaborn_viz'
  | 'sklearn_ml'
  | 'librosa_audio'
  | 'urbansound_reading'
  | 'pytorch_cnn'
  | 'python_bridge';

export type QuestionType = 'concept' | 'trace' | 'spot_bug' | 'confusable';

export type CardTier = 'core' | 'later';

export interface RealWorldRef {
  nbId: 'income_prediction' | 'urbansound8k_cnn';
  cells: number[];
}

export interface DomainGlossaryItem {
  term: string;
  plainMeaning: string;
}

export interface WalkthroughLine {
  lineNumber: number;
  code: string;
  meaning: string;
  why?: string;
  syntaxBreakdown: string;
  dataShapeOrType?: string;
  domainTerms?: DomainGlossaryItem[];
  stateBefore?: string;
  stateAfter?: string;
}

export interface CellWalkthrough {
  id: string;
  notebookId: 'urbansound8k' | 'income_prediction' | 'general';
  cellIndex: number;
  title: string;
  difficulty: DifficultyLevel;
  topic: TopicCategory;
  prerequisites?: string[];
  /** Optional direct card IDs assessed by this walkthrough (distinct from prerequisites). */
  assesses?: string[];
  summary: string;
  lines: WalkthroughLine[];
}

export interface McqQuestion {
  id: string;
  notebookId: NotebookId;
  cellIndex?: number;
  segmentLabel?: string; // e.g. "Đoạn 1/3 (Dòng 1–12)"
  difficulty: DifficultyLevel;
  topic: TopicCategory;
  questionType?: QuestionType;
  prerequisites?: string[];
  /** Optional direct card IDs assessed by this question (distinct from prerequisites). */
  assesses?: string[];
  prompt: string;
  codeSnippet?: string;
  options: string[];
  correctIndex: number;
  correctIndices?: number[]; // Present when multiple options must be selected
  explanation: string;
}

export interface ReorderQuestion {
  id: string;
  notebookId: NotebookId;
  cellIndex?: number;
  difficulty: DifficultyLevel;
  topic: TopicCategory;
  questionType?: QuestionType;
  prerequisites?: string[];
  /** Optional direct card IDs assessed by this reorder task (distinct from prerequisites). */
  assesses?: string[];
  prompt: string;
  /** Correct top-to-bottom order of code lines */
  correctLines: string[];
  /** Optional additional valid orders when independent lines can be swapped */
  acceptedLineOrders?: string[][];
  hint: string;
  explanation: string;
}

export interface FillBlankSlot {
  id: string;
  answer: string;
  acceptedAnswers?: string[];
  hint?: string;
}

export interface FillBlankQuestion {
  id: string;
  notebookId: NotebookId;
  cellIndex?: number;
  difficulty: DifficultyLevel;
  topic: TopicCategory;
  questionType?: QuestionType;
  prerequisites?: string[];
  /** Optional direct card IDs assessed by this fill-blank task (distinct from prerequisites). */
  assesses?: string[];
  prompt: string;
  codeTemplate: string; // Use ___BLANK___ for blank placeholder (1 or more)
  answer: string;
  acceptedAnswers?: string[];
  blanks?: FillBlankSlot[]; // Optional multi-blank specification
  inputMode?: 'token-bank' | 'free-typing';
  choices: string[]; // Clickable token chips (including distractor tokens)
  hint: string;
  explanation: string;
}

export interface CodePracticeTestCase {
  label: string;
  setupCode?: string;
  callCode: string;
  expected: unknown;
  expectedError?: string;
}

export interface CodePracticeQuestion {
  id: string;
  notebookId: NotebookId;
  difficulty: DifficultyLevel;
  topic: TopicCategory;
  prerequisites?: string[];
  /** Direct card IDs assessed by this independent code-writing task. */
  assesses?: string[];
  prompt: string;
  starterCode: string;
  solutionCode: string;
  testCases: CodePracticeTestCase[];
  hint: string;
  explanation: string;
}

export interface ExpectedExampleError {
  type: string;
  message: string;
}

export interface FlashcardItem {
  id: string;
  unitCode?: string;
  stageOrder?: number;
  lessonGroup?: string;
  notebookId: NotebookId;
  difficulty: DifficultyLevel;
  topic: TopicCategory;
  term: string;
  signature: string;
  exampleFromNotebook: string;
  exampleOutput?: string;
  exampleExpectedError?: ExpectedExampleError;
  exampleImage?: string;
  meaning: string;
  why?: string;
  dataMechanism?: string;
  beginnerGotcha: string;
  advancedNote?: string;
  realWorldLink?: string;
  tier?: CardTier;
  realWorldRefs?: RealWorldRef[];
  /** Ghi chú cho người dựng hình/âm thanh; không hiển thị cho người học. */
  illustrationNote?: string;
}
