import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import esbuild from "esbuild";

const root = process.cwd();
const output = path.join(root, ".tmp_stage1_coverage_audit.mjs");
const entry = `
  export { ALL_STAGE_BUNDLES } from './src/data/curriculum/stages/index.ts';
  export { buildRoadmapStages } from './src/lib/roadmap.ts';
`;

try {
      await esbuild.build({
            stdin: { contents: entry, resolveDir: root, loader: "ts" },
            bundle: true,
            platform: "node",
            format: "esm",
            outfile: output,
            logLevel: "silent",
      });
      const { ALL_STAGE_BUNDLES, buildRoadmapStages } = await import(
            `${pathToFileURL(output).href}?t=${Date.now()}`
      );
      const bundle = ALL_STAGE_BUNDLES.find((stage) => stage.stageOrder === 1);
      if (!bundle) throw new Error("Stage 1 bundle was not found");

      const questions = [
            ...bundle.mcqs,
            ...bundle.fillBlanks,
            ...bundle.reorders,
            ...(bundle.codePractices ?? []),
      ];
      const countByType = {
            mcq: bundle.mcqs.length,
            fillBlank: bundle.fillBlanks.length,
            reorder: bundle.reorders.length,
            codePractice: (bundle.codePractices ?? []).length,
      };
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

      console.log(
            `Stage 1 cards: ${bundle.cards.length} (core=${bundle.cards.filter((card) => card.tier === "core").length}, later=${bundle.cards.filter((card) => card.tier === "later").length})`,
      );
      console.log(
            `Question counts: ${JSON.stringify(countByType)}; total=${Object.values(countByType).reduce((sum, count) => sum + count, 0)}`,
      );
      console.log(
            `Core cards below 2 directly assessed questions: ${missingCore.length ? missingCore.join(", ") : "none"}`,
      );
      console.log(
            `Later cards with no directly assessed question: ${missingLater.length ? missingLater.join(", ") : "none"}`,
      );
      console.log(
            `Fill-blank placeholder/slot mismatches: ${invalidBlankCounts.length ? invalidBlankCounts.join("; ") : "none"}`,
      );

      const stage = buildRoadmapStages({}, "all", false).find(
            (item) => item.order === 1,
      );
      for (const lesson of stage?.lessons ?? []) {
            const teachingIndexes = lesson.steps
                  .map((step, index) => ({ step, index }))
                  .filter(
                        ({ step }) =>
                              step.kind === "flashcard" ||
                              step.kind === "walkthrough",
                  )
                  .map(({ index }) => index);
            const lastTeachingIndex = teachingIndexes.at(-1) ?? -1;
            const trailingQuizCount = lesson.steps
                  .slice(lastTeachingIndex + 1)
                  .filter(
                        (step) =>
                              step.kind === "mcq" ||
                              step.kind === "fill_blank" ||
                              step.kind === "reorder",
                  ).length;
            const quizCount = lesson.steps.filter(
                  (step) =>
                        step.kind === "mcq" ||
                        step.kind === "fill_blank" ||
                        step.kind === "reorder",
            ).length;
            console.log(
                  `Interleaving ${lesson.code}${lesson.isModuleQuiz ? " (module quiz)" : ""}: trailing=${trailingQuizCount}, totalQuiz=${quizCount}, steps=${lesson.steps.length}`,
            );
      }

      if (
            missingCore.length ||
            missingLater.length ||
            invalidBlankCounts.length
      ) {
            process.exitCode = 1;
      }
} finally {
      fs.rmSync(output, { force: true });
}
