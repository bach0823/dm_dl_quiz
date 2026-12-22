import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import esbuild from "esbuild";

const root = process.cwd();
const bundlePath = path.join(root, ".tmp_stage1_blind_bundle.mjs");
const entry = `export { STAGE_1_BUNDLE } from './src/data/curriculum/stages/stage1.ts';`;

async function loadStage1() {
      await esbuild.build({
            stdin: { contents: entry, resolveDir: root, loader: "ts" },
            bundle: true,
            platform: "node",
            format: "esm",
            outfile: bundlePath,
            logLevel: "silent",
      });
      try {
            return (
                  await import(
                        `${pathToFileURL(bundlePath).href}?t=${Date.now()}`
                  )
            ).STAGE_1_BUNDLE;
      } finally {
            fs.rmSync(bundlePath, { force: true });
      }
}

function seededShuffle(values, seedText) {
      let seed = 2166136261;
      for (const character of seedText) {
            seed = Math.imul(seed ^ character.charCodeAt(0), 16777619) >>> 0;
      }
      const result = [...values];
      const random = () => {
            seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
            return seed / 0x100000000;
      };
      for (let index = result.length - 1; index > 0; index--) {
            const swapIndex = Math.floor(random() * (index + 1));
            [result[index], result[swapIndex]] = [
                  result[swapIndex],
                  result[index],
            ];
      }
      return result;
}

function createBlindQuestions(bundle) {
      return [
            ...bundle.mcqs.map((question) => ({
                  id: question.id,
                  type: "mcq",
                  prompt: question.prompt,
                  ...(question.codeSnippet
                        ? { codeSnippet: question.codeSnippet }
                        : {}),
                  options: question.options,
            })),
            ...bundle.fillBlanks.map((question) => ({
                  id: question.id,
                  type: "fillBlank",
                  prompt: question.prompt,
                  codeTemplate: question.codeTemplate,
                  choices: question.choices,
                  blankCount:
                        question.codeTemplate.match(/___BLANK___/g)?.length ??
                        0,
            })),
            ...bundle.reorders.map((question) => ({
                  id: question.id,
                  type: "reorder",
                  prompt: question.prompt,
                  lines: seededShuffle(question.correctLines, question.id),
            })),
      ];
}

function verifyBlindPayload(items) {
      const forbidden = new Set([
            "correctIndex",
            "correctIndices",
            "correctLines",
            "answer",
            "answers",
            "acceptedAnswers",
            "blanks",
            "explanation",
            "hint",
      ]);
      const visit = (value) => {
            if (Array.isArray(value)) return value.forEach(visit);
            if (!value || typeof value !== "object") return;
            for (const [key, child] of Object.entries(value)) {
                  if (forbidden.has(key))
                        throw new Error(
                              `Blind export leaked forbidden field: ${key}`,
                        );
                  visit(child);
            }
      };
      visit(items);
}

function sameLines(actual, expected) {
      return (
            Array.isArray(actual) &&
            actual.length === expected.length &&
            actual.every(
                  (line, index) => line.trimEnd() === expected[index].trimEnd(),
            )
      );
}

function comparePredictions(bundle, questions, predictions) {
      const byId = new Map(
            questions.map((question) => [question.id, question]),
      );
      const predictionById = new Map(
            predictions.map((prediction) => [prediction.id, prediction]),
      );
      const failures = [];
      const missing = [];
      const extra = [...predictionById.keys()].filter((id) => !byId.has(id));
      const sourceById = new Map([
            ...bundle.mcqs.map((question) => [question.id, question]),
            ...bundle.fillBlanks.map((question) => [question.id, question]),
            ...bundle.reorders.map((question) => [question.id, question]),
      ]);

      for (const question of questions) {
            const prediction = predictionById.get(question.id);
            if (!prediction) {
                  missing.push(question.id);
                  continue;
            }
            const source = sourceById.get(question.id);
            let correct = false;
            let expected;
            if (question.type === "mcq") {
                  const actualIndexes =
                        prediction.choiceIndexes ??
                        (Number.isInteger(prediction.choiceIndex)
                              ? [prediction.choiceIndex]
                              : []);
                  const expectedIndexes = source.correctIndices?.length
                        ? source.correctIndices
                        : [source.correctIndex];
                  expected = expectedIndexes;
                  correct =
                        actualIndexes.length === expectedIndexes.length &&
                        [...actualIndexes]
                              .sort((a, b) => a - b)
                              .every(
                                    (value, index) =>
                                          value ===
                                          [...expectedIndexes].sort(
                                                (a, b) => a - b,
                                          )[index],
                              );
            } else if (question.type === "fillBlank") {
                  const actual = prediction.answers ?? [];
                  const expectedSlots = source.blanks?.length
                        ? source.blanks.map((blank) => ({
                                answer: blank.answer,
                                accepted: blank.acceptedAnswers ?? [],
                          }))
                        : [
                                {
                                      answer: source.answer,
                                      accepted: source.acceptedAnswers ?? [],
                                },
                          ];
                  expected = expectedSlots.map((slot) => slot.answer);
                  correct =
                        actual.length === expectedSlots.length &&
                        actual.every((value, index) => {
                              const normalized = String(value).trim();
                              return [
                                    expectedSlots[index].answer,
                                    ...expectedSlots[index].accepted,
                              ].some(
                                    (answer) =>
                                          String(answer).trim() === normalized,
                              );
                        });
            } else {
                  const validOrders = [
                        source.correctLines,
                        ...(source.acceptedLineOrders ?? []),
                  ];
                  expected = validOrders[0];
                  correct = validOrders.some((lines) =>
                        sameLines(prediction.lines, lines),
                  );
            }
            if (!correct) {
                  failures.push({
                        id: question.id,
                        type: question.type,
                        predicted: prediction,
                        expected,
                  });
            }
      }
      return {
            total: questions.length,
            correct: questions.length - missing.length - failures.length,
            failures,
            missing,
            extra,
      };
}

async function main() {
      const mode = process.argv[2] ?? "export";
      const bundle = await loadStage1();
      const questions = createBlindQuestions(bundle);
      verifyBlindPayload(questions);

      if (mode === "export") {
            const outputArg = process.argv.find((argument) =>
                  argument.startsWith("--out="),
            );
            const formatArg = process.argv.find((argument) =>
                  argument.startsWith("--format="),
            );
            const payload =
                  formatArg?.slice("--format=".length) === "ndjson"
                        ? questions
                                .map((question) => JSON.stringify(question))
                                .join("\n") + "\n"
                        : JSON.stringify(questions, null, 2) + "\n";
            if (outputArg)
                  fs.writeFileSync(
                        path.resolve(root, outputArg.slice("--out=".length)),
                        payload,
                  );
            else process.stdout.write(payload);
            return;
      }

      if (mode === "compare") {
            const predictionPath = process.argv[3];
            if (!predictionPath)
                  throw new Error(
                        "Usage: node scripts/blind_stage1_question_audit.mjs compare <predictions.json>",
                  );
            const predictions = JSON.parse(
                  fs.readFileSync(path.resolve(root, predictionPath), "utf8"),
            );
            const result = comparePredictions(bundle, questions, predictions);
            console.log(JSON.stringify(result, null, 2));
            if (
                  result.failures.length ||
                  result.missing.length ||
                  result.extra.length
            )
                  process.exitCode = 1;
            return;
      }

      throw new Error(`Unknown mode: ${mode}`);
}

main().catch((error) => {
      console.error(error);
      process.exitCode = 1;
});
