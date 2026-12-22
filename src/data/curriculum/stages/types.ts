import type {
  CodePracticeQuestion,
  DifficultyLevel,
  FillBlankQuestion,
  FlashcardItem,
  McqQuestion,
  ReorderQuestion,
  TopicCategory,
} from '../types';

export interface StageLessonDef {
  groupCode: string;
  title: string;
  subtitle: string;
  difficulty: DifficultyLevel;
}

export interface StageDataBundle {
  stageOrder: number;
  id: string;
  topic: TopicCategory;
  title: string;
  description: string;
  outcome: string;
  lessons: StageLessonDef[];
  cards: FlashcardItem[];
  mcqs: McqQuestion[];
  fillBlanks: FillBlankQuestion[];
  reorders: ReorderQuestion[];
  codePractices?: CodePracticeQuestion[];
}
