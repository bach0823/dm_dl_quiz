import type {
  CodePracticeQuestion,
  FillBlankQuestion,
  FlashcardItem,
  McqQuestion,
  ReorderQuestion,
} from '../types';
import { STAGE_0_BUNDLE } from './stage0';
import { STAGE_1_BUNDLE } from './stage1';
import { STAGE_2_BUNDLE } from './stage2';
import { STAGE_3_BUNDLE } from './stage3';
import { STAGE_4_BUNDLE } from './stage4';
import { STAGE_5_BUNDLE } from './stage5';
import { STAGE_6_BUNDLE } from './stage6';
import { STAGE_7_BUNDLE } from './stage7';
import { STAGE_8_BUNDLE } from './stage8';
import { STAGE_9_BUNDLE } from './stage9';
import type { StageDataBundle } from './types';

export type { StageDataBundle, StageLessonDef } from './types';
export {
  STAGE_WALKTHROUGHS,
  STAGE_WALKTHROUGHS_WITH_GROUP,
  type StageWalkthroughEntry,
} from './walkthroughMapper';

export const ALL_STAGE_BUNDLES: StageDataBundle[] = [
  STAGE_0_BUNDLE,
  STAGE_1_BUNDLE,
  STAGE_2_BUNDLE,
  STAGE_3_BUNDLE,
  STAGE_4_BUNDLE,
  STAGE_5_BUNDLE,
  STAGE_6_BUNDLE,
  STAGE_7_BUNDLE,
  STAGE_8_BUNDLE,
  STAGE_9_BUNDLE,
];

export const STAGE_FLASHCARDS: FlashcardItem[] = ALL_STAGE_BUNDLES.flatMap(
  (stage) => stage.cards,
);

export const STAGE_MCQS: McqQuestion[] = ALL_STAGE_BUNDLES.flatMap(
  (stage) => stage.mcqs,
);

export const STAGE_FILL_BLANKS: FillBlankQuestion[] = ALL_STAGE_BUNDLES.flatMap(
  (stage) => stage.fillBlanks,
);

export const STAGE_REORDERS: ReorderQuestion[] = ALL_STAGE_BUNDLES.flatMap(
  (stage) => stage.reorders,
);

export const STAGE_CODE_PRACTICES: CodePracticeQuestion[] = ALL_STAGE_BUNDLES.flatMap(
  (stage) => stage.codePractices ?? [],
);
