import type { CodePracticeTestCase } from '../data/curriculum/types';

export interface CodePracticeCaseResult {
  label: string;
  callCode: string;
  passed: boolean;
  expectedText: string;
  actualText: string;
  stdout: string;
  error?: string;
}

export interface CodePracticeRunSummary {
  passedCount: number;
  totalCount: number;
  allPassed: boolean;
  compileError?: string;
  results: CodePracticeCaseResult[];
}

class PyException extends Error {
  pyType: string;
  constructor(pyType: string, message: string) {
    super(`${pyType}: ${message}`);
    this.pyType = pyType;
  }
}

class BreakSignal {}
class ContinueSignal {}
class ReturnSignal {
  value: unknown;
  constructor(value: unknown) {
    this.value = value;
  }
}

interface PyTuple {
  __pyTuple: true;
  items: unknown[];
}

interface PySet {
  __pySet: true;
  items: unknown[];
}

interface PyFunction {
  __pyFn: true;
  name: string;
  params: { name: string; defaultExpr?: Expr; isVarArgs?: boolean }[];
  body: Stmt[];
  closure: Env;
}

interface PyClass {
  __pyClass: true;
  name: string;
  methods: Map<string, PyFunction>;
}

interface PyInstance {
  __pyInstance: true;
  cls: PyClass;
  attrs: Map<string, unknown>;
}

interface PyBoundMethod {
  __pyBound: true;
  fn: PyFunction | ((args: unknown[], kwargs: Record<string, unknown>, ctx: ExecCtx) => unknown);
  self?: PyInstance;
}

const isPyTuple = (v: unknown): v is PyTuple =>
  typeof v === 'object' && v !== null && '__pyTuple' in v;
const isPySet = (v: unknown): v is PySet =>
  typeof v === 'object' && v !== null && '__pySet' in v;
const isPyFn = (v: unknown): v is PyFunction =>
  typeof v === 'object' && v !== null && '__pyFn' in v;
const isPyClass = (v: unknown): v is PyClass =>
  typeof v === 'object' && v !== null && '__pyClass' in v;
const isPyInstance = (v: unknown): v is PyInstance =>
  typeof v === 'object' && v !== null && '__pyInstance' in v;
const isPyBound = (v: unknown): v is PyBoundMethod =>
  typeof v === 'object' && v !== null && '__pyBound' in v;
const isPyDict = (v: unknown): v is Map<string, unknown> => v instanceof Map;

function makeTuple(items: unknown[]): PyTuple {
  return { __pyTuple: true, items };
}

function makeSet(items: unknown[]): PySet {
  const out: unknown[] = [];
  for (const x of items) {
    if (!out.some((y) => pyValuesEqual(x, y))) out.push(x);
  }
  return { __pySet: true, items: out };
}

function dictKey(k: unknown): string {
  if (typeof k === 'string') return `s:${k}`;
  if (typeof k === 'number') return `n:${k}`;
  if (typeof k === 'boolean') return `n:${k ? 1 : 0}`;
  if (k === null) return 'none';
  if (isPyTuple(k)) return `t:(${k.items.map(dictKey).join(',')})`;
  throw new PyException('TypeError', `unhashable type: '${pyTypeName(k)}'`);
}

function unboxDictKey(k: string): unknown {
  if (k === 'none') return null;
  if (k.startsWith('s:')) return k.slice(2);
  if (k.startsWith('n:')) return Number(k.slice(2));
  return k;
}

function pyTypeName(v: unknown): string {
  if (v === null) return 'NoneType';
  if (typeof v === 'boolean') return 'bool';
  if (typeof v === 'number') return Number.isInteger(v) ? 'int' : 'float';
  if (typeof v === 'string') return 'str';
  if (Array.isArray(v)) return 'list';
  if (isPyTuple(v)) return 'tuple';
  if (isPySet(v)) return 'set';
  if (isPyDict(v)) return 'dict';
  if (isPyFn(v) || typeof v === 'function') return 'function';
  if (isPyClass(v)) return 'type';
  if (isPyInstance(v)) return v.cls.name;
  return 'object';
}

function isTruthy(v: unknown): boolean {
  if (v === null || v === false) return false;
  if (v === true) return true;
  if (typeof v === 'number') return v !== 0;
  if (typeof v === 'string' || Array.isArray(v)) return v.length > 0;
  if (isPyTuple(v) || isPySet(v)) return v.items.length > 0;
  if (isPyDict(v)) return v.size > 0;
  return true;
}

function toIterable(v: unknown): unknown[] {
  if (Array.isArray(v)) return v;
  if (typeof v === 'string') return Array.from(v);
  if (isPyTuple(v) || isPySet(v)) return v.items;
  if (isPyDict(v)) return Array.from(v.keys()).map(unboxDictKey);
  throw new PyException('TypeError', `'${pyTypeName(v)}' object is not iterable`);
}

export function pyValuesEqual(a: unknown, b: unknown): boolean {
  if (a === b) return true;
  if (a === null || b === null) return a === b;
  if (typeof a === 'number' && typeof b === 'number') {
    return Math.abs(a - b) <= 1e-9;
  }
  if (typeof a === 'boolean' && typeof b === 'number') return (a ? 1 : 0) === b;
  if (typeof a === 'number' && typeof b === 'boolean') return a === (b ? 1 : 0);
  if (Array.isArray(a) && Array.isArray(b)) {
    return a.length === b.length && a.every((x, i) => pyValuesEqual(x, b[i]));
  }
  if (isPyTuple(a) && isPyTuple(b)) {
    return a.items.length === b.items.length && a.items.every((x, i) => pyValuesEqual(x, b.items[i]));
  }
  if (isPySet(a) && isPySet(b)) {
    return a.items.length === b.items.length && a.items.every((x) => b.items.some((y) => pyValuesEqual(x, y)));
  }
  if (isPyDict(a) && isPyDict(b)) {
    if (a.size !== b.size) return false;
    for (const [k, v] of a.entries()) {
      if (!b.has(k) || !pyValuesEqual(v, b.get(k))) return false;
    }
    return true;
  }
  // Allow JS plain object/array expected test values to match Python dicts/tuples
  if (isPyDict(a) && typeof b === 'object' && !Array.isArray(b) && !isPyTuple(b) && !isPySet(b)) {
    const entries = Object.entries(b as Record<string, unknown>);
    if (a.size !== entries.length) return false;
    return entries.every(([k, val]) => a.has(`s:${k}`) && pyValuesEqual(a.get(`s:${k}`), val));
  }
  if (isPyTuple(a) && Array.isArray(b)) {
    return a.items.length === b.length && a.items.every((x, i) => pyValuesEqual(x, b[i]));
  }
  return false;
}

export function formatPyValue(v: unknown): string {
  if (v === null) return 'None';
  if (v === true) return 'True';
  if (v === false) return 'False';
  if (typeof v === 'number') return String(v);
  if (typeof v === 'string') return JSON.stringify(v);
  if (Array.isArray(v)) return `[${v.map(formatPyValue).join(', ')}]`;
  if (isPyTuple(v)) {
    if (v.items.length === 1) return `(${formatPyValue(v.items[0])},)`;
    return `(${v.items.map(formatPyValue).join(', ')})`;
  }
  if (isPySet(v)) {
    if (v.items.length === 0) return 'set()';
    return `{${v.items.map(formatPyValue).join(', ')}}`;
  }
  if (isPyDict(v)) {
    const pairs = Array.from(v.entries()).map(
      ([k, val]) => `${formatPyValue(unboxDictKey(k))}: ${formatPyValue(val)}`
    );
    return `{${pairs.join(', ')}}`;
  }
  if (typeof v === 'object' && v !== null) {
    const pairs = Object.entries(v as Record<string, unknown>).map(
      ([k, val]) => `${JSON.stringify(k)}: ${formatPyValue(val)}`
    );
    return `{${pairs.join(', ')}}`;
  }
  return String(v);
}

type TokKind = 'num' | 'str' | 'fstr' | 'id' | 'kw' | 'op' | 'punct';
interface Tok {
  kind: TokKind;
  value: string;
}

const KEYWORDS = new Set([
  'False', 'None', 'True', 'and', 'as', 'break', 'class', 'continue', 'def',
  'elif', 'else', 'except', 'finally', 'for', 'if', 'in', 'is', 'lambda',
  'not', 'or', 'pass', 'raise', 'return', 'try', 'while',
]);

const TWO_CHAR_OPS = new Set([
  '**', '//', '==', '!=', '<=', '>=', '+=', '-=', '*=', '/=', '%=', '->',
]);

function tokenizeExprString(src: string): Tok[] {
  const toks: Tok[] = [];
  let i = 0;
  while (i < src.length) {
    const ch = src[i];
    if (ch === ' ' || ch === '\t' || ch === '\r' || ch === '\n') {
      i++;
      continue;
    }
    if (ch === '#') break;

    if ((ch === 'f' || ch === 'r') && (src[i + 1] === '"' || src[i + 1] === "'")) {
      const prefix = ch;
      const quote = src[i + 1];
      i += 2;
      let val = '';
      while (i < src.length && src[i] !== quote) {
        if (src[i] === '\\' && prefix !== 'r' && i + 1 < src.length) {
          const esc = src[i + 1];
          val += esc === 'n' ? '\n' : esc === 't' ? '\t' : esc;
          i += 2;
        } else {
          val += src[i++];
        }
      }
      if (i >= src.length) throw new PyException('SyntaxError', 'unterminated string literal');
      i++;
      toks.push({ kind: prefix === 'f' ? 'fstr' : 'str', value: val });
      continue;
    }

    if (ch === '"' || ch === "'") {
      const quote = ch;
      i++;
      let val = '';
      while (i < src.length && src[i] !== quote) {
        if (src[i] === '\\' && i + 1 < src.length) {
          const esc = src[i + 1];
          val += esc === 'n' ? '\n' : esc === 't' ? '\t' : esc;
          i += 2;
        } else {
          val += src[i++];
        }
      }
      if (i >= src.length) throw new PyException('SyntaxError', 'unterminated string literal');
      i++;
      toks.push({ kind: 'str', value: val });
      continue;
    }

    if (/[0-9]/.test(ch)) {
      let raw = '';
      while (i < src.length && /[0-9_.]/.test(src[i])) {
        if (src[i] === '.' && src[i + 1] === '.') break;
        raw += src[i++];
      }
      if (i < src.length && (src[i] === 'e' || src[i] === 'E')) {
        raw += src[i++];
        if (src[i] === '+' || src[i] === '-') raw += src[i++];
        while (i < src.length && /[0-9_]/.test(src[i])) raw += src[i++];
      }
      toks.push({ kind: 'num', value: raw.replace(/_/g, '') });
      continue;
    }

    if (/[A-Za-z_]/.test(ch)) {
      let id = '';
      while (i < src.length && /[A-Za-z0-9_]/.test(src[i])) id += src[i++];
      toks.push({ kind: KEYWORDS.has(id) ? 'kw' : 'id', value: id });
      continue;
    }

    if (i + 2 < src.length && (src.slice(i, i + 3) === '//=' || src.slice(i, i + 3) === '**=')) {
      toks.push({ kind: 'op', value: src.slice(i, i + 3) });
      i += 3;
      continue;
    }

    const two = src.slice(i, i + 2);
    if (TWO_CHAR_OPS.has(two)) {
      toks.push({ kind: 'op', value: two });
      i += 2;
      continue;
    }

    if ('+-*/%<>=!&|^~'.includes(ch)) {
      toks.push({ kind: 'op', value: ch });
      i++;
      continue;
    }

    if ('()[]{}:,.'.includes(ch)) {
      toks.push({ kind: 'punct', value: ch });
      i++;
      continue;
    }

    throw new PyException('SyntaxError', `unexpected character '${ch}'`);
  }
  return toks;
}

type Expr =
  | { type: 'lit'; value: unknown }
  | { type: 'fstr'; template: string }
  | { type: 'var'; name: string }
  | { type: 'list'; items: Expr[] }
  | { type: 'tuple'; items: Expr[] }
  | { type: 'set'; items: Expr[] }
  | { type: 'dict'; entries: { key: Expr; val: Expr }[] }
  | { type: 'listComp'; expr: Expr; target: string[]; iter: Expr; cond?: Expr }
  | { type: 'dictComp'; keyExpr: Expr; valExpr: Expr; target: string[]; iter: Expr; cond?: Expr }
  | { type: 'unary'; op: string; arg: Expr }
  | { type: 'bin'; op: string; left: Expr; right: Expr }
  | { type: 'compare'; ops: string[]; args: Expr[] }
  | { type: 'ternary'; test: Expr; yes: Expr; no: Expr }
  | { type: 'lambda'; params: string[]; body: Expr }
  | { type: 'call'; fn: Expr; args: Expr[]; kwargs: { name: string; val: Expr }[] }
  | { type: 'attr'; obj: Expr; name: string }
  | { type: 'sub'; obj: Expr; index: Expr }
  | { type: 'slice'; obj: Expr; start?: Expr; stop?: Expr; step?: Expr };

class ExprParser {
  toks: Tok[];
  pos = 0;
  constructor(toks: Tok[]) {
    this.toks = toks;
  }
  peek(offset = 0): Tok | undefined {
    return this.toks[this.pos + offset];
  }
  match(kind: TokKind, value?: string): boolean {
    const t = this.peek();
    if (!t || t.kind !== kind) return false;
    if (value !== undefined && t.value !== value) return false;
    this.pos++;
    return true;
  }
  expect(kind: TokKind, value?: string): Tok {
    const t = this.peek();
    if (!t || t.kind !== kind || (value !== undefined && t.value !== value)) {
      throw new PyException('SyntaxError', `expected '${value ?? kind}', got '${t?.value ?? 'EOF'}'`);
    }
    this.pos++;
    return t;
  }

  parseTopExpr(): Expr {
    const first = this.parseSingleExpr();
    if (this.match('punct', ',')) {
      const items = [first];
      while (this.pos < this.toks.length) {
        items.push(this.parseSingleExpr());
        if (!this.match('punct', ',')) break;
      }
      return { type: 'tuple', items };
    }
    return first;
  }

  parseSingleExpr(): Expr {
    if (this.match('kw', 'lambda')) {
      const params: string[] = [];
      if (!this.match('punct', ':')) {
        do {
          params.push(this.expect('id').value);
        } while (this.match('punct', ','));
        this.expect('punct', ':');
      }
      return { type: 'lambda', params, body: this.parseSingleExpr() };
    }
    const left = this.parseOr();
    if (this.match('kw', 'if')) {
      const test = this.parseOr();
      this.expect('kw', 'else');
      const no = this.parseSingleExpr();
      return { type: 'ternary', test, yes: left, no };
    }
    return left;
  }

  parseOr(): Expr {
    let left = this.parseAnd();
    while (this.match('kw', 'or')) {
      left = { type: 'bin', op: 'or', left, right: this.parseAnd() };
    }
    return left;
  }

  parseAnd(): Expr {
    let left = this.parseNot();
    while (this.match('kw', 'and')) {
      left = { type: 'bin', op: 'and', left, right: this.parseNot() };
    }
    return left;
  }

  parseNot(): Expr {
    if (this.match('kw', 'not')) {
      return { type: 'unary', op: 'not', arg: this.parseNot() };
    }
    return this.parseCompare();
  }

  parseCompare(): Expr {
    const first = this.parseBitOr();
    const ops: string[] = [];
    const args: Expr[] = [first];
    while (true) {
      const t = this.peek();
      if (!t) break;
      if (t.kind === 'op' && ['==', '!=', '<', '<=', '>', '>='].includes(t.value)) {
        this.pos++;
        ops.push(t.value);
        args.push(this.parseBitOr());
      } else if (t.kind === 'kw' && t.value === 'in') {
        this.pos++;
        ops.push('in');
        args.push(this.parseBitOr());
      } else if (t.kind === 'kw' && t.value === 'not' && this.peek(1)?.kind === 'kw' && this.peek(1)?.value === 'in') {
        this.pos += 2;
        ops.push('not in');
        args.push(this.parseBitOr());
      } else if (t.kind === 'kw' && t.value === 'is') {
        this.pos++;
        if (this.match('kw', 'not')) {
          ops.push('is not');
        } else {
          ops.push('is');
        }
        args.push(this.parseBitOr());
      } else {
        break;
      }
    }
    if (ops.length === 0) return first;
    return { type: 'compare', ops, args };
  }

  parseBitOr(): Expr {
    let left = this.parseBitAnd();
    while (this.match('op', '|')) {
      left = { type: 'bin', op: '|', left, right: this.parseBitAnd() };
    }
    return left;
  }

  parseBitAnd(): Expr {
    let left = this.parseAdd();
    while (this.match('op', '&')) {
      left = { type: 'bin', op: '&', left, right: this.parseAdd() };
    }
    return left;
  }

  parseAdd(): Expr {
    let left = this.parseMul();
    while (true) {
      if (this.match('op', '+')) left = { type: 'bin', op: '+', left, right: this.parseMul() };
      else if (this.match('op', '-')) left = { type: 'bin', op: '-', left, right: this.parseMul() };
      else break;
    }
    return left;
  }

  parseMul(): Expr {
    let left = this.parseUnary();
    while (true) {
      if (this.match('op', '*')) left = { type: 'bin', op: '*', left, right: this.parseUnary() };
      else if (this.match('op', '/')) left = { type: 'bin', op: '/', left, right: this.parseUnary() };
      else if (this.match('op', '//')) left = { type: 'bin', op: '//', left, right: this.parseUnary() };
      else if (this.match('op', '%')) left = { type: 'bin', op: '%', left, right: this.parseUnary() };
      else break;
    }
    return left;
  }

  parseUnary(): Expr {
    if (this.match('op', '-')) return { type: 'unary', op: '-', arg: this.parseUnary() };
    if (this.match('op', '+')) return { type: 'unary', op: '+', arg: this.parseUnary() };
    return this.parsePow();
  }

  parsePow(): Expr {
    const base = this.parsePostfix();
    if (this.match('op', '**')) {
      return { type: 'bin', op: '**', left: base, right: this.parseUnary() };
    }
    return base;
  }

  parsePostfix(): Expr {
    let cur = this.parseAtom();
    while (true) {
      if (this.match('punct', '(')) {
        const args: Expr[] = [];
        const kwargs: { name: string; val: Expr }[] = [];
        if (!this.match('punct', ')')) {
          do {
            if (this.peek()?.kind === 'id' && this.peek(1)?.kind === 'op' && this.peek(1)?.value === '=') {
              const name = this.expect('id').value;
              this.expect('op', '=');
              kwargs.push({ name, val: this.parseSingleExpr() });
            } else {
              args.push(this.parseSingleExpr());
            }
          } while (this.match('punct', ',') && this.peek()?.value !== ')');
          this.expect('punct', ')');
        }
        cur = { type: 'call', fn: cur, args, kwargs };
      } else if (this.match('punct', '[')) {
        cur = this.parseSubOrSlice(cur);
      } else if (this.match('punct', '.')) {
        const name = this.expect('id').value;
        cur = { type: 'attr', obj: cur, name };
      } else {
        break;
      }
    }
    return cur;
  }

  parseSubOrSlice(obj: Expr): Expr {
    let start: Expr | undefined;
    if (this.peek()?.value !== ':') {
      start = this.parseSingleExpr();
    }
    if (!this.match('punct', ':')) {
      this.expect('punct', ']');
      if (!start) throw new PyException('SyntaxError', 'invalid index');
      return { type: 'sub', obj, index: start };
    }
    let stop: Expr | undefined;
    if (this.peek()?.value !== ':' && this.peek()?.value !== ']') {
      stop = this.parseSingleExpr();
    }
    let step: Expr | undefined;
    if (this.match('punct', ':') && this.peek()?.value !== ']') {
      step = this.parseSingleExpr();
    }
    this.expect('punct', ']');
    return { type: 'slice', obj, start, stop, step };
  }

  parseTargetNames(): string[] {
    const names = [this.expect('id').value];
    while (this.match('punct', ',')) {
      if (this.peek()?.kind === 'kw' && this.peek()?.value === 'in') break;
      names.push(this.expect('id').value);
    }
    return names;
  }

  parseAtom(): Expr {
    const t = this.peek();
    if (!t) throw new PyException('SyntaxError', 'unexpected end of expression');
    if (t.kind === 'num') {
      this.pos++;
      return { type: 'lit', value: Number(t.value) };
    }
    if (t.kind === 'str') {
      this.pos++;
      return { type: 'lit', value: t.value };
    }
    if (t.kind === 'fstr') {
      this.pos++;
      return { type: 'fstr', template: t.value };
    }
    if (t.kind === 'kw') {
      if (t.value === 'True') { this.pos++; return { type: 'lit', value: true }; }
      if (t.value === 'False') { this.pos++; return { type: 'lit', value: false }; }
      if (t.value === 'None') { this.pos++; return { type: 'lit', value: null }; }
    }
    if (t.kind === 'id') {
      this.pos++;
      return { type: 'var', name: t.value };
    }
    if (this.match('punct', '(')) {
      if (this.match('punct', ')')) return { type: 'tuple', items: [] };
      const first = this.parseSingleExpr();
      if (this.match('punct', ',')) {
        const items = [first];
        while (this.peek()?.value !== ')') {
          items.push(this.parseSingleExpr());
          if (!this.match('punct', ',')) break;
        }
        this.expect('punct', ')');
        return { type: 'tuple', items };
      }
      this.expect('punct', ')');
      return first;
    }
    if (this.match('punct', '[')) {
      if (this.match('punct', ']')) return { type: 'list', items: [] };
      const first = this.parseSingleExpr();
      if (this.match('kw', 'for')) {
        const target = this.parseTargetNames();
        this.expect('kw', 'in');
        const iter = this.parseOr();
        const cond = this.match('kw', 'if') ? this.parseSingleExpr() : undefined;
        this.expect('punct', ']');
        return { type: 'listComp', expr: first, target, iter, cond };
      }
      const items = [first];
      while (this.match('punct', ',') && this.peek()?.value !== ']') {
        items.push(this.parseSingleExpr());
      }
      this.expect('punct', ']');
      return { type: 'list', items };
    }
    if (this.match('punct', '{')) {
      if (this.match('punct', '}')) return { type: 'dict', entries: [] };
      const first = this.parseSingleExpr();
      if (this.match('punct', ':')) {
        const firstVal = this.parseSingleExpr();
        if (this.match('kw', 'for')) {
          const target = this.parseTargetNames();
          this.expect('kw', 'in');
          const iter = this.parseOr();
          const cond = this.match('kw', 'if') ? this.parseSingleExpr() : undefined;
          this.expect('punct', '}');
          return { type: 'dictComp', keyExpr: first, valExpr: firstVal, target, iter, cond };
        }
        const entries = [{ key: first, val: firstVal }];
        while (this.match('punct', ',') && this.peek()?.value !== '}') {
          const k = this.parseSingleExpr();
          this.expect('punct', ':');
          const v = this.parseSingleExpr();
          entries.push({ key: k, val: v });
        }
        this.expect('punct', '}');
        return { type: 'dict', entries };
      }
      const items = [first];
      while (this.match('punct', ',') && this.peek()?.value !== '}') {
        items.push(this.parseSingleExpr());
      }
      this.expect('punct', '}');
      return { type: 'set', items };
    }
    throw new PyException('SyntaxError', `invalid syntax near '${t.value}'`);
  }
}

function parseExprStr(s: string): Expr {
  const toks = tokenizeExprString(s);
  const p = new ExprParser(toks);
  const expr = p.parseTopExpr();
  if (p.pos < toks.length) {
    throw new PyException('SyntaxError', `unexpected token '${toks[p.pos].value}'`);
  }
  return expr;
}

type Stmt =
  | { kind: 'pass' }
  | { kind: 'break' }
  | { kind: 'continue' }
  | { kind: 'return'; expr?: Expr }
  | { kind: 'raise'; errType: string; msgExpr?: Expr }
  | { kind: 'expr'; expr: Expr }
  | { kind: 'assign'; targetStr: string; op: string; expr: Expr }
  | { kind: 'if'; branches: { cond?: Expr; body: Stmt[] }[] }
  | { kind: 'for'; targets: string[]; iter: Expr; body: Stmt[] }
  | { kind: 'while'; cond: Expr; body: Stmt[] }
  | { kind: 'def'; name: string; params: { name: string; defaultExpr?: Expr; isVarArgs?: boolean }[]; body: Stmt[] }
  | { kind: 'class'; name: string; body: Stmt[] }
  | { kind: 'try'; tryBody: Stmt[]; handlers: { errType?: string; varName?: string; body: Stmt[] }[]; finallyBody?: Stmt[] };

function stripComment(line: string): string {
  let quote: string | null = null;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (quote) {
      if (ch === '\\') { i++; continue; }
      if (ch === quote) quote = null;
    } else {
      if (ch === '"' || ch === "'") quote = ch;
      else if (ch === '#') return line.slice(0, i);
    }
  }
  return line;
}

interface LogicalLine {
  indent: number;
  text: string;
}

function toLogicalLines(source: string): LogicalLine[] {
  const rawLines = source.replace(/\r\n/g, '\n').split('\n');
  const out: LogicalLine[] = [];
  let acc = '';
  let accIndent = 0;
  let depth = 0;

  for (const raw of rawLines) {
    const expanded = raw.replace(/\t/g, '    ');
    const clean = stripComment(expanded);
    if (!clean.trim() && depth === 0) continue;

    if (depth === 0) {
      const m = clean.match(/^(\s*)(.*)$/);
      accIndent = m ? m[1].length : 0;
      acc = (m ? m[2] : clean).trim();
    } else {
      acc += ' ' + clean.trim();
    }

    let q: string | null = null;
    for (let i = 0; i < clean.length; i++) {
      const c = clean[i];
      if (q) {
        if (c === '\\') { i++; continue; }
        if (c === q) q = null;
      } else {
        if (c === '"' || c === "'") q = c;
        else if ('([{'.includes(c)) depth++;
        else if (')]}'.includes(c)) depth--;
      }
    }

    if (depth === 0 && acc) {
      for (const seg of splitTopLevel(acc, ';')) {
        const trimmed = seg.trim();
        if (trimmed) out.push({ indent: accIndent, text: trimmed });
      }
      acc = '';
    }
  }
  if (depth !== 0) throw new PyException('SyntaxError', 'unclosed bracket or parenthesis');
  return out;
}

function splitTopLevelColon(header: string): string {
  if (!header.endsWith(':')) throw new PyException('SyntaxError', `expected ':' in '${header}'`);
  return header.slice(0, -1).trim();
}

function splitTopLevel(s: string, sep: string): string[] {
  const parts: string[] = [];
  let cur = '';
  let depth = 0;
  let q: string | null = null;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (q) {
      cur += ch;
      if (ch === '\\' && i + 1 < s.length) cur += s[++i];
      else if (ch === q) q = null;
      continue;
    }
    if (ch === '"' || ch === "'") { q = ch; cur += ch; continue; }
    if ('([{'.includes(ch)) depth++;
    else if (')]}'.includes(ch)) depth--;
    if (depth === 0 && s.startsWith(sep, i)) {
      parts.push(cur);
      cur = '';
      i += sep.length - 1;
      continue;
    }
    cur += ch;
  }
  parts.push(cur);
  return parts;
}

function parseDefHeader(text: string): { name: string; params: { name: string; defaultExpr?: Expr; isVarArgs?: boolean }[] } {
  const bodyLess = splitTopLevelColon(text).slice(3).trim();
  const parenStart = bodyLess.indexOf('(');
  const parenEnd = bodyLess.lastIndexOf(')');
  if (parenStart < 1 || parenEnd < parenStart) throw new PyException('SyntaxError', 'invalid def syntax');
  const name = bodyLess.slice(0, parenStart).trim();
  const paramStr = bodyLess.slice(parenStart + 1, parenEnd).trim();
  const params: { name: string; defaultExpr?: Expr; isVarArgs?: boolean }[] = [];
  if (paramStr) {
    for (const rawParam of splitTopLevel(paramStr, ',')) {
      const p = rawParam.trim();
      if (!p) continue;
      if (p.startsWith('*')) {
        params.push({ name: p.slice(1).split(':')[0].trim(), isVarArgs: true });
      } else {
        const eqParts = splitTopLevel(p, '=');
        const leftName = eqParts[0].split(':')[0].trim();
        const defaultExpr = eqParts.length > 1 ? parseExprStr(eqParts.slice(1).join('=').trim()) : undefined;
        params.push({ name: leftName, defaultExpr });
      }
    }
  }
  return { name, params };
}

function findAssignOp(text: string): { target: string; op: string; rhs: string } | null {
  let depth = 0;
  let q: string | null = null;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (q) {
      if (ch === '\\') { i++; continue; }
      if (ch === q) q = null;
      continue;
    }
    if (ch === '"' || ch === "'") { q = ch; continue; }
    if ('([{'.includes(ch)) depth++;
    else if (')]}'.includes(ch)) depth--;
    if (depth !== 0) continue;

    for (const aug of ['//=', '**=', '+=', '-=', '*=', '/=', '%=']) {
      if (text.startsWith(aug, i)) {
        return { target: text.slice(0, i).trim(), op: aug, rhs: text.slice(i + aug.length).trim() };
      }
    }
    if (ch === '=' && text[i - 1] !== '!' && text[i - 1] !== '<' && text[i - 1] !== '>' && text[i + 1] !== '=') {
      return { target: text.slice(0, i).trim(), op: '=', rhs: text.slice(i + 1).trim() };
    }
  }
  return null;
}

function parseBlock(lines: LogicalLine[], startIdx: number, expectedIndent: number): { stmts: Stmt[]; nextIdx: number } {
  const stmts: Stmt[] = [];
  let idx = startIdx;

  while (idx < lines.length) {
    const line = lines[idx];
    if (line.indent < expectedIndent) break;
    if (line.indent > expectedIndent) throw new PyException('IndentationError', 'unexpected indent');

    const t = line.text;
    if (t === 'pass') { stmts.push({ kind: 'pass' }); idx++; continue; }
    if (t === 'break') { stmts.push({ kind: 'break' }); idx++; continue; }
    if (t === 'continue') { stmts.push({ kind: 'continue' }); idx++; continue; }
    if (t === 'return') { stmts.push({ kind: 'return' }); idx++; continue; }
    if (t.startsWith('return ')) {
      stmts.push({ kind: 'return', expr: parseExprStr(t.slice(7).trim()) });
      idx++;
      continue;
    }
    if (t.startsWith('raise ')) {
      const rest = t.slice(6).trim();
      const m = rest.match(/^([A-Za-z_][A-Za-z0-9_]*)(?:\((.*)\))?$/);
      if (!m) throw new PyException('SyntaxError', 'invalid raise statement');
      stmts.push({ kind: 'raise', errType: m[1], msgExpr: m[2]?.trim() ? parseExprStr(m[2].trim()) : undefined });
      idx++;
      continue;
    }

    if (t.startsWith('def ')) {
      const { name, params } = parseDefHeader(t);
      idx++;
      if (idx >= lines.length || lines[idx].indent <= expectedIndent) {
        throw new PyException('IndentationError', `expected an indented block after 'def ${name}'`);
      }
      const sub = parseBlock(lines, idx, lines[idx].indent);
      stmts.push({ kind: 'def', name, params, body: sub.stmts });
      idx = sub.nextIdx;
      continue;
    }

    if (t.startsWith('class ')) {
      const name = splitTopLevelColon(t).slice(5).split('(')[0].trim();
      idx++;
      if (idx >= lines.length || lines[idx].indent <= expectedIndent) {
        throw new PyException('IndentationError', `expected an indented block after 'class ${name}'`);
      }
      const sub = parseBlock(lines, idx, lines[idx].indent);
      stmts.push({ kind: 'class', name, body: sub.stmts });
      idx = sub.nextIdx;
      continue;
    }

    if (t.startsWith('if ')) {
      const cond = parseExprStr(splitTopLevelColon(t).slice(2).trim());
      idx++;
      if (idx >= lines.length || lines[idx].indent <= expectedIndent) {
        throw new PyException('IndentationError', "expected an indented block after 'if'");
      }
      const firstBody = parseBlock(lines, idx, lines[idx].indent);
      idx = firstBody.nextIdx;
      const branches: { cond?: Expr; body: Stmt[] }[] = [{ cond, body: firstBody.stmts }];
      while (idx < lines.length && lines[idx].indent === expectedIndent) {
        if (lines[idx].text.startsWith('elif ')) {
          const eCond = parseExprStr(splitTopLevelColon(lines[idx].text).slice(4).trim());
          idx++;
          if (idx >= lines.length || lines[idx].indent <= expectedIndent) {
            throw new PyException('IndentationError', "expected an indented block after 'elif'");
          }
          const eBody = parseBlock(lines, idx, lines[idx].indent);
          branches.push({ cond: eCond, body: eBody.stmts });
          idx = eBody.nextIdx;
        } else if (lines[idx].text.startsWith('else:')) {
          idx++;
          if (idx >= lines.length || lines[idx].indent <= expectedIndent) {
            throw new PyException('IndentationError', "expected an indented block after 'else'");
          }
          const elseBody = parseBlock(lines, idx, lines[idx].indent);
          branches.push({ body: elseBody.stmts });
          idx = elseBody.nextIdx;
          break;
        } else {
          break;
        }
      }
      stmts.push({ kind: 'if', branches });
      continue;
    }

    if (t.startsWith('for ')) {
      const inner = splitTopLevelColon(t).slice(3).trim();
      const inMatch = inner.match(/^(.+?)\s+in\s+(.+)$/);
      if (!inMatch) throw new PyException('SyntaxError', 'invalid for loop syntax');
      const targets = inMatch[1].split(',').map((s) => s.trim()).filter(Boolean);
      const iter = parseExprStr(inMatch[2].trim());
      idx++;
      if (idx >= lines.length || lines[idx].indent <= expectedIndent) {
        throw new PyException('IndentationError', "expected an indented block after 'for'");
      }
      const sub = parseBlock(lines, idx, lines[idx].indent);
      stmts.push({ kind: 'for', targets, iter, body: sub.stmts });
      idx = sub.nextIdx;
      continue;
    }

    if (t.startsWith('while ')) {
      const cond = parseExprStr(splitTopLevelColon(t).slice(5).trim());
      idx++;
      if (idx >= lines.length || lines[idx].indent <= expectedIndent) {
        throw new PyException('IndentationError', "expected an indented block after 'while'");
      }
      const sub = parseBlock(lines, idx, lines[idx].indent);
      stmts.push({ kind: 'while', cond, body: sub.stmts });
      idx = sub.nextIdx;
      continue;
    }

    if (t === 'try:') {
      idx++;
      if (idx >= lines.length || lines[idx].indent <= expectedIndent) {
        throw new PyException('IndentationError', "expected an indented block after 'try'");
      }
      const trySub = parseBlock(lines, idx, lines[idx].indent);
      idx = trySub.nextIdx;
      const handlers: { errType?: string; varName?: string; body: Stmt[] }[] = [];
      let finallyBody: Stmt[] | undefined;
      while (idx < lines.length && lines[idx].indent === expectedIndent && lines[idx].text.startsWith('except')) {
        const header = splitTopLevelColon(lines[idx].text).slice(6).trim();
        let errType: string | undefined;
        let varName: string | undefined;
        if (header) {
          const asSplit = header.split(/\s+as\s+/);
          errType = asSplit[0].trim();
          varName = asSplit[1]?.trim();
        }
        idx++;
        if (idx >= lines.length || lines[idx].indent <= expectedIndent) {
          throw new PyException('IndentationError', "expected an indented block after 'except'");
        }
        const hSub = parseBlock(lines, idx, lines[idx].indent);
        handlers.push({ errType, varName, body: hSub.stmts });
        idx = hSub.nextIdx;
      }
      if (idx < lines.length && lines[idx].indent === expectedIndent && lines[idx].text === 'finally:') {
        idx++;
        if (idx >= lines.length || lines[idx].indent <= expectedIndent) {
          throw new PyException('IndentationError', "expected an indented block after 'finally'");
        }
        const fSub = parseBlock(lines, idx, lines[idx].indent);
        finallyBody = fSub.stmts;
        idx = fSub.nextIdx;
      }
      stmts.push({ kind: 'try', tryBody: trySub.stmts, handlers, finallyBody });
      continue;
    }

    const assign = findAssignOp(t);
    if (assign) {
      stmts.push({ kind: 'assign', targetStr: assign.target, op: assign.op, expr: parseExprStr(assign.rhs) });
      idx++;
      continue;
    }

    stmts.push({ kind: 'expr', expr: parseExprStr(t) });
    idx++;
  }

  return { stmts, nextIdx: idx };
}

class Env {
  vars = new Map<string, unknown>();
  parent?: Env;
  constructor(parent?: Env) {
    this.parent = parent;
  }
  get(name: string): unknown {
    if (this.vars.has(name)) return this.vars.get(name);
    if (this.parent) return this.parent.get(name);
    throw new PyException('NameError', `name '${name}' is not defined`);
  }
  set(name: string, val: unknown): void {
    this.vars.set(name, val);
  }
}

interface ExecCtx {
  steps: number;
  maxSteps: number;
  stdout: string[];
  tick: () => void;
}

function createBuiltinsEnv(ctx: ExecCtx): Env {
  const env = new Env();
  env.set('len', (args: unknown[]) => {
    if (args.length !== 1) throw new PyException('TypeError', 'len() takes exactly one argument');
    const a = args[0];
    if (typeof a === 'string' || Array.isArray(a)) return a.length;
    if (isPyTuple(a) || isPySet(a)) return a.items.length;
    if (isPyDict(a)) return a.size;
    if (isPyInstance(a)) {
      const m = a.cls.methods.get('__len__');
      if (m) return callCallable({ __pyBound: true, fn: m, self: a }, [], {}, ctx);
    }
    throw new PyException('TypeError', `object of type '${pyTypeName(a)}' has no len()`);
  });
  env.set('range', (args: unknown[]) => {
    let start = 0, stop = 0, step = 1;
    if (args.length === 1) stop = Number(args[0]);
    else if (args.length === 2) { start = Number(args[0]); stop = Number(args[1]); }
    else if (args.length === 3) { start = Number(args[0]); stop = Number(args[1]); step = Number(args[2]); }
    else throw new PyException('TypeError', 'range expected 1 to 3 arguments');
    if (step === 0) throw new PyException('ValueError', 'range() arg 3 must not be zero');
    const out: number[] = [];
    for (let i = start; step > 0 ? i < stop : i > stop; i += step) out.push(i);
    return out;
  });
  env.set('sum', (args: unknown[]) => {
    const items = toIterable(args[0]);
    let acc = args.length > 1 ? Number(args[1]) : 0;
    for (const x of items) acc += Number(x);
    return acc;
  });
  env.set('min', (args: unknown[]) => {
    const items = args.length === 1 ? toIterable(args[0]) : args;
    if (items.length === 0) throw new PyException('ValueError', 'min() arg is an empty sequence');
    return items.reduce((a, b) => ((b as number) < (a as number) ? b : a));
  });
  env.set('max', (args: unknown[]) => {
    const items = args.length === 1 ? toIterable(args[0]) : args;
    if (items.length === 0) throw new PyException('ValueError', 'max() arg is an empty sequence');
    return items.reduce((a, b) => ((b as number) > (a as number) ? b : a));
  });
  env.set('abs', (args: unknown[]) => Math.abs(Number(args[0])));
  env.set('round', (args: unknown[]) => {
    const n = Number(args[0]);
    const digits = args.length > 1 ? Number(args[1]) : 0;
    const f = 10 ** digits;
    return Math.round(n * f) / f;
  });
  env.set('sorted', (args: unknown[], kwargs: Record<string, unknown>) => {
    const items = [...toIterable(args[0])];
    const keyFn = kwargs.key;
    const rev = Boolean(kwargs.reverse);
    const keyed = items.map((x) => ({
      x,
      k: keyFn ? callCallable(keyFn, [x], {}, ctx) : x,
    }));
    keyed.sort((a, b) => {
      if ((a.k as number | string) < (b.k as number | string)) return rev ? 1 : -1;
      if ((a.k as number | string) > (b.k as number | string)) return rev ? -1 : 1;
      return 0;
    });
    return keyed.map((o) => o.x);
  });
  env.set('enumerate', (args: unknown[], kwargs: Record<string, unknown>) => {
    const start = kwargs.start !== undefined ? Number(kwargs.start) : args.length > 1 ? Number(args[1]) : 0;
    return toIterable(args[0]).map((x, idx) => makeTuple([start + idx, x]));
  });
  env.set('zip', (args: unknown[]) => {
    const iters = args.map(toIterable);
    const n = iters.length === 0 ? 0 : Math.min(...iters.map((it) => it.length));
    const out: PyTuple[] = [];
    for (let i = 0; i < n; i++) out.push(makeTuple(iters.map((it) => it[i])));
    return out;
  });
  env.set('any', (args: unknown[]) => toIterable(args[0]).some(isTruthy));
  env.set('all', (args: unknown[]) => toIterable(args[0]).every(isTruthy));
  env.set('int', (args: unknown[]) => {
    const v = args[0];
    if (typeof v === 'number') return Math.trunc(v);
    if (typeof v === 'boolean') return v ? 1 : 0;
    if (typeof v === 'string') {
      const s = v.trim();
      if (!/^[+-]?\d+$/.test(s)) throw new PyException('ValueError', `invalid literal for int(): '${v}'`);
      return parseInt(s, 10);
    }
    throw new PyException('TypeError', `int() argument invalid: '${pyTypeName(v)}'`);
  });
  env.set('float', (args: unknown[]) => {
    const v = args[0];
    const n = Number(v);
    if (Number.isNaN(n)) throw new PyException('ValueError', `could not convert string to float: '${String(v)}'`);
    return n;
  });
  env.set('str', (args: unknown[]) => {
    const v = args[0];
    return typeof v === 'string' ? v : formatPyValue(v).replace(/^"|"$/g, '');
  });
  env.set('bool', (args: unknown[]) => isTruthy(args[0]));
  env.set('list', (args: unknown[]) => (args.length === 0 ? [] : [...toIterable(args[0])]));
  env.set('tuple', (args: unknown[]) => (args.length === 0 ? makeTuple([]) : makeTuple(toIterable(args[0]))));
  env.set('set', (args: unknown[]) => (args.length === 0 ? makeSet([]) : makeSet(toIterable(args[0]))));
  env.set('dict', () => new Map<string, unknown>());
  env.set('print', (args: unknown[]) => {
    ctx.stdout.push(args.map((a) => (typeof a === 'string' ? a : formatPyValue(a))).join(' '));
    return null;
  });
  env.set('isinstance', (args: unknown[]) => {
    const [obj, tp] = args;
    const targetName = isPyClass(tp) ? tp.name : typeof tp === 'function' ? ((tp as { __pyBuiltinName?: string }).__pyBuiltinName ?? '') : '';
    if (targetName === 'int') return typeof obj === 'number' && Number.isInteger(obj);
    if (targetName === 'float') return typeof obj === 'number';
    if (targetName === 'str') return typeof obj === 'string';
    if (targetName === 'list') return Array.isArray(obj);
    if (targetName === 'dict') return isPyDict(obj);
    if (targetName === 'tuple') return isPyTuple(obj);
    if (targetName === 'set') return isPySet(obj);
    if (isPyInstance(obj)) return obj.cls.name === targetName;
    return false;
  });
  for (const bName of ['int', 'float', 'str', 'list', 'dict', 'tuple', 'set'] as const) {
    const fn = env.get(bName) as { __pyBuiltinName?: string };
    fn.__pyBuiltinName = bName;
  }
  return env;
}

function getAttrValue(obj: unknown, name: string, ctx: ExecCtx): unknown {
  if (isPyInstance(obj)) {
    if (obj.attrs.has(name)) return obj.attrs.get(name);
    const m = obj.cls.methods.get(name);
    if (m) return { __pyBound: true, fn: m, self: obj } as PyBoundMethod;
    throw new PyException('AttributeError', `'${obj.cls.name}' object has no attribute '${name}'`);
  }
  if (typeof obj === 'string') {
    const fn = (args: unknown[]) => {
      if (name === 'strip') return obj.trim();
      if (name === 'lower') return obj.toLowerCase();
      if (name === 'upper') return obj.toUpperCase();
      if (name === 'isdigit') return obj.length > 0 && /^\d+$/.test(obj);
      if (name === 'isascii') return /^[\x00-\x7F]*$/.test(obj);
      if (name === 'startswith') return obj.startsWith(String(args[0]));
      if (name === 'endswith') return obj.endsWith(String(args[0]));
      if (name === 'find') return obj.indexOf(String(args[0]));
      if (name === 'replace') return obj.split(String(args[0])).join(String(args[1]));
      if (name === 'split') {
        if (args.length === 0) return obj.trim() ? obj.trim().split(/\s+/) : [];
        return obj.split(String(args[0]));
      }
      if (name === 'join') return toIterable(args[0]).map((x) => String(x)).join(obj);
      throw new PyException('AttributeError', `'str' object has no attribute '${name}'`);
    };
    return { __pyBound: true, fn } as PyBoundMethod;
  }
  if (Array.isArray(obj)) {
    const fn = (args: unknown[], kwargs: Record<string, unknown>) => {
      if (name === 'append') { obj.push(args[0]); return null; }
      if (name === 'extend') { obj.push(...toIterable(args[0])); return null; }
      if (name === 'pop') {
        if (obj.length === 0) throw new PyException('IndexError', 'pop from empty list');
        if (args.length === 0) return obj.pop() ?? null;
        const idx = Number(args[0]) < 0 ? obj.length + Number(args[0]) : Number(args[0]);
        if (idx < 0 || idx >= obj.length) throw new PyException('IndexError', 'pop index out of range');
        return obj.splice(idx, 1)[0];
      }
      if (name === 'insert') { obj.splice(Number(args[0]), 0, args[1]); return null; }
      if (name === 'sort') {
        const rev = Boolean(kwargs.reverse);
        obj.sort((a, b) => (a < b ? (rev ? 1 : -1) : a > b ? (rev ? -1 : 1) : 0));
        return null;
      }
      if (name === 'copy') return [...obj];
      if (name === 'count') return obj.filter((x) => pyValuesEqual(x, args[0])).length;
      throw new PyException('AttributeError', `'list' object has no attribute '${name}'`);
    };
    return { __pyBound: true, fn } as PyBoundMethod;
  }
  if (isPyDict(obj)) {
    const fn = (args: unknown[]) => {
      if (name === 'get') {
        const dk = dictKey(args[0]);
        return obj.has(dk) ? obj.get(dk) : (args[1] ?? null);
      }
      if (name === 'keys') return Array.from(obj.keys()).map(unboxDictKey);
      if (name === 'values') return Array.from(obj.values());
      if (name === 'items') return Array.from(obj.entries()).map(([k, v]) => makeTuple([unboxDictKey(k), v]));
      if (name === 'pop') {
        const dk = dictKey(args[0]);
        if (!obj.has(dk)) {
          if (args.length > 1) return args[1];
          throw new PyException('KeyError', String(args[0]));
        }
        const val = obj.get(dk);
        obj.delete(dk);
        return val;
      }
      if (name === 'setdefault') {
        const dk = dictKey(args[0]);
        if (!obj.has(dk)) obj.set(dk, args[1] ?? null);
        return obj.get(dk);
      }
      if (name === 'copy') return new Map(obj);
      throw new PyException('AttributeError', `'dict' object has no attribute '${name}'`);
    };
    return { __pyBound: true, fn } as PyBoundMethod;
  }
  if (isPySet(obj)) {
    const fn = (args: unknown[]) => {
      if (name === 'add') {
        if (!obj.items.some((x) => pyValuesEqual(x, args[0]))) obj.items.push(args[0]);
        return null;
      }
      if (name === 'copy') return makeSet(obj.items);
      throw new PyException('AttributeError', `'set' object has no attribute '${name}'`);
    };
    return { __pyBound: true, fn } as PyBoundMethod;
  }
  void ctx;
  throw new PyException('AttributeError', `'${pyTypeName(obj)}' object has no attribute '${name}'`);
}

function callCallable(
  callee: unknown,
  args: unknown[],
  kwargs: Record<string, unknown>,
  ctx: ExecCtx
): unknown {
  ctx.tick();
  if (isPyBound(callee)) {
    if (typeof callee.fn === 'function') return callee.fn(args, kwargs, ctx);
    const fn = callee.fn;
    return callPyFunction(fn, callee.self ? [callee.self, ...args] : args, kwargs, ctx);
  }
  if (isPyFn(callee)) {
    return callPyFunction(callee, args, kwargs, ctx);
  }
  if (isPyClass(callee)) {
    const inst: PyInstance = { __pyInstance: true, cls: callee, attrs: new Map() };
    const init = callee.methods.get('__init__');
    if (init) callPyFunction(init, [inst, ...args], kwargs, ctx);
    return inst;
  }
  if (typeof callee === 'function') {
    return callee(args, kwargs, ctx);
  }
  throw new PyException('TypeError', `'${pyTypeName(callee)}' object is not callable`);
}

function callPyFunction(
  fn: PyFunction,
  args: unknown[],
  kwargs: Record<string, unknown>,
  ctx: ExecCtx
): unknown {
  const localEnv = new Env(fn.closure);
  let argIdx = 0;
  for (const p of fn.params) {
    if (p.isVarArgs) {
      localEnv.set(p.name, makeTuple(args.slice(argIdx)));
      argIdx = args.length;
    } else if (argIdx < args.length) {
      localEnv.set(p.name, args[argIdx++]);
    } else if (p.name in kwargs) {
      localEnv.set(p.name, kwargs[p.name]);
    } else if (p.defaultExpr) {
      localEnv.set(p.name, evalExpr(p.defaultExpr, fn.closure, ctx));
    } else {
      throw new PyException('TypeError', `${fn.name}() missing required argument: '${p.name}'`);
    }
  }
  try {
    execBlock(fn.body, localEnv, ctx);
  } catch (sig) {
    if (sig instanceof ReturnSignal) return sig.value;
    throw sig;
  }
  return null;
}

function applyBinOp(op: string, a: unknown, b: unknown): unknown {
  if (op === '+') {
    if (typeof a === 'number' && typeof b === 'number') return a + b;
    if (typeof a === 'string' && typeof b === 'string') return a + b;
    if (Array.isArray(a) && Array.isArray(b)) return [...a, ...b];
    if (isPyTuple(a) && isPyTuple(b)) return makeTuple([...a.items, ...b.items]);
  }
  if (op === '-') {
    if (typeof a === 'number' && typeof b === 'number') return a - b;
    if (isPySet(a) && isPySet(b)) return makeSet(a.items.filter((x) => !b.items.some((y) => pyValuesEqual(x, y))));
  }
  if (op === '*') {
    if (typeof a === 'number' && typeof b === 'number') return a * b;
    if (typeof a === 'string' && typeof b === 'number') return a.repeat(Math.max(0, b));
    if (Array.isArray(a) && typeof b === 'number') {
      const out: unknown[] = [];
      for (let i = 0; i < b; i++) out.push(...a);
      return out;
    }
  }
  if (op === '/') {
    if (Number(b) === 0) throw new PyException('ZeroDivisionError', 'division by zero');
    return Number(a) / Number(b);
  }
  if (op === '//') {
    if (Number(b) === 0) throw new PyException('ZeroDivisionError', 'integer division or modulo by zero');
    return Math.floor(Number(a) / Number(b));
  }
  if (op === '%') {
    if (Number(b) === 0) throw new PyException('ZeroDivisionError', 'integer modulo by zero');
    const n = Number(a), d = Number(b);
    return ((n % d) + d) % d;
  }
  if (op === '**') return Number(a) ** Number(b);
  if (op === '|') {
    if (isPySet(a) && isPySet(b)) return makeSet([...a.items, ...b.items]);
  }
  if (op === '&') {
    if (isPySet(a) && isPySet(b)) return makeSet(a.items.filter((x) => b.items.some((y) => pyValuesEqual(x, y))));
  }
  throw new PyException('TypeError', `unsupported operand type(s) for ${op}: '${pyTypeName(a)}' and '${pyTypeName(b)}'`);
}

function evalSubscript(obj: unknown, idx: unknown, ctx: ExecCtx): unknown {
  if (isPyInstance(obj)) {
    const m = obj.cls.methods.get('__getitem__');
    if (m) return callCallable({ __pyBound: true, fn: m, self: obj }, [idx], {}, ctx);
  }
  if (isPyDict(obj)) {
    const dk = dictKey(idx);
    if (!obj.has(dk)) throw new PyException('KeyError', String(idx));
    return obj.get(dk);
  }
  const items = typeof obj === 'string' ? Array.from(obj) : Array.isArray(obj) ? obj : isPyTuple(obj) ? obj.items : null;
  if (!items) throw new PyException('TypeError', `'${pyTypeName(obj)}' object is not subscriptable`);
  let i = Number(idx);
  if (!Number.isInteger(i)) throw new PyException('TypeError', 'indices must be integers');
  if (i < 0) i += items.length;
  if (i < 0 || i >= items.length) throw new PyException('IndexError', 'index out of range');
  return items[i];
}

function evalSlice(obj: unknown, startV: unknown, stopV: unknown, stepV: unknown): unknown {
  const step = stepV === undefined || stepV === null ? 1 : Number(stepV);
  if (step === 0) throw new PyException('ValueError', 'slice step cannot be zero');
  const seq = typeof obj === 'string' ? Array.from(obj) : Array.isArray(obj) ? obj : isPyTuple(obj) ? obj.items : null;
  if (!seq) throw new PyException('TypeError', `'${pyTypeName(obj)}' object is not sliceable`);
  const len = seq.length;
  let start = startV === undefined || startV === null ? (step > 0 ? 0 : len - 1) : Number(startV);
  let stop = stopV === undefined || stopV === null ? (step > 0 ? len : -1) : Number(stopV);
  if (startV !== undefined && startV !== null && start < 0) start = Math.max(step > 0 ? 0 : -1, len + start);
  if (stopV !== undefined && stopV !== null && stop < 0) stop = Math.max(step > 0 ? 0 : -1, len + stop);
  if (step > 0) {
    start = Math.max(0, Math.min(start, len));
    stop = Math.max(0, Math.min(stop, len));
  } else {
    start = Math.min(len - 1, start);
    stop = Math.max(-1, Math.min(stop, len - 1));
  }
  const out: unknown[] = [];
  for (let i = start; step > 0 ? i < stop : i > stop; i += step) out.push(seq[i]);
  if (typeof obj === 'string') return out.join('');
  if (isPyTuple(obj)) return makeTuple(out);
  return out;
}

function evalExpr(expr: Expr, env: Env, ctx: ExecCtx): unknown {
  ctx.tick();
  switch (expr.type) {
    case 'lit':
      return expr.value;
    case 'fstr': {
      return expr.template.replace(/\{([^{}]+)\}/g, (_, inner: string) => {
        const val = evalExpr(parseExprStr(inner.trim()), env, ctx);
        return typeof val === 'string' ? val : formatPyValue(val).replace(/^"|"$/g, '');
      });
    }
    case 'var':
      return env.get(expr.name);
    case 'list':
      return expr.items.map((x) => evalExpr(x, env, ctx));
    case 'tuple':
      return makeTuple(expr.items.map((x) => evalExpr(x, env, ctx)));
    case 'set':
      return makeSet(expr.items.map((x) => evalExpr(x, env, ctx)));
    case 'dict': {
      const m = new Map<string, unknown>();
      for (const e of expr.entries) {
        m.set(dictKey(evalExpr(e.key, env, ctx)), evalExpr(e.val, env, ctx));
      }
      return m;
    }
    case 'listComp': {
      const seq = toIterable(evalExpr(expr.iter, env, ctx));
      const out: unknown[] = [];
      for (const item of seq) {
        const sub = new Env(env);
        bindTargets(expr.target, item, sub);
        if (!expr.cond || isTruthy(evalExpr(expr.cond, sub, ctx))) {
          out.push(evalExpr(expr.expr, sub, ctx));
        }
      }
      return out;
    }
    case 'dictComp': {
      const seq = toIterable(evalExpr(expr.iter, env, ctx));
      const out = new Map<string, unknown>();
      for (const item of seq) {
        const sub = new Env(env);
        bindTargets(expr.target, item, sub);
        if (!expr.cond || isTruthy(evalExpr(expr.cond, sub, ctx))) {
          out.set(dictKey(evalExpr(expr.keyExpr, sub, ctx)), evalExpr(expr.valExpr, sub, ctx));
        }
      }
      return out;
    }
    case 'unary': {
      const v = evalExpr(expr.arg, env, ctx);
      if (expr.op === 'not') return !isTruthy(v);
      if (expr.op === '-') return -Number(v);
      return +Number(v);
    }
    case 'bin': {
      if (expr.op === 'and') {
        const l = evalExpr(expr.left, env, ctx);
        return isTruthy(l) ? evalExpr(expr.right, env, ctx) : l;
      }
      if (expr.op === 'or') {
        const l = evalExpr(expr.left, env, ctx);
        return isTruthy(l) ? l : evalExpr(expr.right, env, ctx);
      }
      return applyBinOp(expr.op, evalExpr(expr.left, env, ctx), evalExpr(expr.right, env, ctx));
    }
    case 'compare': {
      let prev = evalExpr(expr.args[0], env, ctx);
      for (let i = 0; i < expr.ops.length; i++) {
        const right = evalExpr(expr.args[i + 1], env, ctx);
        const op = expr.ops[i];
        let ok = false;
        if (op === '==') ok = pyValuesEqual(prev, right);
        else if (op === '!=') ok = !pyValuesEqual(prev, right);
        else if (op === '<') ok = (prev as number | string) < (right as number | string);
        else if (op === '<=') ok = (prev as number | string) <= (right as number | string);
        else if (op === '>') ok = (prev as number | string) > (right as number | string);
        else if (op === '>=') ok = (prev as number | string) >= (right as number | string);
        else if (op === 'is') ok = prev === right;
        else if (op === 'is not') ok = prev !== right;
        else if (op === 'in' || op === 'not in') {
          let found = false;
          if (typeof right === 'string' && typeof prev === 'string') found = right.includes(prev);
          else if (isPyDict(right)) found = right.has(dictKey(prev));
          else found = toIterable(right).some((x) => pyValuesEqual(x, prev));
          ok = op === 'in' ? found : !found;
        }
        if (!ok) return false;
        prev = right;
      }
      return true;
    }
    case 'ternary':
      return isTruthy(evalExpr(expr.test, env, ctx))
        ? evalExpr(expr.yes, env, ctx)
        : evalExpr(expr.no, env, ctx);
    case 'lambda':
      return {
        __pyFn: true,
        name: '<lambda>',
        params: expr.params.map((name) => ({ name })),
        body: [{ kind: 'return', expr: expr.body }],
        closure: env,
      } as PyFunction;
    case 'attr':
      return getAttrValue(evalExpr(expr.obj, env, ctx), expr.name, ctx);
    case 'sub':
      return evalSubscript(evalExpr(expr.obj, env, ctx), evalExpr(expr.index, env, ctx), ctx);
    case 'slice':
      return evalSlice(
        evalExpr(expr.obj, env, ctx),
        expr.start ? evalExpr(expr.start, env, ctx) : undefined,
        expr.stop ? evalExpr(expr.stop, env, ctx) : undefined,
        expr.step ? evalExpr(expr.step, env, ctx) : undefined
      );
    case 'call': {
      const fn = evalExpr(expr.fn, env, ctx);
      const args = expr.args.map((a) => evalExpr(a, env, ctx));
      const kwargs: Record<string, unknown> = {};
      for (const kw of expr.kwargs) kwargs[kw.name] = evalExpr(kw.val, env, ctx);
      return callCallable(fn, args, kwargs, ctx);
    }
  }
}

function bindTargets(targets: string[], val: unknown, env: Env): void {
  if (targets.length === 1) {
    env.set(targets[0], val);
    return;
  }
  const seq = toIterable(val);
  if (seq.length !== targets.length) {
    throw new PyException('ValueError', `not enough values to unpack (expected ${targets.length}, got ${seq.length})`);
  }
  targets.forEach((name, i) => env.set(name, seq[i]));
}

function execAssign(targetStr: string, op: string, rhsExpr: Expr, env: Env, ctx: ExecCtx): void {
  const rhs = evalExpr(rhsExpr, env, ctx);
  const lhs = parseExprStr(targetStr);

  if (op !== '=') {
    const binOp = op.slice(0, -1);
    const curVal = evalExpr(lhs, env, ctx);
    const nextVal = applyBinOp(binOp, curVal, rhs);
    assignEvaluatedTarget(lhs, nextVal, env, ctx);
    return;
  }
  assignEvaluatedTarget(lhs, rhs, env, ctx);
}

function assignEvaluatedTarget(lhs: Expr, val: unknown, env: Env, ctx: ExecCtx): void {
  if (lhs.type === 'var') {
    env.set(lhs.name, val);
    return;
  }
  if (lhs.type === 'tuple') {
    const seq = toIterable(val);
    if (seq.length !== lhs.items.length) {
      throw new PyException('ValueError', `cannot unpack ${seq.length} values into ${lhs.items.length}`);
    }
    lhs.items.forEach((item, i) => assignEvaluatedTarget(item, seq[i], env, ctx));
    return;
  }
  if (lhs.type === 'attr') {
    const obj = evalExpr(lhs.obj, env, ctx);
    if (isPyInstance(obj)) {
      obj.attrs.set(lhs.name, val);
      return;
    }
    throw new PyException('AttributeError', `'${pyTypeName(obj)}' object has no writable attribute '${lhs.name}'`);
  }
  if (lhs.type === 'sub') {
    const obj = evalExpr(lhs.obj, env, ctx);
    const idx = evalExpr(lhs.index, env, ctx);
    if (isPyDict(obj)) {
      obj.set(dictKey(idx), val);
      return;
    }
    if (Array.isArray(obj)) {
      let i = Number(idx);
      if (i < 0) i += obj.length;
      if (i < 0 || i >= obj.length) throw new PyException('IndexError', 'list assignment index out of range');
      obj[i] = val;
      return;
    }
    throw new PyException('TypeError', `'${pyTypeName(obj)}' object does not support item assignment`);
  }
  throw new PyException('SyntaxError', 'cannot assign to expression');
}

function execBlock(stmts: Stmt[], env: Env, ctx: ExecCtx): void {
  for (const st of stmts) {
    ctx.tick();
    switch (st.kind) {
      case 'pass':
        break;
      case 'break':
        throw new BreakSignal();
      case 'continue':
        throw new ContinueSignal();
      case 'return':
        throw new ReturnSignal(st.expr ? evalExpr(st.expr, env, ctx) : null);
      case 'raise': {
        const msg = st.msgExpr ? String(evalExpr(st.msgExpr, env, ctx)) : '';
        throw new PyException(st.errType, msg);
      }
      case 'expr':
        evalExpr(st.expr, env, ctx);
        break;
      case 'assign':
        execAssign(st.targetStr, st.op, st.expr, env, ctx);
        break;
      case 'def':
        env.set(st.name, { __pyFn: true, name: st.name, params: st.params, body: st.body, closure: env } as PyFunction);
        break;
      case 'class': {
        const clsEnv = new Env(env);
        execBlock(st.body, clsEnv, ctx);
        const methods = new Map<string, PyFunction>();
        for (const [k, v] of clsEnv.vars.entries()) {
          if (isPyFn(v)) methods.set(k, v);
        }
        env.set(st.name, { __pyClass: true, name: st.name, methods } as PyClass);
        break;
      }
      case 'if':
        for (const br of st.branches) {
          if (!br.cond || isTruthy(evalExpr(br.cond, env, ctx))) {
            execBlock(br.body, env, ctx);
            break;
          }
        }
        break;
      case 'for': {
        const items = toIterable(evalExpr(st.iter, env, ctx));
        for (const item of items) {
          bindTargets(st.targets, item, env);
          try {
            execBlock(st.body, env, ctx);
          } catch (sig) {
            if (sig instanceof ContinueSignal) continue;
            if (sig instanceof BreakSignal) break;
            throw sig;
          }
        }
        break;
      }
      case 'while':
        while (isTruthy(evalExpr(st.cond, env, ctx))) {
          try {
            execBlock(st.body, env, ctx);
          } catch (sig) {
            if (sig instanceof ContinueSignal) continue;
            if (sig instanceof BreakSignal) break;
            throw sig;
          }
        }
        break;
      case 'try': {
        try {
          execBlock(st.tryBody, env, ctx);
        } catch (err) {
          if (err instanceof BreakSignal || err instanceof ContinueSignal || err instanceof ReturnSignal) {
            if (st.finallyBody) execBlock(st.finallyBody, env, ctx);
            throw err;
          }
          if (err instanceof PyException) {
            let handled = false;
            for (const h of st.handlers) {
              if (!h.errType || h.errType === 'Exception' || h.errType === err.pyType) {
                if (h.varName) env.set(h.varName, err.message);
                execBlock(h.body, env, ctx);
                handled = true;
                break;
              }
            }
            if (!handled) {
              if (st.finallyBody) execBlock(st.finallyBody, env, ctx);
              throw err;
            }
          } else {
            throw err;
          }
        }
        if (st.finallyBody) execBlock(st.finallyBody, env, ctx);
        break;
      }
    }
  }
}

export function runCodePracticeTests(
  userCode: string,
  testCases: CodePracticeTestCase[]
): CodePracticeRunSummary {
  let programStmts: Stmt[];
  try {
    const logical = toLogicalLines(userCode);
    programStmts = parseBlock(logical, 0, 0).stmts;
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    return {
      passedCount: 0,
      totalCount: testCases.length,
      allPassed: false,
      compileError: msg,
      results: testCases.map((tc) => ({
        label: tc.label,
        callCode: tc.callCode,
        passed: false,
        expectedText: tc.expectedError ?? formatPyValue(tc.expected),
        actualText: msg,
        stdout: '',
        error: msg,
      })),
    };
  }

  const results: CodePracticeCaseResult[] = [];

  for (const tc of testCases) {
    const ctx: ExecCtx = {
      steps: 0,
      maxSteps: 20000,
      stdout: [],
      tick() {
        this.steps++;
        if (this.steps > this.maxSteps) {
          throw new PyException('TimeoutError', 'Vòng lặp vượt quá 20.000 bước thực thi');
        }
      },
    };
    const env = createBuiltinsEnv(ctx);
    const expectedText = tc.expectedError
      ? `Lỗi ${tc.expectedError}`
      : formatPyValue(tc.expected);

    try {
      if (tc.setupCode) {
        const setupStmts = parseBlock(toLogicalLines(tc.setupCode), 0, 0).stmts;
        execBlock(setupStmts, env, ctx);
      }
      execBlock(programStmts, env, ctx);
      const callLogical = toLogicalLines(tc.callCode);
      const callStmts = parseBlock(callLogical, 0, 0).stmts;
      let actual: unknown = null;
      for (let i = 0; i < callStmts.length; i++) {
        const st = callStmts[i];
        if (i === callStmts.length - 1 && st.kind === 'expr') {
          actual = evalExpr(st.expr, env, ctx);
        } else {
          execBlock([st], env, ctx);
        }
      }
      if (tc.expectedError) {
        results.push({
          label: tc.label,
          callCode: tc.callCode,
          passed: false,
          expectedText,
          actualText: formatPyValue(actual),
          stdout: ctx.stdout.join('\n'),
          error: `Kỳ vọng phát sinh ${tc.expectedError} nhưng code lại trả về ${formatPyValue(actual)}`,
        });
      } else {
        const passed = pyValuesEqual(actual, tc.expected);
        results.push({
          label: tc.label,
          callCode: tc.callCode,
          passed,
          expectedText,
          actualText: formatPyValue(actual),
          stdout: ctx.stdout.join('\n'),
        });
      }
    } catch (err) {
      if (err instanceof PyException && tc.expectedError && err.pyType === tc.expectedError) {
        results.push({
          label: tc.label,
          callCode: tc.callCode,
          passed: true,
          expectedText,
          actualText: `Lỗi ${err.pyType}`,
          stdout: ctx.stdout.join('\n'),
        });
      } else {
        const msg = err instanceof Error ? err.message : String(err);
        results.push({
          label: tc.label,
          callCode: tc.callCode,
          passed: false,
          expectedText,
          actualText: msg,
          stdout: ctx.stdout.join('\n'),
          error: msg,
        });
      }
    }
  }

  const passedCount = results.filter((r) => r.passed).length;
  return {
    passedCount,
    totalCount: results.length,
    allPassed: passedCount === results.length && results.length > 0,
    results,
  };
}
