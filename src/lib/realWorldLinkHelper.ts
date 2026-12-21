import { ANNOTATED_NOTEBOOKS } from '../data/annotatedNotebooks';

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

const REF_PATTERN = /`(income|us)`\s+(C\d+(?:,\s*C?\d+)*)/g;

/**
 * Converts compact internal notebook references like `` `income` C8, C19 `` or
 * `` `us` C4 `` into plain Vietnamese text ("Income Prediction, Cell #8, #19")
 * and returns deduplicated clickable cell refs verified against annotatedNotebooks.json.
 */
export function parseRealWorldLink(raw: string): {
  cleanText: string;
  refs: RealWorldCellRef[];
} {
  const seen = new Set<string>();
  const refs: RealWorldCellRef[] = [];

  const cleanText = raw.replace(REF_PATTERN, (_, key: 'income' | 'us', listStr: string) => {
    const info = NOTEBOOK_MAP[key];
    const nums = Array.from(listStr.matchAll(/\d+/g)).map((m) => Number(m[0]));
    for (const num of nums) {
      const dedupeKey = `${info.nbId}:${num}`;
      if (seen.has(dedupeKey)) continue;
      const found = ANNOTATED_NOTEBOOKS[info.nbId].data.cells.find((c) => c.cell === num);
      if (found) {
        seen.add(dedupeKey);
        refs.push({
          nbId: info.nbId,
          nbLabel: info.nbLabel,
          cell: num,
          title: found.title,
        });
      }
    }
    const formattedNums = nums.map((n) => `#${n}`).join(', ');
    return `${info.nbLabel}, Cell ${formattedNums}`;
  });

  return { cleanText, refs };
}
