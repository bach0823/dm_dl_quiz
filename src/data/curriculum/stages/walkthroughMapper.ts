import { ABUNDANT_WALKTHROUGHS } from '../abundantExpansion';
import { BEGINNER_FOUNDATION_WALKTHROUGHS } from '../beginnerFoundations';
import { DEEP_PRACTICE_WALKTHROUGHS } from '../deepPractice';
import { VIZ_WALKTHROUGHS } from '../numpyVizIntermediate';
import type { CellWalkthrough, TopicCategory } from '../types';
import { CELL_WALKTHROUGHS } from '../walkthroughs';

export interface StageWalkthroughEntry {
  walkthrough: CellWalkthrough;
  stageOrder: number;
  lessonGroup: string;
}

interface WalkthroughPlacement {
  stageOrder: number;
  lessonGroup: string;
  topic: TopicCategory;
  prerequisites: string[];
}

const WALKTHROUGH_PLACEMENTS: Record<string, WalkthroughPlacement> = {
  'wt-inc-cell7': {
    stageOrder: 1,
    lessonGroup: '1.1',
    topic: 'python_intermediate',
    prerequisites: ['u-1-1-1', 'u-1-1-1b', 'u-0-4-4b', 'u-0-4-6b', 'u-0-3-4', 'u-0-3-1'],
  },
  'wt-inc-cell4': {
    stageOrder: 4,
    lessonGroup: '4.1',
    topic: 'pandas_dm',
    prerequisites: ['u-1-1-3', 'u-0-1-4', 'u-4-1-2'],
  },
  'wt-inc-cell14': {
    stageOrder: 4,
    lessonGroup: '4.3',
    topic: 'pandas_dm',
    prerequisites: ['u-4-3-1', 'u-4-3-2'],
  },
  'wt-inc-cell17': {
    stageOrder: 4,
    lessonGroup: '4.3',
    topic: 'pandas_dm',
    prerequisites: ['u-4-3-1', 'u-0-3-2', 'u-4-3-2', 'u-0-4-5', 'u-4-1-2'],
  },
  'wt-us-cell6': {
    stageOrder: 5,
    lessonGroup: '5.1',
    topic: 'seaborn_viz',
    prerequisites: ['u-0-3-3', 'u-3-2-2', 'u-3-2-4', 'u-5-1-1'],
  },
  'wt-viz-complete': {
    stageOrder: 5,
    lessonGroup: '5.1',
    topic: 'seaborn_viz',
    prerequisites: ['u-3-2-2', 'u-3-2-4', 'u-5-1-1', 'u-5-1-2'],
  },
  'wt-inc-cell25': {
    stageOrder: 6,
    lessonGroup: '6.1',
    topic: 'sklearn_ml',
    prerequisites: ['u-6-1-3', 'u-4-2-4', 'u-4-3-2'],
  },
  'wt-inc-cell28': {
    stageOrder: 6,
    lessonGroup: '6.4',
    topic: 'sklearn_ml',
    prerequisites: ['u-6-4-1', 'u-6-4-2', 'u-6-2-3'],
  },
  'wt-inc-cell32': {
    stageOrder: 6,
    lessonGroup: '6.4',
    topic: 'sklearn_ml',
    prerequisites: ['u-6-4-2', 'u-6-4-4', 'u-0-4-6c'],
  },
  'wt-inc-cell35-38': {
    stageOrder: 6,
    lessonGroup: '6.4',
    topic: 'sklearn_ml',
    prerequisites: ['u-1-1-3', 'u-6-2-3', 'u-6-4-4', 'u-3-2-2'],
  },
  'wt-us-cell8': {
    stageOrder: 7,
    lessonGroup: '7.1',
    topic: 'librosa_audio',
    prerequisites: ['u-7-1-1', 'u-7-1-2'],
  },
  'wt-us-cell10': {
    stageOrder: 7,
    lessonGroup: '7.1b',
    topic: 'librosa_audio',
    prerequisites: ['u-1-1-3', 'u-2-2-3', 'u-7-1-3'],
  },
  'wt-us-cell12': {
    stageOrder: 8,
    lessonGroup: '8.3',
    topic: 'pytorch_cnn',
    prerequisites: ['u-4-3-4', 'u-7-1-2', 'u-7-1-3', 'u-8-1-2'],
  },
  'wt-us-cell19': {
    stageOrder: 7,
    lessonGroup: '7.1',
    topic: 'librosa_audio',
    prerequisites: ['u-6-1-3', 'u-6-2-3', 'u-7-1-2'],
  },
  'wt-us-cell3': {
    stageOrder: 8,
    lessonGroup: '8.1',
    topic: 'pytorch_cnn',
    prerequisites: ['u-1-3-1', 'u-8-1-2'],
  },
  'wt-us-cell21': {
    stageOrder: 8,
    lessonGroup: '8.2',
    topic: 'pytorch_cnn',
    prerequisites: ['u-1-4-2', 'u-8-2-1', 'u-8-2-2'],
  },
  'wt-us-cell15': {
    stageOrder: 8,
    lessonGroup: '8.3',
    topic: 'pytorch_cnn',
    prerequisites: ['u-1-4-2', 'u-1-4-3', 'u-4-3-4', 'u-8-3-1'],
  },
  'wt-us-cell24': {
    stageOrder: 8,
    lessonGroup: '8.3',
    topic: 'pytorch_cnn',
    prerequisites: ['u-8-1-3', 'u-8-1-4', 'u-8-3-1'],
  },
  'wt-us-cell25': {
    stageOrder: 8,
    lessonGroup: '8.3',
    topic: 'pytorch_cnn',
    prerequisites: ['u-8-1-4', 'u-8-1-5', 'u-8-3-2', 'u-8-3-3'],
  },
  'wt-us-cell47': {
    stageOrder: 8,
    lessonGroup: '8.3',
    topic: 'pytorch_cnn',
    prerequisites: ['u-8-3-1', 'u-8-1-3', 'u-2-4-3', 'u-8-3-3'],
  },
  'wt-gen-trainpy': {
    stageOrder: 8,
    lessonGroup: '8.3',
    topic: 'pytorch_cnn',
    prerequisites: ['u-1-3-1', 'u-8-1-2', 'u-8-3-1'],
  },
};

const RAW_WALKTHROUGHS: CellWalkthrough[] = [
  ...BEGINNER_FOUNDATION_WALKTHROUGHS,
  ...CELL_WALKTHROUGHS,
  ...DEEP_PRACTICE_WALKTHROUGHS,
  ...ABUNDANT_WALKTHROUGHS,
  ...VIZ_WALKTHROUGHS,
];

export const STAGE_WALKTHROUGHS_WITH_GROUP: StageWalkthroughEntry[] = RAW_WALKTHROUGHS.map((wt) => {
  const placement = WALKTHROUGH_PLACEMENTS[wt.id];
  if (!placement) {
    return {
      walkthrough: wt,
      stageOrder: 8,
      lessonGroup: '8.3',
    };
  }
  return {
    walkthrough: {
      ...wt,
      topic: placement.topic,
      prerequisites: placement.prerequisites,
    },
    stageOrder: placement.stageOrder,
    lessonGroup: placement.lessonGroup,
  };
});

export const STAGE_WALKTHROUGHS: CellWalkthrough[] = STAGE_WALKTHROUGHS_WITH_GROUP.map(
  (entry) => entry.walkthrough,
);
