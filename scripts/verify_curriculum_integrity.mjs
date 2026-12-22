import fs from 'node:fs';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import esbuild from 'esbuild';

const ROOT = process.cwd();
const TMP_OUT = path.join(ROOT, '.tmp_verify_integrity.mjs');

function parseArgs(argv) {
  const opts = {
    stages: null,
    requireTierStages: new Set(),
    requireCleanStages: new Set(),
    requireAssessesStages: new Set(),
    skipPython: false,
    pyStages: new Set([0]),
  };
  for (const arg of argv) {
    if (arg === '--skip-python') {
      opts.skipPython = true;
    } else if (arg.startsWith('--stages=')) {
      opts.stages = new Set(arg.slice('--stages='.length).split(',').filter(Boolean).map(Number));
    } else if (arg.startsWith('--require-tier-stages=')) {
      opts.requireTierStages = new Set(
        arg.slice('--require-tier-stages='.length).split(',').filter(Boolean).map(Number)
      );
    } else if (arg.startsWith('--require-clean-stages=')) {
      opts.requireCleanStages = new Set(
        arg.slice('--require-clean-stages='.length).split(',').filter(Boolean).map(Number)
      );
    } else if (arg.startsWith('--require-assesses-stages=')) {
      opts.requireAssessesStages = new Set(
        arg.slice('--require-assesses-stages='.length).split(',').filter(Boolean).map(Number)
      );
    } else if (arg.startsWith('--py-stages=')) {
      const val = arg.slice('--py-stages='.length);
      opts.pyStages = val === 'all' ? 'all' : new Set(val.split(',').filter(Boolean).map(Number));
    }
  }
  return opts;
}

async function loadModules() {
  const entryCode = `
    export { ALL_STAGE_BUNDLES, STAGE_FLASHCARDS, STAGE_MCQS, STAGE_FILL_BLANKS, STAGE_REORDERS, STAGE_CODE_PRACTICES, STAGE_WALKTHROUGHS, STAGE_WALKTHROUGHS_WITH_GROUP } from './src/data/curriculum/stages/index.ts';
    export { generateParameterizedRoundMcqs } from './src/data/curriculum/parameterizedGenerators.ts';
    export { ANNOTATED_NOTEBOOKS } from './src/data/annotatedNotebooks.ts';
    export { buildRoadmapStages } from './src/lib/roadmap.ts';
  `;
  await esbuild.build({
    stdin: {
      contents: entryCode,
      resolveDir: ROOT,
      loader: 'ts',
    },
    bundle: true,
    platform: 'node',
    format: 'esm',
    outfile: TMP_OUT,
    logLevel: 'silent',
  });
  return import(`${pathToFileURL(TMP_OUT).href}?t=${Date.now()}`);
}

function checkDuplicateIds(mod) {
  const errors = [];
  const checkList = (label, items) => {
    const seen = new Set();
    for (const item of items) {
      if (seen.has(item.id)) {
        errors.push(`[DUPLICATE_ID] ${label}: trùng id "${item.id}"`);
      }
      seen.add(item.id);
    }
  };
  checkList('flashcard', mod.STAGE_FLASHCARDS);
  checkList('mcq', mod.STAGE_MCQS);
  checkList('fill_blank', mod.STAGE_FILL_BLANKS);
  checkList('reorder', mod.STAGE_REORDERS);
  checkList('code_practice', mod.STAGE_CODE_PRACTICES);
  checkList('walkthrough', mod.STAGE_WALKTHROUGHS);

  for (const bundle of mod.ALL_STAGE_BUNDLES) {
    const unitCodesByGroup = new Map();
    for (const card of bundle.cards) {
      if (!card.unitCode) continue;
      const grp = card.lessonGroup ?? '';
      if (!unitCodesByGroup.has(grp)) unitCodesByGroup.set(grp, new Set());
      const set = unitCodesByGroup.get(grp);
      if (set.has(card.unitCode)) {
        errors.push(`[DUPLICATE_UNIT_CODE] Stage ${bundle.stageOrder} (${grp}): trùng unitCode "${card.unitCode}" ở thẻ ${card.id}`);
      }
      set.add(card.unitCode);
    }
  }
  return errors;
}

function checkBrokenReferences(mod, opts) {
  const errors = [];
  const cardMap = new Map(mod.STAGE_FLASHCARDS.map((c) => [c.id, c]));
  const wtIds = new Set(mod.STAGE_WALKTHROUGHS.map((w) => w.id));
  const bundleByStage = new Map(mod.ALL_STAGE_BUNDLES.map((b) => [b.stageOrder, b]));

  for (const bundle of mod.ALL_STAGE_BUNDLES) {
    const allQuestions = [
      ...bundle.mcqs.map((q) => ['mcq', q]),
      ...bundle.fillBlanks.map((q) => ['fb', q]),
      ...bundle.reorders.map((q) => ['ro', q]),
      ...(bundle.codePractices ?? []).map((q) => ['cp', q]),
    ];
    for (const [kind, q] of allQuestions) {
      for (const pid of q.prerequisites ?? []) {
        if (!cardMap.has(pid)) {
          errors.push(`[BROKEN_PREREQ] Stage ${bundle.stageOrder} ${kind}:${q.id} -> "${pid}"`);
        }
      }
      for (const aid of q.assesses ?? []) {
        if (!cardMap.has(aid)) {
          errors.push(`[BROKEN_ASSESSES] Stage ${bundle.stageOrder} ${kind}:${q.id} -> "${aid}"`);
        }
      }
    }

    for (const card of bundle.cards) {
      for (const rw of card.realWorldRefs ?? []) {
        const nb = mod.ANNOTATED_NOTEBOOKS[rw.nbId];
        if (!nb) {
          errors.push(`[BROKEN_RW_NB] Card ${card.id} -> unknown nbId "${rw.nbId}"`);
          continue;
        }
        for (const cellNum of rw.cells) {
          const exists = nb.data.cells.some((c) => c.cell === cellNum);
          if (!exists) {
            errors.push(`[BROKEN_RW_CELL] Card ${card.id} -> ${rw.nbId} cell #${cellNum} không tồn tại`);
          }
        }
      }
    }

    if (opts.requireCleanStages.has(bundle.stageOrder)) {
      const rawNbRe = /(`(?:us|income|urbansound8k|urbansound8k_cnn|income_prediction)`|\b(?:us|income)\s+C\d+|\bincome_prediction\b|\burbansound8k_cnn\b)/;
      for (const card of bundle.cards) {
        if (card.realWorldLink && rawNbRe.test(card.realWorldLink)) {
          errors.push(`[RAW_NB_REF] Card ${card.id}.realWorldLink vẫn chứa mã notebook thô: ${card.realWorldLink}`);
        }
        if (card.beginnerGotcha && rawNbRe.test(card.beginnerGotcha)) {
          errors.push(`[RAW_NB_REF] Card ${card.id}.beginnerGotcha vẫn chứa mã notebook thô`);
        }
      }
      for (const [kind, q] of allQuestions) {
        if (rawNbRe.test(q.prompt) || rawNbRe.test(q.explanation)) {
          errors.push(`[RAW_NB_REF] ${kind}:${q.id} vẫn chứa mã notebook thô`);
        }
      }
    }
  }

  for (const entry of mod.STAGE_WALKTHROUGHS_WITH_GROUP) {
    const wt = entry.walkthrough;
    if (!wtIds.has(wt.id)) {
      errors.push(`[BROKEN_WT_PLACEMENT] walkthroughId "${wt.id}" không tồn tại`);
    }
    const bundle = bundleByStage.get(entry.stageOrder);
    if (!bundle) {
      errors.push(`[BROKEN_WT_STAGE] ${wt.id} -> stageOrder ${entry.stageOrder}`);
    } else if (!bundle.lessons.some((l) => l.groupCode === entry.lessonGroup)) {
      errors.push(`[BROKEN_WT_GROUP] ${wt.id} -> lessonGroup "${entry.lessonGroup}" không có trong Stage ${entry.stageOrder}`);
    }
    for (const pid of wt.prerequisites ?? []) {
      if (!cardMap.has(pid)) {
        errors.push(`[BROKEN_WT_PREREQ] ${wt.id} -> "${pid}"`);
      }
    }
    for (const aid of wt.assesses ?? []) {
      if (!cardMap.has(aid)) {
        errors.push(`[BROKEN_WT_ASSESSES] ${wt.id} -> "${aid}"`);
      }
    }
  }

  for (let round = 0; round < 6; round++) {
    const paramMcqs = mod.generateParameterizedRoundMcqs(round);
    for (const q of paramMcqs) {
      for (const pid of q.prerequisites ?? []) {
        if (!cardMap.has(pid)) {
          errors.push(`[BROKEN_PARAM_PREREQ] round=${round} ${q.id} -> "${pid}"`);
        }
      }
      for (const aid of q.assesses ?? []) {
        if (!cardMap.has(aid)) {
          errors.push(`[BROKEN_PARAM_ASSESSES] round=${round} ${q.id} -> "${aid}"`);
        }
      }
    }
  }

  const conceptVisualPath = path.join(ROOT, 'src/components/ConceptVisual.tsx');
  if (fs.existsSync(conceptVisualPath)) {
    const src = fs.readFileSync(conceptVisualPath, 'utf8');
    const matches = src.matchAll(/['"](u-\d+-[\da-z-]+)['"]/g);
    const checked = new Set();
    for (const m of matches) {
      const cid = m[1];
      if (checked.has(cid)) continue;
      checked.add(cid);
      if (!cardMap.has(cid)) {
        errors.push(`[BROKEN_CONCEPT_VISUAL] ConceptVisual.tsx tham chiếu "${cid}" không tồn tại`);
      }
    }
  }

  return errors;
}

function checkRoadmapAndTiers(mod, opts) {
  const errors = [];
  const cardMap = new Map(mod.STAGE_FLASHCARDS.map((c) => [c.id, c]));

  for (const stageOrder of opts.requireTierStages) {
    const bundle = mod.ALL_STAGE_BUNDLES.find((b) => b.stageOrder === stageOrder);
    if (!bundle) continue;
    for (const card of bundle.cards) {
      if (card.tier !== 'core' && card.tier !== 'later') {
        errors.push(`[MISSING_TIER] Stage ${stageOrder} card ${card.id} chưa có tier ('core' | 'later')`);
      }
    }
  }

  // Check tier consistency & core coverage on processed stages
  for (const stageOrder of opts.requireAssessesStages) {
    const bundle = mod.ALL_STAGE_BUNDLES.find((b) => b.stageOrder === stageOrder);
    if (!bundle) continue;
    const assessedByCoreQuestions = new Set();
    const allQ = [...bundle.mcqs, ...bundle.fillBlanks, ...bundle.reorders, ...(bundle.codePractices ?? [])];
    for (const q of allQ) {
      const deps = [...(q.prerequisites ?? []), ...(q.assesses ?? [])];
      const touchesCore = (q.assesses ?? []).some((id) => cardMap.get(id)?.tier === 'core');
      const touchesLater = deps.some((id) => cardMap.get(id)?.tier === 'later');
      if (touchesCore && touchesLater) {
        errors.push(`[CORE_MIXED_LATER_Q] Stage ${stageOrder} question ${q.id} trộn thẻ core và later`);
      }
      if (!touchesLater) {
        for (const aid of q.assesses ?? []) {
          assessedByCoreQuestions.add(aid);
        }
      }
    }
    for (const card of bundle.cards) {
      if (card.tier === 'core' && !assessedByCoreQuestions.has(card.id)) {
        errors.push(`[CORE_CARD_NO_CORE_QUESTION] Stage ${stageOrder} card ${card.id} chưa có câu hỏi core assesses nó`);
      }
    }
  }

  // Check early unlocks across scopes & coreOnly modes
  const scopes = ['all', 'income_prediction', 'urbansound8k'];
  for (const coreOnly of [false, true]) {
    for (const scope of scopes) {
      const roadmap = mod.buildRoadmapStages({}, scope, coreOnly);
      if (roadmap.length === 0) {
        errors.push(`[EMPTY_ROADMAP] scope=${scope} coreOnly=${coreOnly}`);
        continue;
      }
      const seenCards = new Set();
      for (const stage of roadmap) {
        for (const lesson of stage.lessons) {
          if (lesson.steps.length === 0) {
            errors.push(`[EMPTY_LESSON] scope=${scope} coreOnly=${coreOnly} ${lesson.id}`);
          }
          for (const step of lesson.steps) {
            if (step.kind === 'flashcard') {
              if (coreOnly && step.card.tier === 'later') {
                errors.push(`[LATER_IN_CORE_MODE] scope=${scope} ${lesson.id} chứa thẻ later ${step.card.id}`);
              }
              seenCards.add(step.card.id);
              continue;
            }
            if (step.kind === 'walkthrough') {
              if (coreOnly) {
                for (const pid of [...(step.walkthrough.prerequisites ?? []), ...(step.walkthrough.assesses ?? [])]) {
                  if (cardMap.get(pid)?.tier === 'later') {
                    errors.push(`[WT_LATER_IN_CORE_MODE] scope=${scope} ${lesson.id} ${step.walkthrough.id} tham chiếu ${pid}`);
                  }
                }
              }
              continue;
            }
            if (lesson.isModuleQuiz) continue;
            const reqs = new Set([
              ...(step.question.prerequisites ?? []),
              ...(step.question.assesses ?? []),
            ]);
            for (const reqId of reqs) {
              if (coreOnly && cardMap.get(reqId)?.tier === 'later') {
                errors.push(`[Q_LATER_IN_CORE_MODE] scope=${scope} ${lesson.id} ${step.question.id} tham chiếu thẻ later ${reqId}`);
              }
              if (!seenCards.has(reqId)) {
                errors.push(
                  `[EARLY_UNLOCK] scope=${scope} coreOnly=${coreOnly} ${lesson.id} ${step.question.id} xuất hiện trước thẻ "${reqId}"`
                );
              }
            }
          }
        }
      }
    }
  }

  return errors;
}

function checkPythonExamples(mod, opts) {
  if (opts.skipPython) {
    return { checked: 0, passed: 0, skipped: [], failures: [] };
  }

  const pyProbe = spawnSync('python', ['--version'], { encoding: 'utf8' });
  if (pyProbe.status !== 0) {
    return {
      checked: 0,
      passed: 0,
      skipped: [{ id: 'ALL', reason: 'Không tìm thấy lệnh python trong PATH' }],
      failures: [],
    };
  }

  const cards = mod.ALL_STAGE_BUNDLES
    .filter((b) => opts.pyStages === 'all' || opts.pyStages.has(b.stageOrder))
    .flatMap((b) => b.cards);

  const payload = cards
    .filter((c) => c.exampleOutput && c.exampleOutput.trim().length > 0)
    .map((c) => ({
      id: c.id,
      stageOrder: c.stageOrder,
      code: c.exampleFromNotebook,
      expectedOutput: c.exampleOutput,
      expectedError: c.exampleExpectedError ?? null,
    }));

  if (payload.length === 0) {
    return { checked: 0, passed: 0, skipped: [], failures: [] };
  }

  const pyRunner = `
import os
os.environ["MPLBACKEND"] = "Agg"
import warnings
warnings.filterwarnings("ignore", message="FigureCanvasAgg is non-interactive, and thus cannot be shown", category=UserWarning)
import io, json, sys, contextlib, tempfile, traceback, linecache
from collections import Counter

payload = json.loads(sys.stdin.read())
results = []
stage_counts = Counter(item["stageOrder"] for item in payload)
active_stage = None

# Run inside an isolated temporary working directory so file-I/O examples don't pollute workspace
orig_cwd = os.getcwd()
with tempfile.TemporaryDirectory() as tmpdir:
    os.chdir(tmpdir)
    try:
        for item in payload:
            if item["stageOrder"] != active_stage:
                active_stage = item["stageOrder"]
                print(f"[PY] Stage {active_stage}: {stage_counts[active_stage]} examples", file=sys.stderr, flush=True)
            code = item["code"]
            if "input(" in code:
                results.append({"id": item["id"], "status": "skipped", "reason": "uses input()"})
                continue
            buf = io.StringIO()
            ns = {"__name__": "__main__"}
            try:
                linecache.cache[item["id"]] = (len(code), None, code.splitlines(keepends=True), item["id"])
                with contextlib.redirect_stdout(buf):
                    exec(compile(code, item["id"], "exec"), ns)
                actual = buf.getvalue().replace("\\r\\n", "\\n").strip()
                expected = item["expectedOutput"].replace("\\r\\n", "\\n").strip()
                if actual == expected:
                    results.append({"id": item["id"], "status": "passed"})
                else:
                    results.append({"id": item["id"], "status": "mismatch", "actual": actual, "expected": expected})
            except ModuleNotFoundError as exc:
                results.append({"id": item["id"], "status": "skipped", "reason": f"missing module: {exc.name}"})
            except FileNotFoundError as exc:
                results.append({"id": item["id"], "status": "skipped", "reason": f"missing file: {exc.filename}"})
            except Exception as exc:
                if item.get("expectedError"):
                    expected = item["expectedOutput"].replace("\\r\\n", "\\n").strip()
                    expected_error = item["expectedError"]
                    frame = traceback.extract_tb(exc.__traceback__)[-1]
                    frame_line = f'  File "{frame.filename}", line {frame.lineno}, in {frame.name}'
                    source_line = f"    {frame.line.strip()}" if frame.line else ""
                    valid_traceback = (
                        expected.startswith("Traceback (most recent call last):")
                        and frame.filename == item["id"]
                        and frame_line in expected
                        and source_line in expected
                        and expected.endswith(f"{expected_error['type']}: {expected_error['message']}")
                    )
                    if type(exc).__name__ == expected_error["type"] and str(exc) == expected_error["message"] and valid_traceback:
                        results.append({"id": item["id"], "status": "passed"})
                    else:
                        results.append({"id": item["id"], "status": "mismatch", "actual": traceback.format_exc().strip(), "expected": expected})
                else:
                    results.append({"id": item["id"], "status": "error", "reason": f"{type(exc).__name__}: {exc}"})
            finally:
                pyplot = sys.modules.get("matplotlib.pyplot")
                if pyplot is not None:
                    pyplot.close("all")
    finally:
        os.chdir(orig_cwd)

print(json.dumps(results, ensure_ascii=False))
`;

  const res = spawnSync('python', ['-X', 'utf8', '-c', pyRunner], {
    input: JSON.stringify(payload),
    encoding: 'utf8',
    maxBuffer: 10 * 1024 * 1024,
    timeout: 120_000,
    stdio: ['pipe', 'pipe', 'inherit'],
  });
  if (res.error || res.status !== 0) {
    const reason = res.error?.code === 'ETIMEDOUT'
      ? 'Python examples exceeded the 120-second limit'
      : res.error?.message ?? `Python runner exited with status ${res.status}`;
    return { checked: 0, passed: 0, skipped: [], failures: [{ id: 'ALL', reason }] };
  }

  const parsed = JSON.parse(res.stdout);
  const skipped = parsed.filter((r) => r.status === 'skipped');
  const failures = parsed.filter((r) => r.status === 'mismatch' || r.status === 'error');
  const passed = parsed.filter((r) => r.status === 'passed').length;

  return { checked: parsed.length, passed, skipped, failures };
}

function checkCodePracticeSolutions(mod, opts) {
  if (opts.skipPython) {
    return { checked: 0, passed: 0, failures: [] };
  }
  const pyProbe = spawnSync('python', ['--version'], { encoding: 'utf8' });
  if (pyProbe.status !== 0) {
    return { checked: 0, passed: 0, failures: [] };
  }
  const cps = mod.ALL_STAGE_BUNDLES
    .filter((b) => opts.pyStages === 'all' || opts.pyStages.has(b.stageOrder))
    .flatMap((b) => b.codePractices ?? []);
  if (cps.length === 0) return { checked: 0, passed: 0, failures: [] };

  const pyScript = `
import ast, json, sys

items = json.loads(sys.stdin.read())

def run_call_code(call_code, ns, filename):
    tree = ast.parse(call_code, filename=filename, mode="exec")
    if len(tree.body) > 1:
        prefix = ast.Module(body=tree.body[:-1], type_ignores=[])
        ast.fix_missing_locations(prefix)
        exec(compile(prefix, filename, "exec"), ns)
    if not tree.body:
        return None
    last = tree.body[-1]
    if isinstance(last, ast.Expr):
        expr = ast.Expression(body=last.value)
        ast.fix_missing_locations(expr)
        return eval(compile(expr, filename, "eval"), ns)
    exec(compile(ast.Module(body=[last], type_ignores=[]), filename, "exec"), ns)
    return None

results = []
for cp in items:
    for idx, tc in enumerate(cp["testCases"]):
        ns = {}
        try:
            if tc.get("setupCode"):
                exec(compile(tc["setupCode"], f"{cp['id']}:setup:{idx}", "exec"), ns)
            exec(compile(cp["solutionCode"], f"{cp['id']}:sol:{idx}", "exec"), ns)
            if tc.get("expectedError"):
                try:
                    run_call_code(tc["callCode"], ns, f"{cp['id']}:call:{idx}")
                    results.append({"id": f"{cp['id']}[{idx}]", "status": "fail", "reason": f"expected {tc['expectedError']} but succeeded"})
                except Exception as exc:
                    if type(exc).__name__ == tc["expectedError"]:
                        results.append({"id": f"{cp['id']}[{idx}]", "status": "passed"})
                    else:
                        results.append({"id": f"{cp['id']}[{idx}]", "status": "fail", "reason": f"expected {tc['expectedError']}, got {type(exc).__name__}"})
            else:
                actual = run_call_code(tc["callCode"], ns, f"{cp['id']}:call:{idx}")
                if isinstance(actual, tuple):
                    actual = list(actual)
                if actual == tc["expected"]:
                    results.append({"id": f"{cp['id']}[{idx}]", "status": "passed"})
                else:
                    results.append({"id": f"{cp['id']}[{idx}]", "status": "fail", "reason": f"expected={tc['expected']!r} actual={actual!r}"})
        except Exception as exc:
            results.append({"id": f"{cp['id']}[{idx}]", "status": "fail", "reason": f"{type(exc).__name__}: {exc}"})

print(json.dumps(results, ensure_ascii=False))
`;
  const res = execFileSync('python', ['-X', 'utf8', '-c', pyScript], {
    input: JSON.stringify(cps),
    encoding: 'utf8',
  });
  const parsed = JSON.parse(res);
  const failures = parsed.filter((r) => r.status !== 'passed');
  return { checked: parsed.length, passed: parsed.length - failures.length, failures };
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const mod = await loadModules();

  try {
    const dupErrors = checkDuplicateIds(mod);
    const refErrors = checkBrokenReferences(mod, opts);
    const roadmapErrors = checkRoadmapAndTiers(mod, opts);
    const pySummary = checkPythonExamples(mod, opts);
    const cpSummary = checkCodePracticeSolutions(mod, opts);

    console.log(`=== CURRICULUM INTEGRITY CHECK ===`);
    console.log(`Flashcards: ${mod.STAGE_FLASHCARDS.length} | MCQs: ${mod.STAGE_MCQS.length} | FillBlanks: ${mod.STAGE_FILL_BLANKS.length} | Reorders: ${mod.STAGE_REORDERS.length} | CodePractice: ${mod.STAGE_CODE_PRACTICES.length}`);
    console.log(`Duplicate errors: ${dupErrors.length}`);
    console.log(`Reference errors: ${refErrors.length}`);
    console.log(`Roadmap/Tier/Unlock errors: ${roadmapErrors.length}`);
    if (!opts.skipPython) {
      console.log(`Python exampleOutput (${opts.pyStages === 'all' ? 'all' : `stages ${[...opts.pyStages].join(',')}`}): passed=${pySummary.passed}/${pySummary.checked}, skipped=${pySummary.skipped.length}, failures=${pySummary.failures.length}`);
      for (const s of pySummary.skipped) {
        console.log(`  [PY_SKIP] ${s.id}: ${s.reason}`);
      }
      for (const f of pySummary.failures) {
        console.log(`  [PY_FAIL] ${f.id}: ${f.reason ?? `expected=${JSON.stringify(f.expected)} actual=${JSON.stringify(f.actual)}`}`);
      }
      console.log(`Python CodePractice tests: passed=${cpSummary.passed}/${cpSummary.checked}, failures=${cpSummary.failures.length}`);
      for (const f of cpSummary.failures) {
        console.log(`  [CP_FAIL] ${f.id}: ${f.reason}`);
      }
    }

    const allErrors = [...dupErrors, ...refErrors, ...roadmapErrors];
    for (const err of allErrors) {
      console.error(err);
    }

    if (allErrors.length > 0 || pySummary.failures.length > 0 || cpSummary.failures.length > 0) {
      process.exitCode = 1;
    } else {
      console.log('ALL INTEGRITY CHECKS PASSED.');
    }
  } finally {
    if (fs.existsSync(TMP_OUT)) fs.unlinkSync(TMP_OUT);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
