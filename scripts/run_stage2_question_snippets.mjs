import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import esbuild from "esbuild";

const ROOT = process.cwd();
const OUTPUT = path.join(ROOT, ".tmp_stage2_question_runner.mjs");

async function loadStage2() {
      const entryCode = `
            export { STAGE_2_BUNDLE } from './src/data/curriculum/stages/stage2.ts';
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
import numpy as np

questions = json.load(sys.stdin)
results = []
for question in questions:
    stdout = io.StringIO()
    stderr = io.StringIO()
    error = None
    with tempfile.TemporaryDirectory(prefix="stage2-question-") as cwd:
        old_cwd = os.getcwd()
        namespace = {"np": np}
        try:
            os.chdir(cwd)
            with contextlib.redirect_stdout(stdout), contextlib.redirect_stderr(stderr):
                if question.get("setupCode"):
                    exec(compile(question["setupCode"], question["id"] + " setup", "exec"), namespace)
                exec(compile(question["codeSnippet"], question["id"], "exec"), namespace)
        except BaseException as exc:
            error = {"type": type(exc).__name__, "message": str(exc)}
        finally:
            for value in namespace.values():
                if isinstance(value, np.memmap):
                    try:
                        value.flush()
                        value._mmap.close()
                    except (AttributeError, ValueError):
                        pass
            os.chdir(old_cwd)
    results.append({
        "id": question["id"],
        "kind": question["kind"],
        "stdout": stdout.getvalue(),
        "stderr": stderr.getvalue(),
        "error": error,
    })
print(json.dumps(results, ensure_ascii=False))
`;

const fillBlankSetups = {
      "fb-2-1-1": "spec = np.zeros((2, 3), dtype=np.float32)",
      "fb-2-1-2": "wav = np.zeros(44100)",
      "fb-2-1-4":
            "cm = np.array([[2, 1], [1, 3]])\nrow_totals = cm.sum(axis=1, keepdims=True)",
      "fb-2-1-5": "x = np.arange(3)\ny = np.arange(2)",
      "fb-2-2-1": "arr = np.arange(12)",
      "fb-2-2-2": "mfcc_mean = np.zeros(40)\nmfcc_std = np.ones(40)",
      "fb-2-2-3": "base_arr = np.arange(12, dtype=float).reshape(3, 4)",
      "fb-2-3-1":
            "A = np.arange(6).reshape(2, 3)\nB = np.arange(12).reshape(3, 4)\nu = np.array([1, 2, 3])\nv = np.array([4, 5, 6])",
      "fb-2-3-2": "X = np.arange(15, dtype=float).reshape(5, 3)",
      "fb-2-3-3": "ages = np.array([17, 18, 30, 65, 70])",
      "fb-2-3-3b": "arr = np.array([0, 1, 2])",
      "fb-2-3-4": "v = np.array([3.0, 4.0])",
      "fb-2-3-5": "M = np.arange(15).reshape(3, 5)",
      "fb-2-4-1": "mfcc = np.arange(40 * 173, dtype=float).reshape(40, 173)",
      "fb-2-4-2": "y_true = np.array([0, 1, 1])\ny_pred = np.array([0, 0, 1])",
      "fb-2-4-2b": "probs = np.array([-0.1, 0.4, 1.2])",
      "fb-2-4-3": "probs = np.array([0.1, 0.8, 0.3, 0.6])",
      "fb-2-4-4": "vals = np.array([1.0, np.nan, 3.0])",
      "fb-2-4-5":
            "tmp = np.memmap('huge.bin', dtype='float32', mode='w+', shape=(10000, 128))\ntmp[:] = 0\ntmp.flush()\ndel tmp",
      "fb-2-2-1b": "spec = np.zeros((128, 173))",
      "fb-2-4-4b": "x = np.array([1.0, 2.0, 3.0])",
      "fb-2-1-4c":
            "x = np.array([1.2345, 2.3456])\na = np.array([0.1 + 0.2])\nb = np.array([0.3])",
      "fb-2-4-1b": "X = np.arange(400, dtype=float).reshape(100, 4)",
      "fb-2-2-3c-index": "readings = np.array([12, 18, 25, 31])",
      "fb-2-2-3e-filter": "readings = np.array([2, 7, 4, 11])",
      "fb-2-4-2d-counts": "y = np.array([2, 1, 2, 3, 1, 2])",
      "fb-2-4-4e-log1p": "income = np.array([0.0, 1200.0, 5000.0])",
};

const manualMcqSnippets = {
      "q-2-1-2-a": {
            codeSnippet: "import numpy as np\nprint(np.linspace(-1.5, 1.5, 6))",
      },
      "q-2-1-3-a": {
            codeSnippet:
                  "import numpy as np\nnp.random.seed(7)\nvalues = np.random.randint(3, 7, size=1000)\nprint(sorted(set(values.tolist())))",
      },
      "q-2-1-5-a": {
            codeSnippet:
                  "import numpy as np\nx = np.arange(4)\ny = np.arange(3)\nXX, YY = np.meshgrid(x, y)\nprint(XX.shape)",
      },
      "q-2-1-5-c": {
            codeSnippet:
                  'import numpy as np\nx = np.arange(5)\ny = np.arange(2)\nXX, YY = np.meshgrid(x, y, indexing="ij")\nprint(XX.shape)',
      },
      "q-2-2-2-a": {
            codeSnippet:
                  "import numpy as np\na = np.arange(40)\nb = np.arange(40, 80)\nprint(np.concatenate([a, b]).shape, np.stack([a, b]).shape)",
      },
      "q-2-2-3-b": {
            codeSnippet:
                  "import numpy as np\nmat = np.arange(15).reshape(3, 5)\nrows = list(mat)\nprint(len(rows), [row.shape for row in rows])",
      },
      "q-2-3-1-a": {
            codeSnippet:
                  "import numpy as np\nw = np.array([1, 2, 3])\nx_col = np.array([[4], [5], [6]])\nresult = np.dot(w, x_col)\nprint(result, result.shape)",
      },
      "q-2-3-2-a": {
            codeSnippet:
                  'import numpy as np\npairs = [(np.zeros((4, 3)), np.zeros((4, 1))), (np.zeros((4, 2)), np.zeros(3)), (np.zeros((4, 3)), np.zeros(4)), (np.zeros((4, 3)), np.zeros((3, 1)))]\nfor left, right in pairs:\n    try:\n        print((left + right).shape)\n    except ValueError:\n        print("ValueError")',
      },
      "q-2-3-4-a": {
            codeSnippet:
                  "import numpy as np\nA = np.array([[3.0, 1.0], [1.0, 2.0]])\nb = np.array([9.0, 8.0])\nx = np.linalg.solve(A, b)\nprint(x, np.allclose(A @ x, b))",
      },
      "q-2-3-5-a": {
            codeSnippet:
                  'import numpy as np\nX = np.zeros((8, 4, 3))\nW = np.zeros((8, 3, 5))\nprint(np.einsum("bij,bjk->bik", X, W).shape)',
      },
      "q-2-4-1-a": {
            codeSnippet:
                  "import numpy as np\ncm = np.arange(1, 101).reshape(10, 10)\nrow_totals = cm.sum(axis=1)\nbad = cm / row_totals\ngood = cm / cm.sum(axis=1, keepdims=True)\nprint(row_totals.shape, bad.shape, np.allclose(bad, good))",
      },
      "q-2-4-2-a": {
            codeSnippet:
                  "import numpy as np\nindices = np.where(np.array([10, 0, 20, 0]) > 0)\nprint(type(indices).__name__, indices)",
      },
      "q-2-4-2b-a": {
            codeSnippet:
                  "import numpy as np\ntry:\n    vals, cnts = np.unique(np.array([1, 0, 1, 2]))\nexcept ValueError as err:\n    print(type(err).__name__)",
      },
      "q-2-4-3-a": {
            codeSnippet:
                  "import numpy as np\nprint(np.argsort(np.array([0.2, 0.9, 0.5]))[::-1][:2])",
      },
      "q-2-4-5-a": {
            setupCode:
                  'tmp = np.memmap("fixture.bin", dtype="float32", mode="w+", shape=(4, 3))\ntmp[:] = np.arange(12, dtype="float32").reshape(4, 3)\ntmp.flush()\ntmp._mmap.close()',
            codeSnippet:
                  'import numpy as np\narr = np.memmap("fixture.bin", dtype="float32", mode="r", shape=(4, 3))\nprint(arr[2:4].shape, arr[2, 1])',
      },
      "q-2-2-1b-a": {
            codeSnippet:
                  "import numpy as np\nvalues = np.array([1.2, 3.4])\ntry:\n    values.item()\nexcept ValueError as err:\n    print(type(err).__name__)",
      },
      "q-2-1-5-b": {
            setupCode:
                  'tmp = np.memmap("fixture.bin", dtype="float32", mode="w+", shape=(4, 3))\ntmp[:] = np.arange(12, dtype="float32").reshape(4, 3)\ntmp.flush()\ntmp._mmap.close()',
            codeSnippet:
                  'import numpy as np\narr = np.memmap("fixture.bin", dtype="float32", mode="r", shape=(4, 3))\nprint(arr.shape, arr[1, 2])',
      },
      "q-2-3-4-b": {
            codeSnippet:
                  "import numpy as np\nA = np.array([[1.0, 2.0], [2.0, 4.0]])\nprint(np.linalg.det(A))\ntry:\n    np.linalg.inv(A)\nexcept np.linalg.LinAlgError as err:\n    print(type(err).__name__)",
      },
      "q-2-1-1b-a": {
            codeSnippet:
                  "import numpy as np\nbatch = np.zeros((8, 3, 64, 64))\nprint(batch.ndim, batch.shape[0])",
      },
      "q-2-2-1-c": {
            codeSnippet:
                  "import numpy as np\nimg_chw = np.zeros((3, 32, 32))\nprint(np.transpose(img_chw, (1, 2, 0)).shape)",
      },
      "q-2-2-2c-a": {
            codeSnippet:
                  "import numpy as np\na = np.arange(7)\ntry:\n    np.split(a, 3)\nexcept ValueError as err:\n    print(type(err).__name__)\nprint([len(part) for part in np.array_split(a, 3)])",
      },
      "q-2-3-1-b": {
            codeSnippet:
                  "import numpy as np\na = np.array([7, 8])\nprint(a / 2)\nprint(a // 2)",
      },
      "q-2-4-0-a": {
            codeSnippet:
                  "import numpy as np\narr = np.array([2.0, 4.0, 6.0])\nprint(arr.sum(), arr.mean())",
      },
      "q-2-4-2c-a": {
            codeSnippet:
                  "import numpy as np\nmask = np.array([[True, False, True], [False, True, False]])\nprint(np.nonzero(mask))\nprint(np.argwhere(mask).shape)",
      },
      "q-2-4-3a-a": {
            codeSnippet:
                  "import numpy as np\nprobs = np.array([0.1, 0.7, 0.15, 0.05])\nprint(probs.argmax(), probs.argmin())",
      },
      "q-2-3-4c-a": {
            codeSnippet:
                  "import numpy as np\nA = np.array([[2.0, 1.0], [1.0, 2.0]])\nvals, vecs = np.linalg.eig(A)\nprint(np.allclose(A @ vecs, vecs * vals))",
      },
      "q-2-2-2-stack": {
            codeSnippet:
                  "import numpy as np\na = np.array([1, 2, 3])\nb = np.array([4, 5, 6])\nprint(a[:, np.newaxis].shape, np.vstack([a, b]).shape, np.hstack([a, b]).shape)",
      },
};

const reorderSetups = {
      "r-2-2-3": "spec = np.arange(20, dtype=float).reshape(4, 5) + 1",
      "r-2-4-3": "probs = np.array([0.2, 0.7, 0.1, 0.6])",
      "r-2-4-4b": "log_mels = np.array([0.0, 1.0, 2.0, 3.0])",
};

function completedFillBlank(question) {
      const answers = question.blanks?.map((blank) => blank.answer) ?? [
            question.answer,
      ];
      const placeholders =
            question.codeTemplate.match(/___BLANK___/g)?.length ?? 0;
      let index = 0;
      const codeSnippet = question.codeTemplate.replace(/___BLANK___/g, () => {
            if (index >= answers.length) {
                  throw new Error(
                        `${question.id}: more placeholders than answer slots`,
                  );
            }
            return answers[index++];
      });
      if (placeholders !== answers.length || index !== answers.length) {
            throw new Error(
                  `${question.id}: ${placeholders} placeholders do not match ${answers.length} answer slots`,
            );
      }
      return {
            id: question.id,
            kind: "fillBlank",
            codeSnippet,
            setupCode: fillBlankSetups[question.id],
            selectedAnswer: codeSnippet,
      };
}

async function main() {
      const {
            STAGE_2_BUNDLE,
            generateAllParameterizedVariants,
            buildRoadmapStages,
      } = await loadStage2();
      const stage = STAGE_2_BUNDLE;
      const runnableMcqs = stage.mcqs
            .filter((question) => question.codeSnippet?.trim())
            .map((question) => ({
                  id: question.id,
                  kind: "mcq",
                  codeSnippet: question.codeSnippet,
                  selectedAnswer: question.options[question.correctIndex],
            }));
      const mcqsWithoutSnippet = stage.mcqs.filter(
            (question) => !question.codeSnippet?.trim(),
      );
      const inlineMcqs = Object.entries(manualMcqSnippets).map(([id, code]) => {
            const question = stage.mcqs.find((entry) => entry.id === id);
            if (!question || question.codeSnippet?.trim()) {
                  throw new Error(
                        `${id}: inline runner mapping no longer matches the question data`,
                  );
            }
            return {
                  id,
                  kind: "mcq-inline",
                  codeSnippet: code.codeSnippet,
                  setupCode: code.setupCode,
                  selectedAnswer: question.options[question.correctIndex],
            };
      });
      const manuallyUncoveredMcqs = mcqsWithoutSnippet.filter(
            (question) => !manualMcqSnippets[question.id],
      );
      if (manuallyUncoveredMcqs.length > 0) {
            throw new Error(
                  `Inline code not mapped for MCQs: ${manuallyUncoveredMcqs.map((question) => question.id).join(", ")}`,
            );
      }
      const completedFillBlanks = stage.fillBlanks.map(completedFillBlank);
      const completedReorders = stage.reorders.flatMap((question) => {
            const orders = [
                  question.correctLines,
                  ...(question.acceptedLineOrders ?? []),
            ];
            return orders.map((lines, orderIndex) => ({
                  id:
                        question.id +
                        (orderIndex === 0 ? "" : `:accepted-${orderIndex}`),
                  kind: "reorder",
                  codeSnippet: lines.join("\n"),
                  setupCode: reorderSetups[question.id],
                  selectedAnswer: lines.join("\n"),
            }));
      });
      const generatedVariants = generateAllParameterizedVariants()
            .filter(
                  (question) =>
                        question.id.startsWith("var-py-axis-") ||
                        question.id.startsWith("var-py-argsort-"),
            )
            .map((question) => ({
                  id: question.id,
                  kind: "parameterized",
                  codeSnippet:
                        question.codeSnippet +
                        (question.id.startsWith("var-py-axis-")
                              ? "\nprint(res.shape)"
                              : "\nprint(top_k)"),
                  selectedAnswer: question.options[question.correctIndex],
            }));
      const runnable = [
            ...runnableMcqs,
            ...inlineMcqs,
            ...completedFillBlanks,
            ...completedReorders,
            ...generatedVariants,
      ];
      const run = spawnSync("python", ["-X", "utf8", "-c", pythonRunner], {
            input: JSON.stringify(runnable),
            encoding: "utf8",
            maxBuffer: 30 * 1024 * 1024,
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
      const questionsById = new Map(
            runnable.map((question) => [question.id, question]),
      );
      for (const result of results) {
            const question = questionsById.get(result.id);
            console.log(
                  JSON.stringify({
                        id: result.id,
                        kind: result.kind,
                        selectedAnswer: question.selectedAnswer,
                        actual: {
                              stdout: result.stdout
                                    .replace(/\r\n/g, "\n")
                                    .trimEnd(),
                              stderr: result.stderr
                                    .replace(/\r\n/g, "\n")
                                    .trimEnd(),
                              error: result.error,
                        },
                  }),
            );
      }
      console.log(
            `Stage 2 question counts: MCQ=${stage.mcqs.length}, fillBlank=${stage.fillBlanks.length}, reorder=${stage.reorders.length}, codePractice=${stage.codePractices?.length ?? 0}, total=${stage.mcqs.length + stage.fillBlanks.length + stage.reorders.length + (stage.codePractices?.length ?? 0)}.`,
      );
      console.log(
            `Executed ${runnableMcqs.length} standalone MCQ snippets and ${inlineMcqs.length} code fragments from MCQ prompts, ${completedFillBlanks.length} completed fill-blank templates, ${completedReorders.length} correct/accepted reorder snippets, and ${generatedVariants.length} parameterized variants.`,
      );
      const staticQuestions = [
            ...stage.mcqs,
            ...stage.fillBlanks,
            ...stage.reorders,
      ];
      const assessesCounts = new Map(stage.cards.map((card) => [card.id, 0]));
      for (const question of staticQuestions) {
            for (const cardId of question.assesses ?? []) {
                  if (assessesCounts.has(cardId)) {
                        assessesCounts.set(
                              cardId,
                              assessesCounts.get(cardId) + 1,
                        );
                  }
            }
      }
      console.log(
            `Core cards with fewer than two directly assessed static questions (${stage.cards.filter((card) => card.tier === "core" && (assessesCounts.get(card.id) ?? 0) < 2).length}): ${
                  stage.cards
                        .filter(
                              (card) =>
                                    card.tier === "core" &&
                                    (assessesCounts.get(card.id) ?? 0) < 2,
                        )
                        .map(
                              (card) =>
                                    `${card.id}=${assessesCounts.get(card.id) ?? 0}`,
                        )
                        .join(", ") || "none"
            }`,
      );
      console.log(
            `Later cards without a directly assessed static question (${stage.cards.filter((card) => card.tier === "later" && assessesCounts.get(card.id) === 0).length}): ${
                  stage.cards
                        .filter(
                              (card) =>
                                    card.tier === "later" &&
                                    assessesCounts.get(card.id) === 0,
                        )
                        .map((card) => card.id)
                        .join(", ") || "none"
            }`,
      );
      const roadmapStage = buildRoadmapStages().find(
            (roadmap) => roadmap.order === 2,
      );
      const trailingByLesson = roadmapStage.lessons.map((lesson) => {
            const lastContent = lesson.steps.reduce(
                  (last, step, index) =>
                        step.kind === "flashcard" || step.kind === "walkthrough"
                              ? index
                              : last,
                  -1,
            );
            const quizKinds = new Set(["mcq", "fill_blank", "reorder"]);
            const trailingQuestions = lesson.steps
                  .slice(lastContent + 1)
                  .filter((step) => quizKinds.has(step.kind)).length;
            const totalQuizSteps = lesson.steps.filter((step) =>
                  quizKinds.has(step.kind),
            ).length;
            return {
                  lesson: lesson.code,
                  trailingQuestions,
                  totalQuizSteps,
            };
      });
      console.log(
            `Stage 2 lesson quiz tails: ${JSON.stringify(trailingByLesson)}`,
      );
      console.log(
            `Lessons with more than five trailing questions: ${
                  trailingByLesson
                        .filter((lesson) => lesson.trailingQuestions > 5)
                        .map((lesson) => lesson.lesson)
                        .join(", ") || "none"
            }`,
      );
      console.log(
            `Inline-only MCQs executed with prompt-derived fixtures (${mcqsWithoutSnippet.length}): ${mcqsWithoutSnippet.map((question) => question.id).join(", ") || "none"}`,
      );
      console.log(
            "All fill-blank answers were populated from their declared slots; expected errors are captured for answer review. Fixtures are limited to inputs presupposed by each prompt. See docs/question_review.md for outcomes and manual-only prompts.",
      );
}

main().catch((error) => {
      console.error(error);
      process.exitCode = 1;
});
