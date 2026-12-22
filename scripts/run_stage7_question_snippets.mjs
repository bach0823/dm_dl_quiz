import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import esbuild from "esbuild";

const ROOT = process.cwd();
const OUTPUT = path.join(ROOT, ".tmp_stage7_question_runner.mjs");
const ROADMAP_OUTPUT = path.join(ROOT, ".tmp_stage7_roadmap_runner.mjs");

async function loadBundle(entryCode, outfile) {
      await esbuild.build({
            stdin: { contents: entryCode, resolveDir: ROOT, loader: "ts" },
            bundle: true,
            platform: "node",
            format: "esm",
            outfile,
            logLevel: "silent",
      });
      try {
            return await import(
                  `${pathToFileURL(outfile).href}?t=${Date.now()}`
            );
      } finally {
            fs.rmSync(outfile, { force: true });
      }
}

async function loadStage7() {
      return loadBundle(
            `
            export { STAGE_7_BUNDLE } from './src/data/curriculum/stages/stage7.ts';
            export { generateAllParameterizedVariants } from './src/data/curriculum/parameterizedGenerators.ts';
      `,
            OUTPUT,
      );
}

async function loadRoadmap() {
      return loadBundle(
            `export { buildRoadmapStages } from './src/lib/roadmap.ts';`,
            ROADMAP_OUTPUT,
      );
}

const pythonRunner = String.raw`
import contextlib
import io
import json
import os
import sys
import tempfile

import librosa
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np
import soundfile as sf

questions = json.load(sys.stdin)
results = []
for question in questions:
    stdout = io.StringIO()
    stderr = io.StringIO()
    error = None
    namespace = {"np": np, "librosa": librosa, "plt": plt, "sf": sf, "os": os}
    with tempfile.TemporaryDirectory(prefix="stage7-question-") as cwd:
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
        "selectedAnswer": question.get("selectedAnswer"),
        "stdout": stdout.getvalue(),
        "stderr": stderr.getvalue(),
        "error": error,
        "expectedError": question.get("expectedError"),
    })
print(json.dumps({
    "python": sys.version.split()[0],
    "numpy": np.__version__,
    "librosa": librosa.__version__,
    "soundfile": sf.__version__,
    "matplotlib": matplotlib.__version__,
    "results": results,
}, ensure_ascii=False))
`;

const mcqChecks = {
      "q-7-1-1-a":
            "assert np.isclose(fixed_a.size / 22050, 4) and np.isclose(fixed_b.size / 44100, 2) and b_at_22050.shape == (88200,)",
      "q-7-1-1-mono":
            "assert mono.shape == (22050,) and channels.shape == (2, 22050)",
      "q-7-1-1-nyquist": "assert round(float(peak)) == 7000",
      "q-7-1-1-b": "assert out.tolist() == list(range(6))",
      "q-7-1-2-c": "assert mel.shape == (64, 130)",
      "q-7-1-2-b":
            "assert np.isclose(db.max(), 0) and abs(float(norm.mean())) < 1e-5 and np.isclose(norm.std(), 1, atol=1e-5) and norm.shape == mel.shape",
      "q-7-1-2-a": "assert mfcc.shape == (3, 3) and summary.shape == (6,)",
      "q-7-1-2b-zcr":
            "assert pooled.shape == (6,) and zcr.shape == (1, mfcc.shape[1])",
      "q-7-1-2d-hop":
            "assert np.isclose(wrong_width / correct_width, 2, atol=0.02)",
      "q-7-1-3-a":
            "assert slow.size > wave.size and fixed.shape == wave.shape and np.allclose(fixed, slow[:wave.size])",
      "q-7-1-3d-octave":
            "assert shifted.shape == wave.shape and abs(float(peak) - 165) < 5",
      "q-7-1-2a-stft":
            "assert np.iscomplexobj(D) and power.shape == D.shape and np.allclose(power, np.abs(D) ** 2) and float(power.max()) > 0",
      "q-7-1-2a-hop":
            "assert wide_hop.shape[0] == narrow_hop.shape[0] and narrow_hop.shape[1] > wide_hop.shape[1]",
};

const fillBlankSetups = {
      "fb-7-1-1":
            "import numpy as np\nTARGET_SAMPLES = 88200\np = 'fixture.wav'\nsf.write(p, np.zeros(44100, dtype=np.float32), 44100)",
      "fb-7-1-2":
            "import numpy as np\nmel_spec = np.array([[0.0, 1.0, 10.0]], dtype=np.float32)",
      "fb-7-1-2b":
            "import numpy as np, matplotlib.pyplot as plt\nspec = np.zeros((128, 173), dtype=np.float32)\nfig, ax = plt.subplots()",
      "fb-7-1-3-pitch":
            "import numpy as np\ntime = np.arange(22050, dtype=np.float32) / 22050\nwav = np.sin(2 * np.pi * 440 * time).astype(np.float32)",
};

const fillBlankChecks = {
      "fb-7-1-1": "assert wav.shape == (88200,)",
      "fb-7-1-2":
            "assert log_mel.shape == mel_spec.shape and np.isclose(log_mel.max(), 0)",
      "fb-7-1-2b": "assert len(ax.collections) == 1",
      "fb-7-1-3-pitch": "assert aug.shape == wav.shape",
};

const reorderSetups = {
      "ro-7-1-1":
            "import numpy as np\npath = 'fixture.wav'\nsf.write(path, np.zeros(88200, dtype=np.float32), 22050)",
      "ro-7-1-2":
            "import numpy as np\ntime = np.arange(88200, dtype=np.float32) / 22050\nwav = np.sin(2 * np.pi * 330 * time).astype(np.float32)",
};

const reorderChecks = {
      "ro-7-1-1":
            "assert wav.shape == (88200,) and mel.shape == (128, 173) and db.shape == norm.shape",
      "ro-7-1-2": "assert fixed.shape == (88200,) and mel.shape == (128, 173)",
};

function completedFillBlank(question) {
      const answers = question.blanks?.length
            ? question.blanks.map((blank) => blank.answer)
            : [question.answer];
      const placeholderCount =
            question.codeTemplate.match(/___BLANK___/g)?.length ?? 0;
      if (
            placeholderCount !== answers.length ||
            answers.some((answer) => !answer)
      ) {
            throw new Error(
                  `${question.id}: blank/answer count mismatch or supplied blank`,
            );
      }
      let answerIndex = 0;
      const codeSnippet = question.codeTemplate.replace(
            /___BLANK___/g,
            () => answers[answerIndex++],
      );
      if (/___BLANK___/.test(codeSnippet) || answerIndex !== answers.length) {
            throw new Error(
                  `${question.id}: one or more blanks were not filled`,
            );
      }
      return codeSnippet;
}

function generatedFixture(question) {
      if (question.id.startsWith("var-lib-melspec-")) {
            const match = question.prompt.match(
                  /Đoạn audio (\d+) giây ở `sr=(\d+)`.*?n_mels=(\d+), hop_length=(\d+)/,
            );
            if (!match)
                  throw new Error(
                        `${question.id}: could not parse generated Mel fixture`,
                  );
            const [, duration, sampleRate, melBands, hopLength] =
                  match.map(Number);
            const sampleCount = duration * sampleRate;
            return {
                  setupCode: `waveform = np.zeros(${sampleCount}, dtype=np.float32)`,
                  checkCode: `assert mels.shape == (${melBands}, ${Math.floor(sampleCount / hopLength) + 1})`,
            };
      }
      if (question.id.startsWith("var-lib-fixlen-")) {
            const match = question.prompt.match(
                  /Mảng `waveform` hiện có `(\d+)` mẫu.*?size=(\d+)/,
            );
            if (!match)
                  throw new Error(
                        `${question.id}: could not parse generated fix_length fixture`,
                  );
            const [, currentLength, targetLength] = match.map(Number);
            return {
                  setupCode: `waveform = np.arange(${currentLength}, dtype=np.float32)`,
                  checkCode: `assert fixed.shape == (${targetLength},) and fixed[0] == 0`,
            };
      }
      if (question.id.startsWith("var-lib-mfcc-dim-")) {
            const match = question.codeSnippet.match(/n_mfcc=(\d+)/);
            if (!match)
                  throw new Error(
                        `${question.id}: could not parse generated MFCC fixture`,
                  );
            const coefficientCount = Number(match[1]);
            return {
                  setupCode: "w = np.zeros(22050, dtype=np.float32)",
                  checkCode: `assert vec.shape == (${coefficientCount * 2},)`,
            };
      }
      throw new Error(`${question.id}: missing generated Stage 7 fixture`);
}

async function main() {
      const { STAGE_7_BUNDLE, generateAllParameterizedVariants } =
            await loadStage7();
      const bundle = STAGE_7_BUNDLE;
      const staticQuestions = [
            ...bundle.mcqs,
            ...bundle.fillBlanks,
            ...bundle.reorders,
      ];
      const generatedQuestions = generateAllParameterizedVariants().filter(
            (question) => question.topic === "librosa_audio",
      );
      const staticMcqs = bundle.mcqs.map((question) => ({
            id: question.id,
            kind: "MCQ",
            codeSnippet: question.codeSnippet,
            checkCode: mcqChecks[question.id],
            selectedAnswer: question.options[question.correctIndex],
      }));
      if (
            staticMcqs.some(
                  (question) =>
                        !question.codeSnippet?.trim() || !question.checkCode,
            )
      ) {
            throw new Error(
                  "Every Stage 7 MCQ must have an executable snippet and a runtime assertion",
            );
      }

      const completedFillBlanks = bundle.fillBlanks.map((question) => ({
            id: question.id,
            kind: "fill-blank",
            codeSnippet: completedFillBlank(question),
            setupCode: fillBlankSetups[question.id],
            checkCode: fillBlankChecks[question.id],
            selectedAnswer:
                  question.blanks?.map((blank) => blank.answer).join(", ") ??
                  question.answer,
      }));
      if (
            Object.keys(fillBlankSetups).length !== bundle.fillBlanks.length ||
            completedFillBlanks.some(
                  (question) => !question.setupCode || !question.checkCode,
            )
      ) {
            throw new Error(
                  "Fill-blank fixtures must cover every Stage 7 item exactly once",
            );
      }

      const completedReorders = bundle.reorders.map((question) => ({
            id: question.id,
            kind: "reorder",
            codeSnippet: question.correctLines.join("\n"),
            setupCode: reorderSetups[question.id],
            checkCode: reorderChecks[question.id],
            selectedAnswer: "correctLines",
      }));
      if (
            Object.keys(reorderSetups).length !== bundle.reorders.length ||
            completedReorders.some(
                  (question) => !question.setupCode || !question.checkCode,
            )
      ) {
            throw new Error(
                  "Reorder fixtures must cover every Stage 7 item exactly once",
            );
      }

      const executableGenerated = generatedQuestions.map((question) => ({
            id: question.id,
            kind: "parameterized MCQ",
            codeSnippet: question.codeSnippet,
            ...generatedFixture(question),
            selectedAnswer: question.options[question.correctIndex],
      }));
      if (
            generatedQuestions.some((question) => !question.codeSnippet?.trim())
      ) {
            throw new Error(
                  "Every parameterized Stage 7 question must include executable code",
            );
      }

      const allRunnable = [
            ...staticMcqs,
            ...completedFillBlanks,
            ...completedReorders,
            ...executableGenerated,
      ];
      const run = spawnSync("python", ["-X", "utf8", "-c", pythonRunner], {
            input: JSON.stringify(allRunnable),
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
      const execution = JSON.parse(run.stdout);
      let failures = 0;
      for (const result of execution.results) {
            const matched = result.error
                  ? result.error.type === result.expectedError
                  : result.expectedError == null;
            if (!matched) failures += 1;
            const outcome = result.error
                  ? `${result.error.type}: ${result.error.message}`
                  : JSON.stringify(
                          result.stdout.replace(/\r\n/g, "\n").trimEnd(),
                    );
            console.log(
                  `${matched ? "PASS" : "FAIL"}\t${result.id}\t${outcome}`,
            );
      }

      const assessmentCounts = new Map();
      for (const question of [...staticQuestions, ...generatedQuestions]) {
            for (const cardId of new Set(question.assesses ?? [])) {
                  assessmentCounts.set(
                        cardId,
                        (assessmentCounts.get(cardId) ?? 0) + 1,
                  );
            }
      }
      const coreGaps = bundle.cards
            .filter(
                  (card) =>
                        card.tier === "core" &&
                        (assessmentCounts.get(card.id) ?? 0) < 2,
            )
            .map(
                  (card) =>
                        `${card.id} (${assessmentCounts.get(card.id) ?? 0})`,
            );
      const laterGaps = bundle.cards
            .filter(
                  (card) =>
                        card.tier === "later" &&
                        (assessmentCounts.get(card.id) ?? 0) < 1,
            )
            .map(
                  (card) =>
                        `${card.id} (${assessmentCounts.get(card.id) ?? 0})`,
            );

      let interleaving = null;
      if (!process.argv.includes("--skip-interleaving")) {
            const { buildRoadmapStages } = await loadRoadmap();
            const roadmapStage = buildRoadmapStages({}, "all", false).find(
                  (stage) => stage.order === 7,
            );
            interleaving = (roadmapStage?.lessons ?? []).map((lesson) => {
                  const lastContentIndex =
                        lesson.steps
                              .map((step, index) => ({ step, index }))
                              .filter(
                                    ({ step }) =>
                                          step.kind === "flashcard" ||
                                          step.kind === "walkthrough",
                              )
                              .at(-1)?.index ?? -1;
                  const trailing = lesson.steps
                        .slice(lastContentIndex + 1)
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
                        trailing: trailing.length,
                        trailingIds: trailing.map((step) => step.question.id),
                        quizSteps: quizSteps.length,
                  };
            });
            const overLimit = interleaving.filter(
                  (item) => item.trailing > 5 && !item.moduleQuiz,
            );
            if (overLimit.length) failures += 1;
      }
      if (coreGaps.length || laterGaps.length) failures += 1;

      console.log(
            `Environment: Python ${execution.python}; NumPy ${execution.numpy}; Librosa ${execution.librosa}; SoundFile ${execution.soundfile}; Matplotlib ${execution.matplotlib}`,
      );
      console.log(
            `Counts: static=${JSON.stringify({ mcq: bundle.mcqs.length, fillBlank: bundle.fillBlanks.length, reorder: bundle.reorders.length, codePractice: (bundle.codePractices ?? []).length })}; parameterizedMCQ=${generatedQuestions.length}; totalPool=${staticQuestions.length + generatedQuestions.length}`,
      );
      console.log(
            `Direct-assessment gaps: core=${coreGaps.length ? coreGaps.join(", ") : "none"}; later=${laterGaps.length ? laterGaps.join(", ") : "none"}`,
      );
      console.log(
            `Interleaving: ${interleaving === null ? "SKIPPED (--skip-interleaving)" : JSON.stringify(interleaving)}`,
      );
      console.log(
            `Executed ${staticMcqs.length} MCQ snippets, ${completedFillBlanks.length} completed fill blanks, ${completedReorders.length} reorder programs, and ${executableGenerated.length} parameterized snippets; failures=${failures}.`,
      );
      if (failures) process.exitCode = 1;
}

main().catch((error) => {
      console.error(error);
      process.exitCode = 1;
});
