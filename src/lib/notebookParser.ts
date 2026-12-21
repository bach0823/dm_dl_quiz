import type { CodeSegment, NotebookCell } from '../data/extractedNotebooks';
import type { StoredCustomNotebook } from './storage';

interface RawIpynbCell {
  cell_type?: string;
  source?: string | string[];
}

interface RawIpynbFile {
  cells?: RawIpynbCell[];
}

const MAX_LINES_PER_SEGMENT = 14;

function normalizeSource(source: string | string[] | undefined): string {
  if (!source) return '';
  if (Array.isArray(source)) return source.join('');
  return String(source);
}

function splitIntoSegments(source: string): CodeSegment[] {
  const lines = source.split(/\r?\n/);
  if (lines.length === 0) return [];
  const totalSegments = Math.max(1, Math.ceil(lines.length / MAX_LINES_PER_SEGMENT));
  const segments: CodeSegment[] = [];

  for (let i = 0; i < totalSegments; i++) {
    const startIdx = i * MAX_LINES_PER_SEGMENT;
    const endIdx = Math.min(lines.length, startIdx + MAX_LINES_PER_SEGMENT);
    segments.push({
      segmentIndex: i + 1,
      totalSegments,
      startLine: startIdx + 1,
      endLine: endIdx,
      code: lines.slice(startIdx, endIdx).join('\n'),
    });
  }
  return segments;
}

export function parseCustomIpynb(fileName: string, jsonText: string): StoredCustomNotebook {
  const parsed = JSON.parse(jsonText) as RawIpynbFile;
  if (!parsed || !Array.isArray(parsed.cells)) {
    throw new Error('Tệp JSON không đúng định dạng Jupyter Notebook (.ipynb)');
  }

  let currentSection = 'Phần mở đầu';
  const cells: NotebookCell[] = [];

  parsed.cells.forEach((rawCell, index) => {
    const source = normalizeSource(rawCell.source).trimEnd();
    if (!source.trim()) return;

    const cellType = rawCell.cell_type === 'markdown' ? 'markdown' : 'code';
    if (cellType === 'markdown') {
      const heading = source
        .split(/\r?\n/)
        .map((line) => line.replace(/^#+\s*/, '').trim())
        .find((line) => line.length > 0);
      if (heading) {
        currentSection = heading.slice(0, 80);
      }
      cells.push({
        cellIndex: index,
        cellType: 'markdown',
        section: currentSection,
        source,
        lineCount: source.split(/\r?\n/).length,
        segments: [],
      });
      return;
    }

    const lineCount = source.split(/\r?\n/).length;
    cells.push({
      cellIndex: index,
      cellType: 'code',
      section: currentSection,
      source,
      lineCount,
      segments: splitIntoSegments(source),
    });
  });

  if (cells.length === 0) {
    throw new Error('Notebook không chứa cell nội dung nào.');
  }

  const cleanTitle = fileName.replace(/\.ipynb$/i, '');
  return {
    id: `custom_${Date.now()}`,
    title: cleanTitle,
    fileName,
    description: `Notebook tự nhập (${cells.filter((c) => c.cellType === 'code').length} code cells)`,
    cells,
  };
}
