import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import esbuild from "esbuild";

const ROOT = process.cwd();
const OUTPUT = path.join(ROOT, ".tmp_stage5_question_runner.mjs");

async function loadStage5() {
      const entryCode = `
            export { STAGE_5_BUNDLE } from './src/data/curriculum/stages/stage5.ts';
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
import tempfile
import sys

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np
import pandas as pd
import seaborn as sns

questions = json.load(sys.stdin)
results = []
for question in questions:
    stdout = io.StringIO()
    stderr = io.StringIO()
    error = None
    namespace = {"np": np, "pd": pd, "sns": sns, "plt": plt}
    with tempfile.TemporaryDirectory(prefix="stage5-question-") as cwd:
        old_cwd = os.getcwd()
        try:
            os.chdir(cwd)
            with contextlib.redirect_stdout(stdout), contextlib.redirect_stderr(stderr):
                if question.get("setupCode"):
                    exec(compile(question["setupCode"], question["id"] + " setup", "exec"), namespace)
                exec(compile(question["codeSnippet"], question["id"], "exec"), namespace)
                if question.get("checkCode"):
                    exec(compile(question["checkCode"], question["id"] + " check", "exec"), namespace)
        except BaseException as exc:
            error = {"type": type(exc).__name__, "message": str(exc)}
        finally:
            plt.close("all")
            os.chdir(old_cwd)
    results.append({
        "id": question["id"],
        "kind": question["kind"],
        "stdout": stdout.getvalue(),
        "stderr": stderr.getvalue(),
        "error": error,
        "expectedError": question.get("expectedError"),
    })
print(json.dumps({
    "python": sys.version.split()[0],
    "seaborn": sns.__version__,
    "pandas": pd.__version__,
    "matplotlib": matplotlib.__version__,
    "results": results,
}, ensure_ascii=False))
`;

const fillBlankSetups = {
      "fb-5-1-1":
            'clips = pd.DataFrame({"species": ["lynx", "lynx", "owl", "owl"], "partition": ["train", "valid", "train", "valid"]})',
      "fb-5-1-1b": 'trips = pd.DataFrame({"delay_min": [2, 4, 6, 8, 10, 12]})',
      "fb-5-1-2":
            "cm_norm = np.array([[0.75, 0.25], [0.40, 0.60]])\nfig, ax = plt.subplots()",
      "fb-5-1-2b":
            'df = pd.DataFrame({"class_name": ["fox", "fox", "owl", "owl"], "duration": [1.4, 2.2, 3.1, 4.0], "split": ["train", "valid", "train", "valid"]})',
      "fb-5-1-2c":
            'df = pd.DataFrame({"hours": [1, 2, 4], "score": [52, 61, 78], "group": ["A", "A", "B"]})',
      "fb-5-1-4":
            'df = pd.DataFrame({"hours": [1, 2, 1, 2, 1, 2, 1, 2], "score": [50, 55, 60, 65, 52, 58, 63, 69], "split": ["train"] * 4 + ["valid"] * 4, "group": ["A", "A", "B", "B"] * 2})',
};

const reorderSetups = {
      "ro-5-1-1":
            'df = pd.DataFrame({"class": ["lynx", "lynx", "owl"], "split": ["train", "valid", "train"]})',
};

const mcqChecks = {
      "q-5-1-0a":
            "assert list(long.columns) == ['station', 'measure', 'value'] and list(wide.columns) == ['station', 'temp', 'humidity']",
      "q-5-1-0-observations":
            "assert len(listening) == 3 and listening['clip'].iloc[0] == listening['clip'].iloc[1] and listening['device'].iloc[0] != listening['device'].iloc[1]",
      "q-5-1-0b-mapping":
            "assert len(fig.axes) == 2 and len(axes[1].containers) > 0 and len(axes[0].containers) == 0",
      "q-5-1-1b-a": "assert len(ax.lines) == 2",
      "q-5-1-1b-b":
            "assert len(ax.patches) == 3 and sum(patch.get_height() for patch in ax.patches) == 6",
      "q-5-1-2-b":
            "assert len(axes[0].lines) > 0 and len(axes[1].patches) == 2",
      "q-5-1-2b-a":
            "assert len(axes[0].collections) > 0 and len(axes[1].lines) > 0",
      "q-5-1-2c-mean":
            "assert [patch.get_height() for patch in ax.patches] == [5, 5]",
      "q-5-1-2d-duplicate-x":
            "points = next(line.get_xydata() for line in ax.lines if line.get_marker() == 'o')\nassert np.allclose(points, [[3, 6], [5, 5]])",
      "q-5-1-3-b": "assert len(ax.texts) == 0",
      "q-5-1-4-a":
            "assert type(g).__name__ == 'FacetGrid' and g.axes.shape == (1, 2)",
};

const expectedErrors = {
      "q-5-1-1-a": "TypeError",
      "q-5-1-2-a": "ValueError",
};

function completeFillBlank(question) {
      const answers = question.blanks?.length
            ? question.blanks.map((blank) => blank.answer)
            : [question.answer];
      let blankIndex = 0;
      const completed = question.codeTemplate.replace(/___BLANK___/g, () => {
            const answer = answers[blankIndex];
            blankIndex += 1;
            return answer ?? "";
      });
      if (blankIndex !== answers.length || /___BLANK___/.test(completed)) {
            throw new Error(`${question.id}: blank/answer count mismatch`);
      }
      return completed;
}

async function main() {
      const { STAGE_5_BUNDLE, buildRoadmapStages } = await loadStage5();
      const bundle = STAGE_5_BUNDLE;
      const questions = [
            ...bundle.mcqs,
            ...bundle.fillBlanks,
            ...bundle.reorders,
      ];
      const assessedCountByCard = new Map();
      for (const question of questions) {
            for (const cardId of new Set(question.assesses ?? [])) {
                  assessedCountByCard.set(
                        cardId,
                        (assessedCountByCard.get(cardId) ?? 0) + 1,
                  );
            }
      }
      const missingCore = bundle.cards
            .filter(
                  (card) =>
                        card.tier === "core" &&
                        (assessedCountByCard.get(card.id) ?? 0) < 2,
            )
            .map(
                  (card) =>
                        `${card.id} (${assessedCountByCard.get(card.id) ?? 0})`,
            );
      const missingLater = bundle.cards
            .filter(
                  (card) =>
                        card.tier === "later" &&
                        (assessedCountByCard.get(card.id) ?? 0) < 1,
            )
            .map(
                  (card) =>
                        `${card.id} (${assessedCountByCard.get(card.id) ?? 0})`,
            );
      const invalidBlankCounts = bundle.fillBlanks
            .map((question) => {
                  const placeholders =
                        question.codeTemplate.match(/___BLANK___/g)?.length ??
                        0;
                  const slots = question.blanks?.length ?? 1;
                  return placeholders === slots
                        ? null
                        : `${question.id}: placeholders=${placeholders}, answerSlots=${slots}`;
            })
            .filter(Boolean);

      if (
            missingCore.length ||
            missingLater.length ||
            invalidBlankCounts.length
      ) {
            throw new Error(
                  JSON.stringify({
                        missingCore,
                        missingLater,
                        invalidBlankCounts,
                  }),
            );
      }
      if (bundle.mcqs.some((question) => !question.codeSnippet?.trim())) {
            throw new Error(
                  "Every Stage 5 MCQ must have an executable codeSnippet for this runner",
            );
      }

      const executableQuestions = [
            ...bundle.mcqs.map((question) => ({
                  id: question.id,
                  kind: "MCQ",
                  codeSnippet: question.codeSnippet,
                  checkCode: mcqChecks[question.id],
                  expectedError: expectedErrors[question.id],
            })),
            ...bundle.fillBlanks.map((question) => ({
                  id: question.id,
                  kind: "fill-blank",
                  codeSnippet: completeFillBlank(question),
                  setupCode: fillBlankSetups[question.id],
            })),
            ...bundle.reorders.flatMap((question) => {
                  const orders = [
                        question.correctLines,
                        ...(question.acceptedLineOrders ?? []),
                  ];
                  return orders.map((lines, index) => ({
                        id: question.id + (index ? ` accepted-${index}` : ""),
                        kind: "reorder",
                        codeSnippet: lines.join("\n"),
                        setupCode: reorderSetups[question.id],
                  }));
            }),
      ];
      if (Object.keys(fillBlankSetups).length !== bundle.fillBlanks.length) {
            throw new Error(
                  "Fill-blank setup list does not cover exactly the Stage 5 fill blanks",
            );
      }
      if (Object.keys(reorderSetups).length !== bundle.reorders.length) {
            throw new Error(
                  "Reorder setup list does not cover exactly the Stage 5 reorders",
            );
      }

      const stage = buildRoadmapStages({}, "all", false).find(
            (item) => item.order === 5,
      );
      const interleaving = (stage?.lessons ?? []).map((lesson) => {
            const teachingIndexes = lesson.steps
                  .map((step, index) => ({ step, index }))
                  .filter(
                        ({ step }) =>
                              step.kind === "flashcard" ||
                              step.kind === "walkthrough",
                  )
                  .map(({ index }) => index);
            const lastTeachingIndex = teachingIndexes.at(-1) ?? -1;
            const trailingSteps = lesson.steps
                  .slice(lastTeachingIndex + 1)
                  .filter(
                        (step) =>
                              step.kind === "mcq" ||
                              step.kind === "fill_blank" ||
                              step.kind === "reorder",
                  );
            const quizSteps = lesson.steps.filter(
                  (step) =>
                        step.kind === "mcq" ||
                        step.kind === "fill_blank" ||
                        step.kind === "reorder",
            );
            return {
                  lesson: lesson.code,
                  moduleQuiz: lesson.isModuleQuiz === true,
                  trailing: trailingSteps.length,
                  trailingIds: trailingSteps.map((step) => step.question.id),
                  quizSteps: quizSteps.length,
            };
      });
      if (interleaving.some((item) => item.trailing > 5 && !item.moduleQuiz)) {
            throw new Error(
                  `More than five trailing quiz items in a card-based lesson: ${JSON.stringify(interleaving)}`,
            );
      }

      const run = spawnSync("python", ["-X", "utf8", "-c", pythonRunner], {
            input: JSON.stringify(executableQuestions),
            encoding: "utf8",
            maxBuffer: 20 * 1024 * 1024,
            timeout: 120_000,
      });
      if (run.error || run.status !== 0) {
            throw (
                  run.error ??
                  new Error(
                        `Python exited with status ${run.status}: ${run.stderr}`,
                  )
            );
      }
      const execution = JSON.parse(run.stdout);
      let failures = 0;
      for (const result of execution.results) {
            const expectedError = result.expectedError ?? null;
            const matched = result.error
                  ? result.error.type === expectedError
                  : expectedError === null;
            if (!matched) failures += 1;
            const status = matched ? "PASS" : "FAIL";
            const outcome = result.error
                  ? `${result.error.type}: ${result.error.message}`
                  : JSON.stringify(
                          result.stdout.replace(/\r\n/g, "\n").trimEnd(),
                    );
            console.log(`${status}\t${result.id}\t${outcome}`);
      }

      console.log(
            `Environment: Python ${execution.python}; Seaborn ${execution.seaborn}; Pandas ${execution.pandas}; Matplotlib ${execution.matplotlib}`,
      );
      console.log(
            `Question counts: ${JSON.stringify({ mcq: bundle.mcqs.length, fillBlank: bundle.fillBlanks.length, reorder: bundle.reorders.length, codePractice: (bundle.codePractices ?? []).length, total: questions.length })}`,
      );
      console.log(
            `Direct-assessment gaps: core=${missingCore.length ? missingCore.join(", ") : "none"}; later=${missingLater.length ? missingLater.join(", ") : "none"}`,
      );
      console.log(
            `Fill-blank placeholder/slot mismatches: ${invalidBlankCounts.length ? invalidBlankCounts.join("; ") : "none"}`,
      );
      console.log(`Interleaving: ${JSON.stringify(interleaving)}`);
      console.log(
            `Executed ${bundle.mcqs.length} MCQ snippets, ${bundle.fillBlanks.length} completed fill blanks, and ${executableQuestions.length - bundle.mcqs.length - bundle.fillBlanks.length} reorder orders; failures=${failures}.`,
      );
      if (failures) process.exitCode = 1;
}

main().catch((error) => {
      console.error(error);
      process.exitCode = 1;
});
