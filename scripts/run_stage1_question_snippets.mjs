import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import esbuild from "esbuild";

const ROOT = process.cwd();
const OUTPUT = path.join(ROOT, ".tmp_stage1_question_runner.mjs");

async function loadStage1() {
      const entryCode = `export { STAGE_1_BUNDLE } from './src/data/curriculum/stages/stage1.ts';`;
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
import builtins
import contextlib
import io
import json
import os
import sys
import tempfile

questions = json.load(sys.stdin)
results = []
for question in questions:
    stdout = io.StringIO()
    stderr = io.StringIO()
    error = None
    with tempfile.TemporaryDirectory(prefix="stage1-question-") as cwd:
        old_cwd = os.getcwd()
        try:
            os.chdir(cwd)
            with contextlib.redirect_stdout(stdout), contextlib.redirect_stderr(stderr):
                namespace = {}
                if question.get("setupCode"):
                    exec(compile(question["setupCode"], question["id"] + " setup", "exec"), namespace)
                exec(compile(question["codeSnippet"], question["id"], "exec"), namespace)
        except BaseException as exc:
            error = {"type": type(exc).__name__, "message": str(exc)}
        finally:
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

async function main() {
      const { STAGE_1_BUNDLE } = await loadStage1();
      const onlyIndex = process.argv.indexOf("--only");
      const onlyIds =
            onlyIndex >= 0 ? new Set(process.argv.slice(onlyIndex + 1)) : null;
      const selected = STAGE_1_BUNDLE.mcqs.filter(
            (question) => !onlyIds || onlyIds.has(question.id),
      );
      const runnableMcqs = selected
            .filter(
                  (question) =>
                        typeof question.codeSnippet === "string" &&
                        question.codeSnippet.trim(),
            )
            .map((question) => ({
                  id: question.id,
                  kind: "mcq",
                  codeSnippet: question.codeSnippet,
                  selectedAnswer: question.options[question.correctIndex],
            }));
      const withoutSnippet = selected.filter(
            (question) => !question.codeSnippet?.trim(),
      );
      const fillBlankSetups = {
            "fb-1-1-1": 'CODE_COLUMNS = ["audio", "label"]',
            "fb-1-1-2": 'rows = [("alpha", 0.7), ("beta", 0.9)]',
            "fb-1-1-3":
                  "import random\nRATE_RANGE = (0.8, 1.2)\ny_true = [0]\ny_pred = [0]\ncm_args = {}\nplot_cm = lambda *args, **kwargs: None",
            "fb-1-2-1": "ids = [10, 20]",
            "fb-1-2-2": "scores = [5, 15, 20]",
            "fb-1-3-2":
                  "list_a = [1]\nlist_b = [2]\nprocess = lambda item: None",
            "fb-1-3-3":
                  'from enum import Enum\nclass Split(Enum):\n    TRAIN = "train"',
            "fb-1-3-6": "import pytest\nmean_score = 0.75",
            "fb-1-3-7": "import argparse\nparser = argparse.ArgumentParser()",
            "fb-1-3-1b": 'labels = ["a", "b", "a"]',
            "fb-1-3-1d": 'name = "run_12_files"',
            "fb-1-4-2":
                  "class BaseBlock:\n    def __init__(self):\n        pass",
            "fb-1-3-6b":
                  'import unittest\nself = unittest.TestCase()\ndef parse_pos(value):\n    number = int(value)\n    if number < 0:\n        raise ValueError("must be non-negative")\n    return number',

            "fb-1-3-1g-pkg":
                  'import os\nos.makedirs("raw", exist_ok=True)\nos.makedirs("bak", exist_ok=True)\nwith open("raw/a.wav", "wb") as source:\n    source.write(b"fixture")',
      };
      const completedFillBlanks = STAGE_1_BUNDLE.fillBlanks.map((question) => {
            const answers = question.blanks?.map((blank) => blank.answer) ?? [
                  question.answer,
            ];
            let index = 0;
            const codeSnippet = question.codeTemplate.replace(
                  /___BLANK___/g,
                  () => answers[index++],
            );
            if (index !== answers.length) {
                  throw new Error(
                        `${question.id}: placeholder count does not match its answer slots`,
                  );
            }
            const runnableCode =
                  question.id === "fb-1-3-3b"
                        ? `${codeSnippet}\n    pass`
                        : codeSnippet;
            return {
                  id: question.id,
                  kind: "fillBlank",
                  codeSnippet: runnableCode,
                  setupCode: fillBlankSetups[question.id],
                  selectedAnswer: codeSnippet,
            };
      });
      const completedReorders = STAGE_1_BUNDLE.reorders.map((question) => ({
            id: question.id,
            kind: "reorder",
            codeSnippet: question.correctLines.join("\n"),
            setupCode:
                  question.id === "ro-1-2-4" ? "import functools" : undefined,
            selectedAnswer: question.correctLines.join("\n"),
      }));
      const runnable = [
            ...runnableMcqs,
            ...completedFillBlanks,
            ...completedReorders,
      ];
      const run = spawnSync("python", ["-X", "utf8", "-c", pythonRunner], {
            input: JSON.stringify(runnable),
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

      const results = JSON.parse(run.stdout);
      const questionsById = new Map(
            runnable.map((question) => [question.id, question]),
      );
      for (const result of results) {
            const question = questionsById.get(result.id);
            const actual = {
                  stdout: result.stdout.replace(/\r\n/g, "\n").trimEnd(),
                  stderr: result.stderr.replace(/\r\n/g, "\n").trimEnd(),
                  error: result.error,
            };
            console.log(
                  JSON.stringify({
                        id: result.id,
                        kind: result.kind,
                        selectedAnswer: question.selectedAnswer,
                        actual,
                  }),
            );
      }
      console.log(
            `Executed ${runnableMcqs.length} MCQ snippets, ${completedFillBlanks.length} completed fill-blank templates, and ${completedReorders.length} correct-order reorder snippets.`,
      );
      console.log(
            `MCQs without standalone code snippets (${withoutSnippet.length}): ${withoutSnippet.map((q) => q.id).join(", ") || "none"}`,
      );
      console.log(
            "Fill blanks are populated from their declared answer slots; independent prompt inputs and imports are not invented. Expected exceptions are reported for manual review, not treated as runner failures.",
      );
}

main().catch((error) => {
      console.error(error);
      process.exitCode = 1;
});
