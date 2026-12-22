import { ANNOTATED_NOTEBOOKS } from '../data/annotatedNotebooks';
import type { RealWorldRef } from '../data/curriculum/types';

export interface RealWorldCellRef {
  nbId: 'income_prediction' | 'urbansound8k_cnn';
  nbLabel: string;
  cell: number;
  title: string;
}

const NOTEBOOK_MAP = {
  income: { nbId: 'income_prediction' as const, nbLabel: 'Income Prediction' },
  us: { nbId: 'urbansound8k_cnn' as const, nbLabel: 'UrbanSound8K CNN' },
};

const NB_ID_LABEL: Record<RealWorldRef['nbId'], string> = {
  income_prediction: 'Income Prediction',
  urbansound8k_cnn: 'UrbanSound8K CNN',
};

const REF_PATTERN = /`(income|us)`\s+(C\d+(?:,\s*C?\d+)*)/g;

/**
 * Resolves clickable cell references from structured `realWorldRefs` and legacy
 * compact inline tokens (e.g. `` `income` C8 `` or `` `us` C4 ``).
 */
export function parseRealWorldLink(
  raw: string,
  explicitRefs?: RealWorldRef[]
): {
  cleanText: string;
  refs: RealWorldCellRef[];
} {
  const seen = new Set<string>();
  const refs: RealWorldCellRef[] = [];

  const pushRef = (nbId: RealWorldRef['nbId'], cellNum: number) => {
    const dedupeKey = `${nbId}:${cellNum}`;
    if (seen.has(dedupeKey)) return;
    const found = ANNOTATED_NOTEBOOKS[nbId].data.cells.find((c) => c.cell === cellNum);
    if (found) {
      seen.add(dedupeKey);
      refs.push({
        nbId,
        nbLabel: NB_ID_LABEL[nbId],
        cell: cellNum,
        title: found.title,
      });
    }
  };

  if (explicitRefs) {
    for (const entry of explicitRefs) {
      for (const cellNum of entry.cells) {
        pushRef(entry.nbId, cellNum);
      }
    }
  }

  const cleanText = raw.replace(REF_PATTERN, (_, key: 'income' | 'us', listStr: string) => {
    const info = NOTEBOOK_MAP[key];
    const nums = Array.from(listStr.matchAll(/\d+/g)).map((m) => Number(m[0]));
    for (const num of nums) {
      pushRef(info.nbId, num);
    }
    const formattedNums = nums.map((n) => `#${n}`).join(', ');
    return `${info.nbLabel}, Cell ${formattedNums}`;
  });

  return { cleanText, refs };
}
