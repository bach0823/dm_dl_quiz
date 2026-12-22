import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import esbuild from "esbuild";

const ROOT = process.cwd();
const OUTPUT = path.join(ROOT, ".tmp_stage3_question_runner.mjs");

async function loadStage3() {
      const entryCode = `
            export { STAGE_3_BUNDLE } from './src/data/curriculum/stages/stage3.ts';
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
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

questions = json.load(sys.stdin)
results = []
for question in questions:
    stdout = io.StringIO()
    stderr = io.StringIO()
    error = None
    with tempfile.TemporaryDirectory(prefix="stage3-question-") as cwd:
        old_cwd = os.getcwd()
        namespace = {"np": np, "plt": plt, "os": os}
        try:
            os.chdir(cwd)
            plt.close("all")
            plt.rcdefaults()
            with contextlib.redirect_stdout(stdout), contextlib.redirect_stderr(stderr):
                if question.get("setupCode"):
                    exec(compile(question["setupCode"], question["id"] + " setup", "exec"), namespace)
                exec(compile(question["codeSnippet"], question["id"], "exec"), namespace)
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
    })
print(json.dumps(results, ensure_ascii=False))
`;

const mcqFixtures = {
      "q-3-1-1-a": {
            codeSnippet:
                  'fig0 = plt.figure(figsize=(6, 3))\nplt.rcParams["figure.figsize"] = (9, 4)\nfig1 = plt.figure()\nprint(list(fig0.get_size_inches()), list(fig1.get_size_inches()))',
      },
      "q-3-1-3-axis-labels": {
            codeSnippet:
                  'plt.plot([1, 2, 3], [4, 3, 2])\nplt.xlabel("Epoch")\nplt.ylabel("Loss")',
      },
      "q-3-1-1f-gray-print": {
            codeSnippet:
                  'plt.plot([1, 2], [3, 4], linestyle="-", marker="o")\nplt.plot([1, 2], [4, 3], linestyle="--", marker="s")',
      },
      "q-3-1-1e-override": {
            codeSnippet:
                  'plt.rcParams["figure.figsize"] = (9, 4)\nfig = plt.figure(figsize=(4, 4))\nprint(list(fig.get_size_inches()), list(plt.rcParams["figure.figsize"]))',
      },
      "q-3-1-3e-missing-legend": {
            codeSnippet:
                  'plt.plot([1, 2], [0.6, 0.8], label="Train")\nplt.legend()',
      },
      "q-3-1-1b-a": {
            codeSnippet:
                  "incomes = [24000, 31000, 45000, 67000, 92000]\nplt.hist(incomes, bins=3)",
      },
      "q-3-1-2-a": {
            codeSnippet: "plt.plot([1, 2, 3], [3, 4, 5])\nplt.colorbar()",
            expectedError: "RuntimeError",
      },
      "q-3-1-3b-a": {
            codeSnippet:
                  'names = ["Analyst", "Research Scientist"]\nvalues = [62, 88]\nplt.barh(names, values)\nplt.gca().invert_yaxis()',
      },
      "q-3-2-2-b": {
            codeSnippet:
                  "fig, ax = plt.subplots()\nax2 = ax.twinx()\nprint(len(fig.axes))",
      },
      "q-3-2-2-c": {
            codeSnippet:
                  'fig, ax = plt.subplots()\nax.plot([1, 2], [0.8, 0.4])\nax.set(title="Loss", xlabel="Epoch", ylabel="Val")\nprint(ax.get_title(), ax.get_xlabel(), ax.get_ylabel())',
            expectedAnswer: "Tiêu đề và hai nhãn trục của Axes đó",
            expectedStdout: "Loss Epoch Val",
      },
      "q-3-2-3-a": {
            codeSnippet: 'plt.subplot_mosaic([["a", "a"], ["a", "b"]])',
            expectedError: "ValueError",
      },
      "q-3-2-4-a": {
            codeSnippet:
                  'fig, ax = plt.subplots()\nax.barh(["Group A"], [17])\nbar = ax.containers[0][0]\nx = bar.get_width()\ny = bar.get_y() + bar.get_height() / 2\nax.text(x, y, "17", va="center")\nprint(x, y)',
      },
      "q-3-2-4c-a": {
            codeSnippet:
                  'fig, ax = plt.subplots()\nax.bar(["North Region", "West Region"], [8, 5])\nplt.setp(ax.get_xticklabels(), rotation=30, ha="right")\nplt.tight_layout()',
      },
      "q-3-2-4b-a": {
            codeSnippet:
                  "fig, ax = plt.subplots()\nimg = np.zeros((3, 128, 128), dtype=np.uint8)\nax.imshow(img)",
            expectedError: "TypeError",
      },
      "q-3-3-1-a": {
            codeSnippet:
                  'x = np.linspace(-1, 1, 5)\nXX, YY = np.meshgrid(x, x)\nZZ = XX ** 2 + YY ** 2\nfig, ax = plt.subplots()\ncf = ax.contourf(XX, YY, ZZ, levels=6, cmap="viridis")\nax.contour(XX, YY, ZZ, levels=6, colors="black")\nfig.colorbar(cf, ax=ax)',
      },
      "q-3-3-2-b": {
            codeSnippet:
                  "x = np.array([1, 2, 3, 4])\nmean = np.array([0.6, 0.7, 0.8, 0.75])\nlow = mean - 0.05\nhigh = mean + 0.05\nfig, ax = plt.subplots()\nax.errorbar(x, mean, yerr=0.05)\nax.fill_between(x, low, high, alpha=0.2)",
      },
      "q-3-3-2-a": {
            codeSnippet:
                  'fig, ax = plt.subplots()\nax.plot([1, 2, 3], [4, 7, 5])\nax.annotate("Peak", xy=(2, 7), xytext=(1.5, 8), arrowprops={"arrowstyle": "->"})',
      },
      "q-3-1-2c-a": {
            codeSnippet: 'plt.grid(True, linestyle="--", alpha=0.3)',
      },
      "q-3-2-3b-a": {
            codeSnippet:
                  "fig = plt.figure()\ngs = fig.add_gridspec(2, 2, width_ratios=[2, 1])\nax = fig.add_subplot(gs[:, 0])\nprint(len(fig.axes))",
      },
      "q-3-1-1b-bar": {
            codeSnippet:
                  'names = ["Data Engineer", "Research Scientist"]\nvalues = [70, 92]\nplt.barh(names, values)',
      },
      "q-3-1-2-sc": {
            codeSnippet:
                  'sc = plt.scatter([1, 2], [4, 3], s=80, marker="^", edgecolors="black")\nprint(sc.get_sizes().tolist())',
      },
      "q-3-1-3d-close": {
            codeSnippet:
                  'fig = plt.figure()\nplt.plot([1, 2], [3, 4])\nplt.savefig("chart.png")\nplt.close(fig)\nprint(os.path.getsize("chart.png") > 0)',
      },
      "q-3-1-1-line": {
            codeSnippet: "x = [1, 3, 5]\ny = [2, 4, 3]\nplt.plot(x, y)",
      },
      "q-3-1-1-state": {
            codeSnippet:
                  "fig_a = plt.figure()\nplt.plot([1, 2], [3, 4])\nplt.plot([1, 2], [4, 3])\nprint(plt.gcf() is fig_a)",
            expectedAnswer: "Figure hiện hành `fig_a`",
            expectedStdout: "True",
      },
      "q-3-1-3-title": {
            codeSnippet:
                  'plt.plot([1, 2], [0.7, 0.9])\nplt.title("Loss")\nplt.xlabel("Epoch")\nplt.ylabel("Error")',
      },
      "q-3-1-3b-label": {
            codeSnippet:
                  'bars = plt.bar(["East", "West"], [12, 9])\nplt.bar_label(bars)',
      },
      "q-3-1-2-context": {
            codeSnippet:
                  "height = [160, 175, 168]\nweight = [55, 72, 63]\nplt.scatter(height, weight)",
      },
      "q-3-1-2-style": {
            codeSnippet:
                  'plt.scatter([1, 2], [3, 4], marker="s", edgecolors="black", s=100)',
      },
      "q-3-1-2c-grid": {
            codeSnippet: 'plt.grid(True, linestyle=":", alpha=0.25)',
      },
      "q-3-1-3-label-vs-legend": {
            codeSnippet:
                  'plt.plot([1, 2], [0.7, 0.8], label="Validation")\nplt.xlabel("Epoch")\nplt.legend()',
      },
      "q-3-1-3c-nonpositive": {
            codeSnippet: 'plt.yscale("log")\nplt.plot([1, 2, 3], [2, 0, -1])',
      },
      "q-3-2-4d-after-labels": {
            codeSnippet:
                  'fig, ax = plt.subplots()\nax.plot([1, 2], [3, 4])\nplt.tight_layout()\nax.set_xticks([1, 2])\nax.set_xticklabels(["Long first label", "Long second label"], rotation=45)\nplt.tight_layout()',
      },
      "q-3-2-4c-tick-params": {
            codeSnippet:
                  'fig, ax = plt.subplots()\nax.bar(["Long first label", "Long second label"], [3, 4])\nax.tick_params(axis="x", rotation=45)',
      },
      "q-3-2-4b-common-scale": {
            codeSnippet:
                  "fig, axes = plt.subplots(1, 2)\nleft = np.array([[0, 10], [20, 30]])\nright = np.array([[10, 20], [30, 40]])\naxes[0].imshow(left, vmin=0, vmax=40)\naxes[1].imshow(right, vmin=0, vmax=40)",
      },
};

const mcqSetups = {
      "q-3-2-2-a": "n_rows = 1",
};

const fillBlankSetups = {
      "fb-3-1-1": "plt.figure()\nepochs = [1, 2, 3]\nval_acc = [0.6, 0.7, 0.8]",
      "fb-3-1-2": "x1 = [1, 2, 3]\nx2 = [4, 5, 6]\ny_cls = [0, 1, 0]",
      "fb-3-1-3": 'plt.barh(["First", "Second"], [9, 6])',
      "fb-3-2-1": "fig, ax = plt.subplots()",
      "fb-3-2-2": "n = 1",
      "fb-3-2-3": "plt.figure()",
      "fb-3-2-4":
            'fig, ax = plt.subplots()\nax.bar(["A long label", "Another label"], [3, 5])',
      "fb-3-3-1":
            "x = np.linspace(-1, 1, 5)\nXX, YY = np.meshgrid(x, x)\nZZ = XX ** 2 + YY ** 2\nfig, ax = plt.subplots()",
      "fb-3-3-2":
            "epochs = np.array([1, 2, 3])\nlow = np.array([0.4, 0.5, 0.6])\nhigh = np.array([0.6, 0.7, 0.8])\nfig, ax = plt.subplots()",
      "fb-3-2-4b":
            "spec = np.arange(6).reshape(2, 3)\nfig, ax = plt.subplots()",
      "fb-3-1-3c": "plt.figure()\nplt.plot([1, 2], [10, 100])",
      "fb-3-2-2b-limits":
            "fig, ax = plt.subplots()\nax.plot([1, 2], [0.2, 0.8])",
      "fb-3-2-4f-transpose": "img_chw = np.zeros((3, 4, 5))",
};

function completedFillBlank(question) {
      const answers = question.blanks?.map((blank) => blank.answer) ?? [
            question.answer,
      ];
      const placeholderCount =
            question.codeTemplate.match(/___BLANK___/g)?.length ?? 0;
      if (placeholderCount !== answers.length) {
            throw new Error(
                  `${question.id}: ${placeholderCount} placeholders but ${answers.length} answer slots`,
            );
      }
      let answerIndex = 0;
      const codeSnippet = question.codeTemplate.replace(
            /___BLANK___/g,
            () => answers[answerIndex++],
      );
      return {
            id: question.id,
            kind: "fillBlank",
            codeSnippet,
            setupCode: fillBlankSetups[question.id],
            selectedAnswer: answers.join(" | "),
      };
}

async function main() {
      const { STAGE_3_BUNDLE, buildRoadmapStages } = await loadStage3();
      const stage = STAGE_3_BUNDLE;
      const standaloneMcqs = stage.mcqs
            .filter((question) => question.codeSnippet?.trim())
            .map((question) => ({
                  id: question.id,
                  kind: "mcq-codeSnippet",
                  setupCode: mcqSetups[question.id],
                  codeSnippet: question.codeSnippet,
                  expectedError: [
                        "q-3-2-2-a",
                        "q-3-2-1-unpack",
                        "q-3-2-4b-a",
                  ].includes(question.id)
                        ? question.id === "q-3-2-2-a" ||
                          question.id === "q-3-2-4b-a"
                              ? "TypeError"
                              : "AttributeError"
                        : undefined,
                  selectedAnswer: question.options[question.correctIndex],
            }));
      const noStandalone = stage.mcqs.filter(
            (question) => !question.codeSnippet?.trim(),
      );
      const inlineMcqs = Object.entries(mcqFixtures).map(([id, fixture]) => {
            const question = stage.mcqs.find((entry) => entry.id === id);
            if (!question || question.codeSnippet?.trim()) {
                  throw new Error(
                        `${id}: MCQ fixture no longer matches question data`,
                  );
            }
            return {
                  id,
                  kind: "mcq-inline",
                  ...fixture,
                  selectedAnswer: question.options[question.correctIndex],
            };
      });
      const uncoveredMcqs = noStandalone.filter(
            (question) => !mcqFixtures[question.id],
      );
      const staleMcqFixtures = Object.keys(mcqFixtures).filter(
            (id) => !noStandalone.some((question) => question.id === id),
      );
      if (uncoveredMcqs.length || staleMcqFixtures.length) {
            throw new Error(
                  `MCQ runner mapping mismatch; uncovered=${uncoveredMcqs.map((question) => question.id).join(",")}; stale=${staleMcqFixtures.join(",")}`,
            );
      }

      const completedFillBlanks = stage.fillBlanks.map(completedFillBlank);
      const missingFillSetups = stage.fillBlanks.filter(
            (question) => !Object.hasOwn(fillBlankSetups, question.id),
      );
      if (missingFillSetups.length) {
            throw new Error(
                  `Fill-blank setup mapping missing for: ${missingFillSetups.map((question) => question.id).join(", ")}`,
            );
      }
      const completedReorders = stage.reorders.map((question) => ({
            id: question.id,
            kind: "reorder",
            codeSnippet: question.correctLines.join("\n"),
            selectedAnswer: question.correctLines.join("\n"),
      }));

      const runnable = [
            ...standaloneMcqs,
            ...inlineMcqs,
            ...completedFillBlanks,
            ...completedReorders,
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
      const questionById = new Map(
            runnable.map((question) => [question.id, question]),
      );
      const failures = [];
      for (const result of results) {
            const question = questionById.get(result.id);
            const actualError = result.error?.type;
            if (question.expectedError) {
                  if (actualError !== question.expectedError) {
                        failures.push(
                              `${result.id}: expected ${question.expectedError}, got ${actualError ?? "no error"}`,
                        );
                  }
            } else if (actualError) {
                  failures.push(
                        `${result.id}: unexpected ${actualError}: ${result.error.message}`,
                  );
            }
            if (
                  question.expectedAnswer !== undefined &&
                  question.selectedAnswer !== question.expectedAnswer
            ) {
                  failures.push(
                        `${result.id}: expected answer ${JSON.stringify(question.expectedAnswer)}, got ${JSON.stringify(question.selectedAnswer)}`,
                  );
            }
            if (
                  question.expectedStdout !== undefined &&
                  result.stdout.replace(/\\r\\n/g, "\\n").trimEnd() !==
                        question.expectedStdout
            ) {
                  failures.push(
                        `${result.id}: expected stdout ${JSON.stringify(question.expectedStdout)}, got ${JSON.stringify(result.stdout.trimEnd())}`,
                  );
            }
            console.log(
                  JSON.stringify({
                        id: result.id,
                        kind: result.kind,
                        selectedAnswer: question.selectedAnswer,
                        stdout: result.stdout.replace(/\r\n/g, "\n").trimEnd(),
                        stderr: result.stderr.replace(/\r\n/g, "\n").trimEnd(),
                        error: result.error,
                  }),
            );
      }
      if (failures.length) {
            throw new Error(
                  `Question execution failures:\n${failures.join("\n")}`,
            );
      }

      const staticQuestions = [
            ...stage.mcqs,
            ...stage.fillBlanks,
            ...stage.reorders,
      ];
      const assessedCounts = new Map(stage.cards.map((card) => [card.id, 0]));
      for (const question of staticQuestions) {
            for (const cardId of question.assesses ?? []) {
                  if (assessedCounts.has(cardId)) {
                        assessedCounts.set(
                              cardId,
                              assessedCounts.get(cardId) + 1,
                        );
                  }
            }
      }
      const coreGaps = stage.cards.filter(
            (card) =>
                  (card.tier ?? "core") === "core" &&
                  (assessedCounts.get(card.id) ?? 0) < 2,
      );
      const laterGaps = stage.cards.filter(
            (card) =>
                  card.tier === "later" &&
                  (assessedCounts.get(card.id) ?? 0) < 1,
      );
      const roadmapStage = buildRoadmapStages().find(
            (roadmap) => roadmap.order === 3,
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
            return {
                  lesson: lesson.code,
                  hasContent: lesson.steps.some(
                        (step) =>
                              step.kind === "flashcard" ||
                              step.kind === "walkthrough",
                  ),
                  trailingQuestions: lesson.steps
                        .slice(lastContent + 1)
                        .filter((step) => quizKinds.has(step.kind)).length,
                  totalQuizSteps: lesson.steps.filter((step) =>
                        quizKinds.has(step.kind),
                  ).length,
            };
      });
      const overLimit = trailingByLesson.filter(
            (lesson) => lesson.hasContent && lesson.trailingQuestions > 5,
      );
      console.log(
            `Stage 3 counts: MCQ=${stage.mcqs.length}, fillBlank=${stage.fillBlanks.length}, reorder=${stage.reorders.length}, codePractice=${stage.codePractices?.length ?? 0}, total=${staticQuestions.length + (stage.codePractices?.length ?? 0)}.`,
      );
      console.log(
            `Executed ${standaloneMcqs.length} MCQ codeSnippet fields, ${inlineMcqs.length} inline MCQ fixtures, ${completedFillBlanks.length} completed fill-blank templates, and ${completedReorders.length} correct-order reorder snippets.`,
      );
      console.log(
            `Direct-assessment gaps: core=${coreGaps.map((card) => `${card.id}=${assessedCounts.get(card.id)}`).join(", ") || "none"}; later=${laterGaps.map((card) => card.id).join(", ") || "none"}.`,
      );
      console.log(
            `Stage 3 interleaving (buildRoadmapStages/buildInterleavedSteps): ${JSON.stringify(trailingByLesson)}.`,
      );
      console.log(
            `Card-based lessons above five trailing questions: ${overLimit.map((lesson) => lesson.lesson).join(", ") || "none"}.`,
      );
      if (coreGaps.length || laterGaps.length || overLimit.length) {
            throw new Error("Stage 3 assessment or interleaving audit failed.");
      }
}

main().catch((error) => {
      console.error(error);
      process.exitCode = 1;
});
