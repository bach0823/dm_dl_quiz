import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import esbuild from "esbuild";

const ROOT = process.cwd();
const OUTPUT = path.join(ROOT, ".tmp_stage6_question_runner.mjs");

async function loadStage6() {
      const entryCode = `
            export { STAGE_6_BUNDLE } from './src/data/curriculum/stages/stage6.ts';
            export { buildRoadmapStages } from './src/lib/roadmap.ts';
            export { generateAllParameterizedVariants } from './src/data/curriculum/parameterizedGenerators.ts';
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

const pythonBootstrap = String.raw`
import contextlib
import io
import json
import os
import sys
import tempfile
import numpy as np
import pandas as pd
import joblib
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from sklearn.base import BaseEstimator, TransformerMixin
from sklearn.calibration import CalibratedClassifierCV
from sklearn.compose import ColumnTransformer
from sklearn.dummy import DummyRegressor
from sklearn.ensemble import RandomForestClassifier, VotingClassifier
from sklearn.impute import KNNImputer, SimpleImputer
from sklearn.linear_model import Lasso, LinearRegression, LogisticRegression
from sklearn.metrics import classification_report, mean_absolute_error, r2_score, roc_auc_score
from sklearn.model_selection import (GridSearchCV, RandomizedSearchCV, StratifiedKFold,
    cross_val_score, train_test_split)
from sklearn.neighbors import KNeighborsClassifier
from sklearn.pipeline import Pipeline, make_pipeline
from sklearn.preprocessing import (MinMaxScaler, OneHotEncoder, OrdinalEncoder,
    PolynomialFeatures, StandardScaler)
from sklearn.svm import SVC
from sklearn.tree import DecisionTreeClassifier, plot_tree
from sklearn.cluster import KMeans, DBSCAN
from sklearn.decomposition import PCA
from sklearn.ensemble import IsolationForest
from sklearn.metrics import confusion_matrix
from scipy import stats

X = np.arange(400, dtype=float).reshape(100, 4)
y = np.tile([0, 1], 50)
X_train = pd.DataFrame(np.arange(240, dtype=float).reshape(60, 4), columns=["a", "b", "c", "d"])
y_train = np.tile([0, 1], 30)
X_test = np.arange(80, dtype=float).reshape(20, 4)
X_tr = X_train.to_numpy()
y_tr = y_train.copy()
X_te = X_test.copy()
idx = np.arange(100)
scaler = StandardScaler().fit(X_train.to_numpy())
X_train_scaled = scaler.transform(X_train.to_numpy())
X_scaled = StandardScaler().fit_transform(X)
rf_model = RandomForestClassifier(n_estimators=3, random_state=0).fit(X_train, y_train)
dt_model = DecisionTreeClassifier(max_depth=3, random_state=0).fit(X_train, y_train)
pipe = make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000))
search = GridSearchCV(DecisionTreeClassifier(random_state=0), {"max_depth": [1, 2]}, cv=3).fit(X, y)
svc = SVC(probability=True)
rf = RandomForestClassifier(n_estimators=3, random_state=0)
lr = LogisticRegression(max_iter=1000)
y_true = np.array([0, 1, 0, 1, 0, 1])
y_prob = np.array([0.1, 0.9, 0.2, 0.8, 0.3, 0.7])
k = 3
elbow_vals = []
num_cols = ["hours"]
cat_cols = ["team"]
y_pred = np.array([0, 1, 0, 0, 0, 1])
model = LinearRegression().fit([[0.0], [2.0]], [0.0, 2.0])
df = pd.DataFrame({
    "hours": np.arange(60, dtype=float),
    "team": np.resize(["red", "blue", "gold"], 60),
    "income_cls": np.tile([0, 1], 30),
    "SEX": np.resize(["F", "M"], 60),
    "INCOME": np.resize(["low", "high"], 60),
})
`;

const pythonRunner = `${pythonBootstrap}${String.raw`
questions = json.load(sys.stdin)
results = []
for question in questions:
    stdout = io.StringIO()
    stderr = io.StringIO()
    error = None
    with tempfile.TemporaryDirectory(prefix="stage6-question-") as cwd:
        old_cwd = os.getcwd()
        namespace = dict(globals())
        try:
            os.chdir(cwd)
            plt.close("all")
            plt.rcdefaults()
            with contextlib.redirect_stdout(stdout), contextlib.redirect_stderr(stderr):
                if question.get("setupCode"):
                    exec(compile(question["setupCode"], question["id"] + " setup", "exec"), namespace)
                exec(compile(question["codeSnippet"], question["id"], "exec"), namespace)
                if question.get("verificationCode"):
                    exec(compile(question["verificationCode"], question["id"] + " verification", "exec"), namespace)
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
`}`;

const mcqSetups = {
      "q-6-1-3-a":
            "X_train = np.array([[1.0, 10.0], [2.0, 20.0], [4.0, 40.0]])\nX_test = np.array([[3.0, 30.0]])",
      "q-6-4-4c-load-joblib":
            "model_to_save = LinearRegression().fit([[0.0], [2.0]], [0.0, 2.0])\njoblib.dump(model_to_save, 'rating.joblib')",
};

const mcqVerification = {
      "q-6-4-2b-fit-budget":
            'search.fit(X, y)\nprint(len(search.cv_results_["params"]) * search.cv)',
};

const fillBlankSetupIds = new Set([
      "fb-6-1-1",
      "fb-6-1-1b",
      "fb-6-1-2",
      "fb-6-1-3",
      "fb-6-1-4",
      "fb-6-1-5",
      "fb-6-2-1",
      "fb-6-2-2",
      "fb-6-2-3",
      "fb-6-2-3b",
      "fb-6-2-3b-ct",
      "fb-6-2-4",
      "fb-6-3-1",
      "fb-6-3-2",
      "fb-6-3-3",
      "fb-6-3-4",
      "fb-6-4-1",
      "fb-6-4-2",
      "fb-6-4-3",
      "fb-6-4-4",
      "fb-6-4-4b",
      "fb-6-4-4c",
      "fb-6-4-5",
      "fb-6-1-4d",
      "fb-6-4-1c",
      "fb-6-4-4c-joblib",
]);

const expectedStdout = {
      "q-6-4-3-read": "['clf__C'] 20",
      "q-6-2-1-linear": "[15.]",
      "q-6-1-3c-median": "[4.]",
      "q-6-1-4-minmax-middle": "0.33",
      "q-6-1-4-standardization": "2.45",
      "q-6-1-4b-order-trace": "[2. 0.]",
      "q-6-2-1-coef-intercept": "coef: [3.] intercept: 1.0",
      "q-6-2-3g-column-shape": "(4, 4)",
      "q-6-4-1e-validation-shape": "(3, 2) (3, 2)",
      "q-6-4-2b-fit-budget": "candidates: 6 folds: 4\n24",
      "q-6-4-4-confusion-cell": "[[2 1]\n [2 2]]",
      "q-6-4-4f-support": "3.0",
      "q-6-4-4c-load-joblib": "[6.]",
};

function normalizedOutput(value) {
      return value.replace(/\r\n/g, "\n").replace(/\s+/g, " ").trim();
}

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
      if (!fillBlankSetupIds.has(question.id)) {
            throw new Error(
                  `${question.id}: fill-blank fixture mapping is missing`,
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
            selectedAnswer: answers.join(" | "),
      };
}

function generatedVariantFixture(question) {
      if (question.id.startsWith("var-sk-grid-")) {
            const index = Number(question.id.match(/-v(\d+)$/)?.[1]);
            const cases = [
                  { p1: 3, p2: 2, cv: 5 },
                  { p1: 4, p2: 3, cv: 5 },
                  { p1: 2, p2: 4, cv: 3 },
                  { p1: 5, p2: 2, cv: 4 },
                  { p1: 3, p2: 3, cv: 5 },
                  { p1: 4, p2: 2, cv: 10 },
            ];
            const item = cases[index];
            if (!item)
                  throw new Error(`${question.id}: unknown grid-search case`);
            return {
                  setupCode: `clf = DecisionTreeClassifier(random_state=0)\nparam_grid = {"max_depth": list(range(${item.p1})), "min_samples_split": list(range(2, ${item.p2 + 2}))}`,
                  verificationCode:
                        "from sklearn.model_selection import ParameterGrid\nprint(len(ParameterGrid(param_grid)) * grid.cv)",
                  expectedAnswer: `${item.p1 * item.p2 * item.cv} lần`,
                  expectedSuffix: String(item.p1 * item.p2 * item.cv),
            };
      }
      if (question.id.startsWith("var-sk-split-")) {
            const index = Number(question.id.match(/-v(\d+)$/)?.[1]);
            const cases = [
                  { n: 1000, testSize: 0.2 },
                  { n: 1000, testSize: 0.3 },
                  { n: 2000, testSize: 0.25 },
                  { n: 500, testSize: 0.2 },
                  { n: 800, testSize: 0.25 },
                  { n: 1200, testSize: 0.3 },
            ];
            const item = cases[index];
            if (!item) throw new Error(`${question.id}: unknown split case`);
            const testCount = Math.round(item.n * item.testSize);
            const trainCount = item.n - testCount;
            return {
                  setupCode: `X = np.arange(${item.n}).reshape(-1, 1)\ny = np.tile([0, 1], ${item.n / 2})`,
                  verificationCode: "print(X_train.shape[0], X_test.shape[0])",
                  expectedAnswer: `X_train: ${trainCount} dòng, X_test: ${testCount} dòng`,
                  expectedSuffix: `${trainCount} ${testCount}`,
            };
      }
      return {};
}

function auditValidationChoice(question) {
      if (question.codeSnippet?.trim()) return null;
      const candidates = [
            ...question.prompt.matchAll(
                  /([A-Za-z][A-Za-z0-9]*=[^:;]+): \(([\d.]+), ([\d.]+)\)/g,
            ),
      ];
      if (candidates.length !== 3) {
            throw new Error(
                  `${question.id}: expected three Train/Validation candidates`,
            );
      }
      const best = candidates.reduce((current, candidate) =>
            Number(candidate[3]) > Number(current[3]) ? candidate : current,
      );
      const expected = `\`${best[1].trim()}\``;
      const selected = question.options[question.correctIndex];
      if (selected !== expected) {
            throw new Error(
                  `${question.id}: selected ${selected}, highest validation score is ${expected}`,
            );
      }
      if (question.options.length !== 3) {
            throw new Error(
                  `${question.id}: expected only the three real candidate configurations`,
            );
      }
      return {
            id: question.id,
            selectedAnswer: selected,
            highestValidationScore: best[3],
      };
}

async function main() {
      const {
            STAGE_6_BUNDLE,
            buildRoadmapStages,
            generateAllParameterizedVariants,
      } = await loadStage6();
      const stage = STAGE_6_BUNDLE;
      const staticQuestions = [
            ...stage.mcqs,
            ...stage.fillBlanks,
            ...stage.reorders,
      ];
      const generatedVariants = generateAllParameterizedVariants().filter(
            (question) =>
                  ["var-sk-grid-", "var-sk-split-", "var-sk-val-pick-"].some(
                        (prefix) => question.id.startsWith(prefix),
                  ),
      );
      const tableChoiceAudits = generatedVariants
            .filter((question) => question.id.startsWith("var-sk-val-pick-"))
            .map(auditValidationChoice);

      const mcqCode = stage.mcqs
            .filter((question) => question.codeSnippet?.trim())
            .map((question) => ({
                  id: question.id,
                  kind: "mcq-codeSnippet",
                  setupCode: mcqSetups[question.id],
                  verificationCode: mcqVerification[question.id],
                  codeSnippet: question.codeSnippet,
                  selectedAnswer: question.correctIndices
                        ? question.correctIndices
                                .map((index) => question.options[index])
                                .join(" | ")
                        : question.options[question.correctIndex],
            }));
      const generatedCode = generatedVariants
            .filter((question) => question.codeSnippet?.trim())
            .map((question) => {
                  const fixture = generatedVariantFixture(question);
                  const selectedAnswer =
                        question.options[question.correctIndex];
                  if (
                        fixture.expectedAnswer &&
                        selectedAnswer !== fixture.expectedAnswer
                  ) {
                        throw new Error(
                              `${question.id}: selected ${selectedAnswer}, expected ${fixture.expectedAnswer}`,
                        );
                  }
                  return {
                        id: question.id,
                        kind: "generated-mcq-codeSnippet",
                        ...fixture,
                        codeSnippet: question.codeSnippet,
                        selectedAnswer,
                  };
            });
      const completedFillBlanks = stage.fillBlanks.map(completedFillBlank);
      const completedReorders = stage.reorders.map((question) => ({
            id: question.id,
            kind: "reorder",
            codeSnippet: question.correctLines.join("\n"),
            selectedAnswer: question.correctLines.join("\n"),
      }));
      const runnable = [
            ...mcqCode,
            ...generatedCode,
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
            if (actualError) {
                  failures.push(
                        `${result.id}: unexpected ${actualError}: ${result.error.message}`,
                  );
            }
            const expected = expectedStdout[result.id];
            if (
                  expected &&
                  normalizedOutput(result.stdout) !== normalizedOutput(expected)
            ) {
                  failures.push(
                        `${result.id}: expected stdout ${JSON.stringify(expected)}, got ${JSON.stringify(result.stdout.trimEnd())}`,
                  );
            }
            if (
                  question.expectedSuffix &&
                  !normalizedOutput(result.stdout).endsWith(
                        question.expectedSuffix,
                  )
            ) {
                  failures.push(
                        `${result.id}: expected computed answer suffix ${question.expectedSuffix}, got ${JSON.stringify(result.stdout.trimEnd())}`,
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
      for (const audit of tableChoiceAudits) {
            console.log(
                  JSON.stringify({
                        kind: "generated-validation-table",
                        ...audit,
                  }),
            );
      }
      if (failures.length) {
            throw new Error(
                  `Question execution failures:\n${failures.join("\n")}`,
            );
      }

      const directCounts = new Map(stage.cards.map((card) => [card.id, 0]));
      for (const question of [...staticQuestions, ...generatedVariants]) {
            for (const cardId of question.assesses ?? []) {
                  if (directCounts.has(cardId)) {
                        directCounts.set(cardId, directCounts.get(cardId) + 1);
                  }
            }
      }
      const coreGaps = stage.cards.filter(
            (card) =>
                  (card.tier ?? "core") === "core" &&
                  (directCounts.get(card.id) ?? 0) < 2,
      );
      const laterGaps = stage.cards.filter(
            (card) =>
                  card.tier === "later" && (directCounts.get(card.id) ?? 0) < 1,
      );
      const coreAtTwo = stage.cards.filter(
            (card) =>
                  (card.tier ?? "core") === "core" &&
                  directCounts.get(card.id) === 2,
      );
      const roadmapStage = buildRoadmapStages().find(
            (roadmap) => roadmap.order === 6,
      );
      if (!roadmapStage)
            throw new Error("Stage 6 missing from buildRoadmapStages()");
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
      const mcqCountBefore = 52;
      const fillBlankCountBefore = 26;
      const reorderCountBefore = 1;
      const addedQuestionCount = stage.mcqs.length - mcqCountBefore;
      console.log(
            `Stage 6 static counts: MCQ=${stage.mcqs.length} (baseline ${mcqCountBefore}, delta ${addedQuestionCount}), fillBlank=${stage.fillBlanks.length} (baseline ${fillBlankCountBefore}), reorder=${stage.reorders.length} (baseline ${reorderCountBefore}), codePractice=${stage.codePractices?.length ?? 0}, staticTotal=${staticQuestions.length}.`,
      );
      console.log(
            `Executed ${mcqCode.length} static MCQ snippets, ${generatedCode.length} generated snippets, ${completedFillBlanks.length} filled templates, and ${completedReorders.length} correct-order reorder snippets; ${tableChoiceAudits.length} generated validation tables checked against their highest Validation score.`,
      );
      console.log(
            `Parameterized Stage 6 variants audited: ${generatedVariants.length} (grid=${generatedVariants.filter((question) => question.id.startsWith("var-sk-grid-")).length}, split=${generatedVariants.filter((question) => question.id.startsWith("var-sk-split-")).length}, validation-table=${tableChoiceAudits.length}).`,
      );
      console.log(
            `Direct-assessment gaps (including generated variants): core=${coreGaps.map((card) => `${card.id}=${directCounts.get(card.id)}`).join(", ") || "none"}; later=${laterGaps.map((card) => card.id).join(", ") || "none"}.`,
      );
      console.log(
            `Core cards with exactly two direct questions (review for multi-idea coverage): ${coreAtTwo.map((card) => card.id).join(", ") || "none"}.`,
      );
      console.log(
            `Stage 6 interleaving (buildRoadmapStages/buildInterleavedSteps): ${JSON.stringify(trailingByLesson)}.`,
      );
      console.log(
            `Card-based lessons above five trailing questions: ${overLimit.map((lesson) => lesson.lesson).join(", ") || "none"}.`,
      );
      if (addedQuestionCount !== 41) {
            failures.push(
                  `Expected exactly 41 added Stage 6 MCQs, got ${addedQuestionCount}`,
            );
      }
      if (
            coreGaps.length ||
            laterGaps.length ||
            overLimit.length ||
            failures.length
      ) {
            throw new Error(
                  "Stage 6 execution, assessment, or interleaving audit failed.",
            );
      }
}

main().catch((error) => {
      console.error(error);
      process.exitCode = 1;
});
