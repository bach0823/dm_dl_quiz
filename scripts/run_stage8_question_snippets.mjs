import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import esbuild from "esbuild";

const ROOT = process.cwd();
const OUTPUT = path.join(ROOT, ".tmp_stage8_question_runner.mjs");

async function loadStage8() {
      const entryCode = `
            export { STAGE_8_BUNDLE } from './src/data/curriculum/stages/stage8.ts';
            export { generateAllParameterizedVariants } from './src/data/curriculum/parameterizedGenerators.ts';
            export { buildRoadmapStages } from './src/lib/roadmap.ts';
      `;
      await esbuild.build({
            stdin: { contents: entryCode, resolveDir: ROOT, loader: "ts" },
            bundle: true,
            platform: "node",
            format: "esm",
            outfile: OUTPUT,
            logLevel: "silent",
      });
      try {
            return await import(
                  `${pathToFileURL(OUTPUT).href}?t=${Date.now()}`
            );
      } finally {
            fs.rmSync(OUTPUT, { force: true });
      }
}

const pythonRunner = String.raw`
import contextlib
import io
import json
import os
import sys
import tempfile

questions = json.load(sys.stdin)
results = []
for question in questions:
    if question.get("requiresCuda"):
        import torch
        if not torch.cuda.is_available():
            results.append({
                "id": question["id"],
                "kind": question["kind"],
                "status": "skipped",
                "reason": "CUDA is unavailable; the question specifically tests Tensor.numpy() on CUDA.",
            })
            continue

    output = io.StringIO()
    error_output = io.StringIO()
    error = None
    old_cwd = os.getcwd()
    with tempfile.TemporaryDirectory(prefix="stage8-question-") as cwd:
        try:
            os.chdir(cwd)
            namespace = {}
            source = question.get("setupCode", "") + "\n" + question["code"]
            with contextlib.redirect_stdout(output), contextlib.redirect_stderr(error_output):
                exec(compile(source, question["id"], "exec"), namespace)
        except BaseException as exc:
            error = {"type": type(exc).__name__, "message": str(exc)}
        finally:
            os.chdir(old_cwd)
    results.append({
        "id": question["id"],
        "kind": question["kind"],
        "stdout": output.getvalue(),
        "stderr": error_output.getvalue(),
        "error": error,
    })
print(json.dumps(results, ensure_ascii=False))
`;

const SETUPS = {
      "fb-8-1-1": "b = 0.2\nlr = 0.1\ne = -1.0",
      "fb-8-1-2": "import torch",
      "fb-8-1-2b": "import torch.nn as nn",
      "fb-8-1-3": "import torch\nlogits = torch.zeros(1, 10)",
      "fb-8-1-4":
            "import torch\nimport torch.nn as nn\nmodel = nn.Linear(2, 2)\noptimizer = torch.optim.SGD(model.parameters(), lr=0.1)\ncriterion = nn.CrossEntropyLoss()\nx = torch.ones(2, 2)\ny = torch.tensor([0, 1])",
      "fb-8-1-5":
            "import torch\nimport torch.nn as nn\nmodel = nn.Linear(2, 1)\noptimizer = torch.optim.SGD(model.parameters(), lr=0.01)\noptim = torch.optim\nval_loss = 0.4",
      "fb-8-1-6":
            'import torch\nimport torch.nn as nn\nmodel = nn.Linear(4, 2)\noptimizer = torch.optim.SGD(model.parameters(), lr=0.01)\nscaler = torch.amp.GradScaler("cuda", enabled=torch.cuda.is_available())\ncriterion = nn.CrossEntropyLoss()\nx = torch.ones(2, 4)\ny = torch.tensor([0, 1])',
      "fb-8-2-1": "import torch.nn as nn\nin_c = 1\nout_c = 4",
      "fb-8-2-2": "import torch.nn as nn",
      "fb-8-2-2b": "import torch.nn as nn\nmodel = nn.Linear(3, 2)",
      "fb-8-2-3":
            "import torch\nimport torch.nn as nn\nclass Holder: pass\nself = Holder()\nself.act = nn.ReLU()\nself.conv = nn.Identity()\nself.shortcut = nn.Identity()\nbackbone = nn.Linear(2, 2)\nx = torch.ones(1, 2)",
      "fb-8-2-4":
            "import torch.nn as nn\nfrom types import SimpleNamespace\nself = SimpleNamespace()\nemb_dim = 8\nhidden_dim = 4",
      "fb-8-3-1a-collate":
            "from torch.utils.data import DataLoader\nds = [(1, 0), (2, 1)]\ndef pad_collate(batch): return batch",
      "fb-8-3-1":
            "from torch.utils.data import DataLoader\ntest_ds = [(1, 0), (2, 1), (3, 1)]",
      "fb-8-3-1b":
            "import torch\nimport torch.nn as nn\nmodel = nn.Sequential(nn.Linear(3, 2), nn.Dropout())\nspecs = torch.ones(1, 3)",
      "fb-8-3-2":
            'import torch\nimport torch.nn as nn\nimport os\nDEVICE = torch.device("cpu")\nmodel = nn.Linear(2, 2)\nckpt_path = os.path.join(os.getcwd(), "checkpoint.pt")\ntorch.save(model.state_dict(), ckpt_path)',
      "fb-8-3-2b":
            "import torch\nimport torch.nn as nn\nmodel = nn.Sequential(nn.Linear(2, 2))\nlayer = model[0]\nfn = lambda mod, inp, out: None\nx = torch.ones(1, 2)",
      "fb-8-3-3":
            'import torch\nDEVICE = torch.device("cpu")\ndef compute_log_mel_spectrogram(waveform): return torch.zeros(1, 128, 173)\nwaveform = torch.zeros(100)',
      "fb-7-1-3":
            'import torch\nimport os\nspec = torch.ones(2)\ncache_file_path = os.path.join(os.getcwd(), "cache.pt")',
      "fb-8-1-2d": "import torch",
      "fb-8-1-4-grad": "import torch",
      "fb-8-2-2a": "import torch.nn as nn",
};

const EXPECTED_OUTPUTS = new Map([
      ["q-8-1-2e-ops", "[2, 2] [4, 5, 6]"],
      ["q-8-1-2a-squeeze", "torch.Size([2, 5]) torch.Size([2, 1, 5])"],
      ["q-8-1-2f-batch", "torch.Size([3, 40]) torch.Size([3, 2, 20])"],

      ["q-8-2-2e-trainable", "12"],
      ["q-8-2-2c-forward-shape", "torch.Size([6, 2])"],
      ["q-8-3-1-item-bug", "('clip A', 0) ('clip A', 0)"],
      ["q-8-3-3b-patience", "2 True"],

      ["q-8-3-3-read", "True False False"],
]);

const EXPECTED_ERRORS = new Map([
      ["q-8-1-2c-a", ["TypeError", "RuntimeError"]],
      ["q-8-1-2d-a", "RuntimeError"],
      ["q-8-2-1-channels", "RuntimeError"],
]);

function addQuestion(cases, question, kind, code, setupCode = "", extra = {}) {
      if (!code || !code.trim()) return;
      cases.push({
            id: question.id,
            kind,
            code,
            setupCode,
            ...extra,
            question,
      });
}

function buildFillBlankCode(question) {
      const answers = question.blanks?.map((blank) => blank.answer) ?? [
            question.answer,
      ];
      let index = 0;
      const code = question.codeTemplate.replace(/___BLANK___/g, () => {
            const answer = answers[index];
            index += 1;
            return answer ?? "";
      });
      const blankCount = (question.codeTemplate.match(/___BLANK___/g) ?? [])
            .length;
      if (blankCount !== answers.length) {
            throw new Error(
                  `${question.id}: ${blankCount} blank slots but ${answers.length} supplied answers`,
            );
      }
      return code;
}

function normalizeOutput(value) {
      return value.replace(/\r\n/g, "\n").trim();
}

function validateResult(result, question) {
      if (result.status === "skipped") return;
      const expectedError = EXPECTED_ERRORS.get(result.id);
      if (expectedError) {
            const acceptedErrorTypes = Array.isArray(expectedError)
                  ? expectedError
                  : [expectedError];
            if (!acceptedErrorTypes.includes(result.error?.type)) {
                  throw new Error(
                        `${result.id}: expected ${acceptedErrorTypes.join(" or ")}, got ${result.error?.type ?? "no error"}; stdout=${JSON.stringify(result.stdout)}`,
                  );
            }
            if (
                  result.id === "q-8-1-2d-a" &&
                  !normalizeOutput(result.stdout).startsWith(
                        "torch.Size([4]) [1, 0, 2, 1]",
                  )
            ) {
                  throw new Error(
                        `${result.id}: unexpected output before expected error: ${result.stdout}`,
                  );
            }
            return;
      }
      if (result.error) {
            throw new Error(
                  `${result.id}: unexpected ${result.error.type}: ${result.error.message}`,
            );
      }
      const expected = EXPECTED_OUTPUTS.get(result.id);
      if (expected && normalizeOutput(result.stdout) !== expected) {
            throw new Error(
                  `${result.id}: expected stdout ${JSON.stringify(expected)}, got ${JSON.stringify(normalizeOutput(result.stdout))}`,
            );
      }
      if (
            result.id.startsWith("var-pt-convblock-") ||
            result.id.startsWith("var-pt-gap-")
      ) {
            const match = normalizeOutput(result.stdout).match(
                  /torch\.Size\(\[([0-9, ]+)\]\)/,
            );
            const option = question.options[question.correctIndex]
                  .replaceAll("`", "")
                  .trim();
            if (!match || `(${match[1]})` !== option) {
                  throw new Error(
                        `${result.id}: output shape ${match?.[1] ?? "unreadable"} does not match selected option ${option}`,
                  );
            }
      }
      if (result.id.startsWith("var-pt-steps-")) {
            const actual = Number(normalizeOutput(result.stdout));
            const expectedSteps = Number(
                  question.options[question.correctIndex].match(/^\d+/)?.[0],
            );
            if (actual !== expectedSteps) {
                  throw new Error(
                        `${result.id}: output ${actual} does not match selected option ${expectedSteps}`,
                  );
            }
      }
}

async function main() {
      const {
            STAGE_8_BUNDLE,
            generateAllParameterizedVariants,
            buildRoadmapStages,
      } = await loadStage8();
      const variants = generateAllParameterizedVariants().filter((question) =>
            question.assesses?.some((id) => id.startsWith("u-8-")),
      );
      const staticQuestions = STAGE_8_BUNDLE.mcqs;
      const staticWithCode = staticQuestions.filter((question) =>
            question.codeSnippet?.trim(),
      );
      const selectedIdsIndex = process.argv.indexOf("--only");
      const selectedIds =
            selectedIdsIndex >= 0
                  ? new Set(process.argv.slice(selectedIdsIndex + 1))
                  : null;
      const cases = [];

      for (const question of staticWithCode) {
            const code = question.codeSnippet;
            addQuestion(cases, question, "mcq", code, "", {
                  requiresCuda: question.id === "q-8-1-2c-a",
            });
      }
      for (const question of variants) {
            addQuestion(
                  cases,
                  question,
                  "parameterized-mcq",
                  question.codeSnippet,
            );
      }
      for (const question of STAGE_8_BUNDLE.fillBlanks) {
            addQuestion(
                  cases,
                  question,
                  "fill-blank",
                  buildFillBlankCode(question),
                  SETUPS[question.id] ?? "",
            );
      }
      for (const question of STAGE_8_BUNDLE.reorders) {
            const setupCode =
                  question.id === "ro-8-1-4"
                        ? "import torch\nimport torch.nn as nn\nmodel = nn.Linear(4, 2)\nspecs = torch.ones(2, 4)\nlabels = torch.tensor([0, 1])\ncriterion = nn.CrossEntropyLoss()\noptimizer = torch.optim.SGD(model.parameters(), lr=0.1)"
                        : 'import torch\nimport torch.nn as nn\nDEVICE = torch.device("cpu")\ndef compute_log_mel_spectrogram(wav): return torch.zeros(1, 128, 173)\nwav = torch.zeros(100)\nmodel = nn.Sequential(nn.Conv2d(1, 4, 3, padding=1), nn.AdaptiveAvgPool2d((1, 1)), nn.Flatten(), nn.Linear(4, 10))';
            addQuestion(
                  cases,
                  question,
                  "reorder",
                  question.correctLines.join("\n"),
                  setupCode,
            );
      }

      const runnableCases = selectedIds
            ? cases.filter((item) => selectedIds.has(item.id))
            : cases;
      if (selectedIds && runnableCases.length !== selectedIds.size) {
            const found = new Set(runnableCases.map((item) => item.id));
            const missing = [...selectedIds].filter((id) => !found.has(id));
            throw new Error(
                  `Unknown or non-executable question IDs: ${missing.join(", ")}`,
            );
      }

      const run = spawnSync("python", ["-X", "utf8", "-c", pythonRunner], {
            input: JSON.stringify(runnableCases),
            encoding: "utf8",
            maxBuffer: 20 * 1024 * 1024,
            timeout: 180_000,
      });
      if (run.error || run.status !== 0) {
            throw (
                  run.error ??
                  new Error(
                        `Python exited with status ${run.status}: ${run.stderr}`,
                  )
            );
      }

      const results = JSON.parse(run.stdout);
      const casesById = new Map(runnableCases.map((item) => [item.id, item]));
      for (const result of results) {
            validateResult(result, casesById.get(result.id).question);
            if (result.status === "skipped") {
                  console.log(`${result.id}\tSKIPPED: ${result.reason}`);
                  continue;
            }
            const stdout = normalizeOutput(result.stdout);
            const outcome = result.error
                  ? `${stdout ? `stdout=${JSON.stringify(stdout)}; ` : ""}${result.error.type}: ${result.error.message}`
                  : stdout || "executed (no stdout)";
            console.log(`${result.id}\t${result.kind}\t${outcome}`);
      }

      const skipped = results.filter(
            (result) => result.status === "skipped",
      ).length;
      const mcqCount = runnableCases.filter(
            (item) => item.kind === "mcq" || item.kind === "parameterized-mcq",
      ).length;
      const fillBlankCount = runnableCases.filter(
            (item) => item.kind === "fill-blank",
      ).length;
      const reorderCount = runnableCases.filter(
            (item) => item.kind === "reorder",
      ).length;
      console.log(
            `Executed ${results.length - skipped}/${results.length} cases: ${mcqCount} MCQ snippets (including generated variants), ${fillBlankCount} completed fill-blanks, ${reorderCount} correct reorders; skipped=${skipped}.`,
      );

      const roadmapStage = buildRoadmapStages().find(
            (stage) => stage.order === 8,
      );
      if (!roadmapStage) throw new Error("Stage 8 roadmap was not built");
      const quizKinds = new Set(["mcq", "fill_blank", "reorder"]);
      const trailingByLesson = roadmapStage.lessons.map((lesson) => {
            const lastContentIndex = lesson.steps.reduce(
                  (last, step, index) =>
                        step.kind === "flashcard" || step.kind === "walkthrough"
                              ? index
                              : last,
                  -1,
            );
            return {
                  lesson: lesson.code,
                  trailingQuestions: lesson.steps
                        .slice(lastContentIndex + 1)
                        .filter((step) => quizKinds.has(step.kind)).length,
                  hasCardContent: lesson.steps.some(
                        (step) => step.kind === "flashcard",
                  ),
            };
      });
      const overloadedLessons = trailingByLesson.filter(
            (lesson) => lesson.hasCardContent && lesson.trailingQuestions > 5,
      );
      if (overloadedLessons.length) {
            throw new Error(
                  `Card-based lessons with more than five trailing questions: ${overloadedLessons.map((lesson) => lesson.lesson).join(", ")}`,
            );
      }
      console.log(
            `Stage 8 buildInterleavedSteps trailing questions: ${JSON.stringify(trailingByLesson)}`,
      );

      const directAssessCounts = new Map(
            STAGE_8_BUNDLE.cards.map((card) => [card.id, 0]),
      );
      const directQuestions = [
            ...staticQuestions,
            ...STAGE_8_BUNDLE.fillBlanks,
            ...STAGE_8_BUNDLE.reorders,
            ...variants,
      ];
      for (const question of directQuestions) {
            for (const cardId of question.assesses ?? []) {
                  if (directAssessCounts.has(cardId)) {
                        directAssessCounts.set(
                              cardId,
                              directAssessCounts.get(cardId) + 1,
                        );
                  }
            }
      }
      const coreBelowTwo = STAGE_8_BUNDLE.cards.filter(
            (card) =>
                  card.tier === "core" && directAssessCounts.get(card.id) < 2,
      );
      const laterWithoutQuestions = STAGE_8_BUNDLE.cards.filter(
            (card) =>
                  card.tier === "later" &&
                  directAssessCounts.get(card.id) === 0,
      );
      console.log(
            `Direct-assessment gaps: core below 2=${coreBelowTwo.map((card) => `${card.id}(${directAssessCounts.get(card.id)})`).join(", ") || "none"}; later without questions=${laterWithoutQuestions.map((card) => card.id).join(", ") || "none"}.`,
      );
}

main().catch((error) => {
      console.error(error);
      process.exitCode = 1;
});
