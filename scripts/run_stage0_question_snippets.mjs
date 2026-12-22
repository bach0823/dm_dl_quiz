import fs from "node:fs";

import path from "node:path";
import { spawnSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import esbuild from "esbuild";

const ROOT = process.cwd();
const OUTPUT = path.join(ROOT, ".tmp_stage0_question_runner.mjs");

async function loadStage0() {
      const entryCode = `export { STAGE_0_BUNDLE } from './src/data/curriculum/stages/stage0.ts';`;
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
import tempfile
import sys

questions = json.load(sys.stdin)
results = []
original_input = builtins.input
for question in questions:
    output = io.StringIO()
    error = None
    with tempfile.TemporaryDirectory(prefix="stage0-question-") as cwd:
        old_cwd = os.getcwd()
        try:
            os.chdir(cwd)
            builtins.input = (
                (lambda prompt="": "20")
                if question["id"] == "q-0-1-1c-a"
                else original_input
            )
            with contextlib.redirect_stdout(output):
                exec(compile(question["codeSnippet"], question["id"], "exec"), {})
        except BaseException as exc:
            error = {"type": type(exc).__name__, "message": str(exc)}
        finally:
            os.chdir(old_cwd)
    results.append({"id": question["id"], "stdout": output.getvalue(), "error": error})
print(json.dumps(results, ensure_ascii=False))
`;

async function main() {
      const { STAGE_0_BUNDLE } = await loadStage0();
      const detailIndex = process.argv.indexOf("--details");
      if (detailIndex >= 0) {
            const ids = new Set(process.argv.slice(detailIndex + 1));
            const cards = new Map(
                  STAGE_0_BUNDLE.cards.map((card) => [card.id, card]),
            );
            const selected = STAGE_0_BUNDLE.mcqs
                  .filter((question) => ids.has(question.id))
                  .map((question) => ({
                        question,
                        relatedCards: (question.assesses ?? []).map((id) => {
                              const card = cards.get(id);
                              return (
                                    card && {
                                          id: card.id,
                                          term: card.term,
                                          meaning: card.meaning,
                                          beginnerGotcha: card.beginnerGotcha,
                                          exampleFromNotebook:
                                                card.exampleFromNotebook,
                                    }
                              );
                        }),
                  }));
            console.log(JSON.stringify(selected, null, 2));
            return;
      }

      const onlyIndex = process.argv.indexOf("--only");
      const onlyIds =
            onlyIndex >= 0 ? new Set(process.argv.slice(onlyIndex + 1)) : null;
      const questions = STAGE_0_BUNDLE.mcqs.filter(
            (question) =>
                  typeof question.codeSnippet === "string" &&
                  question.codeSnippet.trim() &&
                  (!onlyIds || onlyIds.has(question.id)),
      );
      const run = spawnSync("python", ["-X", "utf8", "-c", pythonRunner], {
            input: JSON.stringify(questions),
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
      for (const result of results) {
            const stdout = JSON.stringify(
                  result.stdout.replace(/\r\n/g, "\n").trimEnd(),
            );
            const outcome = result.error
                  ? `${stdout === '""' ? "" : `stdout=${stdout}; `}${result.error.type}: ${result.error.message}`
                  : stdout;
            console.log(`${result.id}\t${outcome}`);
      }
      console.log(`Executed ${results.length} Stage 0 MCQ code snippets.`);
}

main().catch((error) => {
      console.error(error);
      process.exitCode = 1;
});
