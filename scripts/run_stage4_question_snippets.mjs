import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync, execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import esbuild from "esbuild";

const ROOT = process.cwd();
const BASELINE_REF = "bf9e2d02d1428bd752a37929fdb63ff7423a088c";
const STAGE_PATH = "src/data/curriculum/stages/stage4.ts";
const GENERATOR_PATH = "src/data/curriculum/parameterizedGenerators.ts";

async function bundleFromSource(source, entryCode, label) {
      const outfile = path.join(
            os.tmpdir(),
            `stage4-question-review-${process.pid}-${label}.mjs`,
      );
      await esbuild.build({
            stdin: {
                  contents: entryCode ?? source,
                  resolveDir: ROOT,
                  loader: "ts",
            },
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

async function loadBundleAtRef(ref, relativePath, exportName, label) {
      const source = execFileSync("git", ["show", `${ref}:${relativePath}`], {
            cwd: ROOT,
            encoding: "utf8",
      });
      const module = await bundleFromSource(source, null, `${label}-baseline`);
      return module[exportName];
}

async function loadCurrentModules() {
      const entryCode = `
            export { STAGE_4_BUNDLE } from './src/data/curriculum/stages/stage4.ts';
            export { generateAllParameterizedVariants } from './src/data/curriculum/parameterizedGenerators.ts';
            export { buildRoadmapStages } from './src/lib/roadmap.ts';
      `;
      return bundleFromSource(null, entryCode, "current-modules");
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
    stdout = io.StringIO()
    stderr = io.StringIO()
    error = None
    with tempfile.TemporaryDirectory(prefix="stage4-question-", ignore_cleanup_errors=True) as cwd:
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

const inlineMcqSnippets = {
      "q-4-1-2-read": {
            codeSnippet: String.raw`import io, pandas as pd
frame = pd.read_csv(io.StringIO("code\nA7"))
print(type(frame).__name__)`,
      },
      "q-4-1-2-a": {
            codeSnippet: String.raw`import pandas as pd
s = pd.Series(["A", "B", "A", None])
print(s.nunique(), type(s.tolist()).__name__)`,
      },
      "q-4-1-2-b": {
            codeSnippet: String.raw`import pandas as pd
df = pd.DataFrame({"site": ["north", "south", "north"], "tries": [2, 5, 3]})
df.info()
print(df.describe())`,
      },
      "q-4-1-3-a": {
            codeSnippet: String.raw`import pandas as pd
df = pd.DataFrame({"v": list(range(10))})
print(len(df.loc[1:4]), len(df.iloc[1:4]))`,
      },
      "q-4-1-3-b": {
            codeSnippet: String.raw`df.loc[df["age"] >= 18, "tag"] = 1
print(df["tag"].tolist())`,
            setupCode: String.raw`import pandas as pd
df = pd.DataFrame({"age": [17, 20, 25], "tag": [0, 0, 0]})`,
      },
      "q-4-2-2-a": {
            codeSnippet: String.raw`import pandas as pd
s = pd.Series(["16", "bad", "21"])
print(pd.to_numeric(s, errors="coerce").tolist())`,
      },
      "q-4-2-2-b": {
            codeSnippet: String.raw`df.drop_duplicates()
print(len(df), len(df.drop_duplicates()))`,
            setupCode: String.raw`import pandas as pd
df = pd.DataFrame({"id": [1, 1, 2], "tag": ["a", "a", "b"]})`,
      },
      "q-4-2-3-a": {
            codeSnippet: String.raw`print(df[df["desc"].str.contains("ENG")])`,
            setupCode: String.raw`import pandas as pd
df = pd.DataFrame({"desc": pd.Series(["ENG", "OPS", None], dtype=object)})`,
      },
      "q-4-2-3b-a": {
            codeSnippet: String.raw`print(df["date_str"].dt.year)`,
            setupCode: String.raw`import pandas as pd
df = pd.DataFrame({"date_str": ["2026-05-01"]})`,
      },
      "q-4-2-4-a": {
            codeSnippet: String.raw`import pandas as pd
s = pd.Series([5, 10, 20, 50, 70, 110])
print("cut:", pd.cut(s, bins=[0, 30, 60, 100]).tolist())
print("qcut:", pd.qcut(s, q=3, labels=[0, 1, 2]).tolist())`,
      },
      "q-4-2-5-a": {
            codeSnippet: String.raw`import pandas as pd
s = pd.Series([6, 18, 12, 30])
print(s.rolling(3).mean().tolist())`,
      },
      "q-4-2-6-a": {
            codeSnippet: String.raw`import pandas as pd
cat = pd.Categorical(["bronze", "platinum", "silver"], categories=["bronze", "silver"], ordered=True)
print(cat.tolist())`,
      },
      "q-4-3-1-a": {
            codeSnippet: String.raw`import pandas as pd
codes = pd.Series([41, 72, 99])
lookup = {41: "Junior", 72: "Senior"}
print("replace:", codes.replace(lookup).tolist())
print("map:", codes.map(lookup).tolist())`,
      },
      "q-4-3-1-b": {
            codeSnippet: String.raw`import pandas as pd
df = pd.DataFrame({"cls": ["cat", "dog", "bird", "cat"]})
print(pd.get_dummies(df, columns=["cls"]).shape[1] - 0)`,
      },
      "q-4-3-2-a": {
            codeSnippet: String.raw`import pandas as pd
s = pd.Series([72, 44, 91], index=["run-A", "run-F", "run-K"])
print(s.idxmin())`,
      },
      "q-4-3-2-b": {
            codeSnippet: String.raw`import pandas as pd
df = pd.DataFrame({"city": ["A", "B", "A"], "sales": [8, 5, 12]})
print(df.groupby("city").agg(n=("sales", "size")).reset_index())`,
      },
      "q-4-3-3-a": {
            codeSnippet: String.raw`import pandas as pd
df = pd.DataFrame({"region": ["N", "N", "S"], "kind": ["x", "y", "x"], "value": [3, 4, 5]})
s = df.groupby(["region", "kind"])["value"].sum()
print(s.unstack(fill_value=0))`,
      },
      "q-4-3-3-b": {
            codeSnippet: String.raw`import pandas as pd
wide = pd.DataFrame({"x": [3, 5], "y": [4, 0]}, index=["N", "S"])
wide.columns.name = "kind"
wide.index.name = "region"
print(wide.stack())`,
      },
      "q-4-3-4-a": {
            codeSnippet: String.raw`import pandas as pd
a = pd.DataFrame({"dept": ["IT", "IT"], "a": [1, 2]})
b = pd.DataFrame({"dept": ["IT", "IT", "IT"], "b": [3, 4, 5]})
print(len(pd.merge(a, b, on="dept")))`,
      },
      "q-4-3-4-b": {
            codeSnippet: String.raw`import pandas as pd
wide = pd.DataFrame({"group": ["A", "B"], "Jan": [2, 4], "Feb": [3, 5]})
print(pd.melt(wide, id_vars=["group"]).shape)`,
      },
      "q-4-2-5-b": {
            codeSnippet: String.raw`import pandas as pd
def keep_min(frame, col, value):
    return frame[frame[col] >= value]
df = pd.DataFrame({"hours": [2, 4], "rate": [10, 20]})
out = df.assign(total=lambda d: d["hours"] * d["rate"]).pipe(keep_min, col="total", value=50)
print(out["total"].tolist())`,
      },
      "q-4-3-6-a": {
            codeSnippet: String.raw`print(df.memory_usage(deep=True).sum())`,
            setupCode: String.raw`import pandas as pd
df = pd.DataFrame({"site": ["north", "south"], "count": [2, 5]}, index=["a", "b"])`,
      },
      "q-4-3-7-a": {
            codeSnippet: String.raw`import matplotlib.pyplot as plt
import pandas as pd
df = pd.DataFrame({"model": ["A", "B"], "cv": [0.7, 0.8], "test": [0.6, 0.75]})
fig, axes = plt.subplots(1, 1)
ax = df.set_index("model")[["cv", "test"]].plot.bar(ax=axes)
print(len(ax.containers))
plt.close(fig)`,
      },
      "q-4-1-1-df": {
            codeSnippet: String.raw`import pandas as pd
pd.DataFrame({"age": [20, 30], "pay": [50]})`,
      },
      "q-4-2-2d-mode": {
            codeSnippet: String.raw`import pandas as pd
city = pd.Series(["HN", "HCM", "HN", None])
print(city.mode().tolist(), city.mode()[0])`,
      },
      "q-4-2-2b-fill": {
            codeSnippet: String.raw`import pandas as pd
df = pd.DataFrame({"a": [1.0, None, 3.0, 5.0], "cat": ["HN", "HCM", "HN", None]})
print(len(df.dropna(subset=["a"])), len(df.dropna()))`,
      },
      "q-4-2-5b-a": {
            codeSnippet: String.raw`import pandas as pd
idx = pd.date_range("2026-02-01", periods=10, freq="D")
ts = pd.Series(range(10), index=idx)
print(ts.resample("W").mean().tolist())`,
      },
      "q-4-3-1c-a": {
            codeSnippet: String.raw`import pandas as pd
df = pd.DataFrame({"a": [1, 2], "b": [10, 20]})
print(df.apply(lambda row: row["a"] + row["b"], axis=1).tolist())`,
      },
      "q-4-3-4-c": {
            codeSnippet: String.raw`import pandas as pd
df = pd.DataFrame({"team": ["blue", "blue", "blue", "gold"], "shift": ["day", "day", "night", "day"], "mins": [8, 12, 20, 10]})
print("mean minutes:\n", pd.pivot_table(df, index="team", columns="shift", values="mins", aggfunc="mean"))
print("ticket counts:\n", pd.crosstab(df["team"], df["shift"]))`,
      },
      "q-4-1-1c-a": {
            codeSnippet: String.raw`import pandas as pd
df = pd.DataFrame({"x": [1], "y": [2]})
try:
    print(df.shape())
except TypeError as exc:
    print(type(exc).__name__)`,
      },
      "q-4-1-2c-a": {
            codeSnippet: String.raw`import pandas as pd
df = pd.DataFrame({"a": [10, 20, 30, 40, 50, 60, 70, 80, 90, 100], "b": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]})
selected = df[["a"]]
print(type(selected).__name__, selected.shape)`,
      },
      "q-4-2-2d-mean": {
            codeSnippet: String.raw`import pandas as pd
s = pd.Series([10.0, 20.0, 30.0, 1000.0, None])
print(s.mean(), s.median())`,
      },
      "q-4-2-3-query": {
            codeSnippet: String.raw`import pandas as pd
df = pd.DataFrame({"tag": ["py-1", "js-2", "py-3"], "score": [85, 92, 60]})
df["tag"] = df["tag"].str.replace("py-", "python_", regex=False)
print(len(df.query("score >= 80")), df.loc[0, "tag"])`,
      },
      "q-4-3-4b-val": {
            codeSnippet: String.raw`import pandas as pd
orders = pd.DataFrame({"uid": [1, 1, 2]})
users = pd.DataFrame({"uid": [1, 1], "name": ["A", "B"]})
print(pd.Series([0, 0, 1]).value_counts(normalize=True).tolist())
try:
    pd.merge(orders, users, on="uid", validate="many_to_one")
except Exception as exc:
    print(type(exc).__name__)`,
      },
};

const standaloneMcqSetups = {
      "q-4-2-1-a": String.raw`import pandas as pd
df = pd.DataFrame({"AGEP": [17, 20], "WKHP": [40, 36]})`,
      "q-4-3-5-a": String.raw`import pandas as pd
df = pd.DataFrame({"a": [2, 4], "b": [10, 20]})`,
};

const expectedErrorTypes = {
      "q-4-1-1-df": "ValueError",
      "q-4-2-1-a": "ValueError",
      "q-4-2-3-a": "ValueError",
      "q-4-2-3b-a": "AttributeError",
      "q-4-3-5-a": "KeyError",
      "fb-4-2-2": "ValueError",
};

const fillBlankSetups = {
      "fb-4-1-1": String.raw`import pandas as pd
df = pd.DataFrame({"AGEP": [15, 20, 35]})`,
      "fb-4-1-2": String.raw`import pandas as pd
metadata = pd.DataFrame({"classID": [1, 2, 1], "class": ["cat", "dog", "cat"]})`,
      "fb-4-1-3": String.raw`import pandas as pd
data = pd.DataFrame({"PERNP": [10, 20, 30]})
train_rows = [0, 2]`,
      "fb-4-2-1": String.raw`import pandas as pd
s = pd.Series([10, 99, None, 20])
valid_codes = [10, 20]`,
      "fb-4-2-2": String.raw`import pandas as pd
df = pd.DataFrame({"pay": ["20", "bad"]})
col = "pay"`,
      "fb-4-2-3": String.raw`import pandas as pd
df = pd.DataFrame({"job": ["ENG-1", None, "OPS-2"]})`,
      "fb-4-2-3b": String.raw`import pandas as pd
df = pd.DataFrame({"created_at": ["2026-05-01", "2026-05-02"]})`,
      "fb-4-2-4": String.raw`import pandas as pd
train_income = pd.Series([10, 20, 30, 40, 50, 60, 70, 80])`,
      "fb-4-2-5": String.raw`import pandas as pd
df = pd.DataFrame({"sales": [10, 20, 30, 40]})`,
      "fb-4-2-6": String.raw`import pandas as pd
raw = ["High", "Low", "Mid"]`,
      "fb-4-3-1": String.raw`import pandas as pd
df = pd.DataFrame({"SCHL": [1, 2, 9]})
dict_values = {"SCHL": {1: "A", 2: "B"}}`,
      "fb-4-3-1b": String.raw`import pandas as pd
fod_table = pd.DataFrame({"raw_code": [10, 20], "group_code": ["A", "B"]})`,
      "fb-4-3-2": String.raw`import pandas as pd
y = pd.Series([0, 0, 1])`,
      "fb-4-3-3": String.raw`import pandas as pd
index = pd.MultiIndex.from_tuples([("MGR", "North"), ("ENG", "South")], names=["job", "region"])
summary = pd.Series([3, 4], index=index)`,
      "fb-4-3-4": String.raw`import pandas as pd
metadata = pd.DataFrame({"file": ["a.wav"], "fold": [1]})`,
      "fb-4-3-4b": String.raw`import pandas as pd
left_df = pd.DataFrame({"user_id": [1]})
right_df = pd.DataFrame({"user_id": [1]})`,
      "fb-4-3-4c": String.raw`import pandas as pd
report_dict = {"cls0": {"f1": 0.8}, "cls1": {"f1": 0.9}}`,
      "fb-4-3-5": String.raw`import pandas as pd
def drop_outliers(frame, col):
    return frame[frame[col] < 100]
raw = pd.DataFrame({"price": [10, 150]})`,
      "fb-4-3-6": String.raw`import pandas as pd
with open("events.csv", "w", encoding="utf-8") as handle:
    handle.write("event\na\nb\nc\n")
total = 0`,
      "fb-4-3-7": String.raw`import matplotlib.pyplot as plt
import pandas as pd
fig, ax = plt.subplots(2, 2)
imp = pd.Series([0.1, 0.8, 0.3], index=["a", "b", "c"])`,
      "fb-4-2-2d": String.raw`import pandas as pd
df = pd.DataFrame({"city": ["HN", "HCM", "HN", None]})`,
      "fb-4-2-2b": String.raw`import pandas as pd
df = pd.DataFrame({"age": [20.0, None, 40.0], "city": ["A", None, "B"]})`,
      "fb-4-2-5b": String.raw`import pandas as pd
index = pd.date_range("2026-01-01", periods=5, freq="D")
ts = pd.Series([2, 4, 6, 8, 10], index=index)`,
      "fb-4-3-4b-concat": String.raw`import pandas as pd
df1 = pd.DataFrame({"id": [1], "value": [10]})
df2 = pd.DataFrame({"id": [2], "value": [20]})`,
};

const reorderSetups = {
      "ro-4-1-1": String.raw`import pandas as pd
df = pd.DataFrame({"AGEP": [17, 20, 35], "WKHP": [40, 36, 20]})`,
      "ro-4-3-2": String.raw`import pandas as pd
df = pd.DataFrame({"SCHL": [1, 2, 1], "PERNP": [40, 80, 60]})`,
};

function stageCounts(bundle) {
      const codePractices = bundle.codePractices?.length ?? 0;
      return {
            mcq: bundle.mcqs.length,
            fillBlank: bundle.fillBlanks.length,
            reorder: bundle.reorders.length,
            codePractice: codePractices,
            total:
                  bundle.mcqs.length +
                  bundle.fillBlanks.length +
                  bundle.reorders.length +
                  codePractices,
      };
}

function changedQuestionIds(beforeBundle, afterBundle) {
      const sections = [
            ["mcq", "mcqs"],
            ["fillBlank", "fillBlanks"],
            ["reorder", "reorders"],
            ["codePractice", "codePractices"],
      ];
      const output = {};
      for (const [label, key] of sections) {
            const before = new Map(
                  (beforeBundle[key] ?? []).map((item) => [item.id, item]),
            );
            const after = new Map(
                  (afterBundle[key] ?? []).map((item) => [item.id, item]),
            );
            output[label] = {
                  revised: [...before.keys()].filter(
                        (id) =>
                              after.has(id) &&
                              JSON.stringify(before.get(id)) !==
                                    JSON.stringify(after.get(id)),
                  ),
                  added: [...after.keys()].filter((id) => !before.has(id)),
                  deleted: [...before.keys()].filter((id) => !after.has(id)),
            };
      }
      return output;
}

function directAssessmentGaps(bundle) {
      const countByCard = new Map(
            bundle.cards.map((card) => [card.id, new Set()]),
      );
      const questions = [
            ...bundle.mcqs,
            ...bundle.fillBlanks,
            ...bundle.reorders,
            ...(bundle.codePractices ?? []),
      ];
      for (const question of questions) {
            for (const cardId of new Set(question.assesses ?? [])) {
                  if (countByCard.has(cardId))
                        countByCard.get(cardId).add(question.id);
            }
      }
      return {
            coreBelowTwo: bundle.cards
                  .filter(
                        (card) =>
                              card.tier === "core" &&
                              countByCard.get(card.id).size < 2,
                  )
                  .map((card) => `${card.id}=${countByCard.get(card.id).size}`),
            laterWithoutQuestion: bundle.cards
                  .filter(
                        (card) =>
                              card.tier === "later" &&
                              countByCard.get(card.id).size === 0,
                  )
                  .map((card) => card.id),
      };
}

function completeFillBlank(question) {
      const answers = question.blanks?.map((blank) => blank.answer) ?? [
            question.answer,
      ];
      let index = 0;
      const codeSnippet = question.codeTemplate.replace(
            /___BLANK___/g,
            () => answers[index++] ?? "",
      );
      if (index !== answers.length || codeSnippet.includes("___BLANK___")) {
            throw new Error(
                  `${question.id}: placeholder count does not match its answer slots`,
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
      const currentModules = await loadCurrentModules();
      const currentBundle = currentModules.STAGE_4_BUNDLE;
      const baselineBundle = await loadBundleAtRef(
            BASELINE_REF,
            STAGE_PATH,
            "STAGE_4_BUNDLE",
            "baseline-stage",
      );
      const baselineGeneratorSource = execFileSync(
            "git",
            ["show", `${BASELINE_REF}:${GENERATOR_PATH}`],
            { cwd: ROOT, encoding: "utf8" },
      );
      const baselineGeneratorModule = await bundleFromSource(
            baselineGeneratorSource,
            null,
            "baseline-generator",
      );
      const currentVariants = currentModules
            .generateAllParameterizedVariants()
            .filter((question) => question.id.startsWith("var-pd-"));
      const baselineVariants = baselineGeneratorModule
            .generateAllParameterizedVariants()
            .filter((question) => question.id.startsWith("var-pd-"));
      const variantDiff = changedQuestionIds(
            { mcqs: baselineVariants, fillBlanks: [], reorders: [] },
            { mcqs: currentVariants, fillBlanks: [], reorders: [] },
      ).mcq;

      const runnableMcqs = currentBundle.mcqs.map((question) => {
            const inline = inlineMcqSnippets[question.id];
            if (inline && question.codeSnippet?.trim()) {
                  throw new Error(
                        `${question.id}: question now has a standalone snippet; remove stale inline fixture`,
                  );
            }
            const codeSnippet = question.codeSnippet?.trim()
                  ? question.codeSnippet
                  : inline?.codeSnippet;
            if (!codeSnippet) {
                  throw new Error(
                        `${question.id}: no executable snippet or explicit manual classification`,
                  );
            }
            return {
                  id: question.id,
                  kind: question.codeSnippet?.trim() ? "mcq" : "mcq-inline",
                  codeSnippet,
                  setupCode:
                        inline?.setupCode ?? standaloneMcqSetups[question.id],
                  selectedAnswer: question.options[question.correctIndex],
            };
      });
      const completedFillBlanks =
            currentBundle.fillBlanks.map(completeFillBlank);
      const completedReorders = currentBundle.reorders.map((question) => ({
            id: question.id,
            kind: "reorder",
            codeSnippet: question.correctLines.join("\n"),
            setupCode: reorderSetups[question.id],
            selectedAnswer: question.correctLines.join("\n"),
      }));
      const runnableVariants = currentVariants.map((question) => {
            let suffix;
            let setupCode;
            if (question.id.startsWith("var-pd-quantile-")) {
                  suffix = "\nprint(result.iloc[0])";
            } else if (question.id.startsWith("var-pd-loc-iloc-")) {
                  suffix = "\nprint(len(sub))";
                  setupCode = String.raw`import pandas as pd
df = pd.DataFrame({"value": list(range(10))})`;
            } else {
                  suffix = "\nprint(res.isna().sum())";
                  setupCode = "import pandas as pd";
            }
            return {
                  id: question.id,
                  kind: "parameterized",
                  codeSnippet: question.codeSnippet + suffix,
                  setupCode,
                  selectedAnswer: question.options[question.correctIndex],
            };
      });
      const runnable = [
            ...runnableMcqs,
            ...completedFillBlanks,
            ...completedReorders,
            ...runnableVariants,
      ];
      const run = spawnSync("python", ["-X", "utf8", "-c", pythonRunner], {
            input: JSON.stringify(runnable),
            encoding: "utf8",
            maxBuffer: 40 * 1024 * 1024,
            timeout: 240_000,
            env: { ...process.env, MPLBACKEND: "Agg" },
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
      const executionMismatches = [];
      for (const result of results) {
            const question = questionsById.get(result.id);
            const expectedError = expectedErrorTypes[result.id];
            const errorMatches = expectedError
                  ? result.error?.type === expectedError
                  : !result.error;
            if (!errorMatches) executionMismatches.push(result.id);
            const errorStatus = expectedError
                  ? result.error?.type === expectedError
                        ? `expected ${expectedError}`
                        : result.error
                          ? `unexpected ${result.error.type}; expected ${expectedError}`
                          : `missing expected ${expectedError}`
                  : result.error
                    ? `unexpected ${result.error.type}`
                    : "no error";
            console.log(
                  JSON.stringify({
                        id: result.id,
                        kind: result.kind,
                        selectedAnswer: question.selectedAnswer,
                        errorStatus,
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
            `Unexpected/missing exception mismatches: ${executionMismatches.join(", ") || "none"}`,
      );

      const baselineCounts = stageCounts(baselineBundle);
      const currentCounts = stageCounts(currentBundle);
      const changes = changedQuestionIds(baselineBundle, currentBundle);
      console.log(
            `Baseline ${BASELINE_REF}: ${JSON.stringify(baselineCounts)}`,
      );
      console.log(`Current Stage 4: ${JSON.stringify(currentCounts)}`);
      console.log(`Static question ID changes: ${JSON.stringify(changes)}`);
      console.log(
            `Stage 4 generated parameterized variants: before=${baselineVariants.length}, after=${currentVariants.length}, changes=${JSON.stringify(variantDiff)}`,
      );
      console.log(
            `Executed MCQs=${runnableMcqs.length} (${runnableMcqs.filter((q) => q.kind === "mcq").length} standalone, ${runnableMcqs.filter((q) => q.kind === "mcq-inline").length} prompt-derived), fillBlanks=${completedFillBlanks.length}, reorders=${completedReorders.length}, parameterized=${runnableVariants.length}.`,
      );
      const gaps = directAssessmentGaps(currentBundle);
      console.log(
            `Core cards below two direct static assessments (${gaps.coreBelowTwo.length}): ${gaps.coreBelowTwo.join(", ") || "none"}`,
      );
      console.log(
            `Later cards without a direct static assessment (${gaps.laterWithoutQuestion.length}): ${gaps.laterWithoutQuestion.join(", ") || "none"}`,
      );

      const roadmapStage = currentModules
            .buildRoadmapStages()
            .find((item) => item.order === 4);
      const quizKinds = new Set(["mcq", "fill_blank", "reorder"]);
      const trailingByLesson = roadmapStage.lessons.map((lesson) => {
            const lastContent = lesson.steps.reduce(
                  (last, step, index) =>
                        step.kind === "flashcard" || step.kind === "walkthrough"
                              ? index
                              : last,
                  -1,
            );
            return {
                  lesson: lesson.code,
                  trailingQuestions: lesson.steps
                        .slice(lastContent + 1)
                        .filter((step) => quizKinds.has(step.kind)).length,
                  totalQuizSteps: lesson.steps.filter((step) =>
                        quizKinds.has(step.kind),
                  ).length,
            };
      });
      console.log(
            `Stage 4 buildInterleavedSteps tails: ${JSON.stringify(trailingByLesson)}`,
      );
      console.log(
            `Lessons with more than five trailing questions: ${
                  trailingByLesson
                        .filter((item) => item.trailingQuestions > 5)
                        .map((item) => item.lesson)
                        .join(", ") || "none"
            }`,
      );
      console.log(
            "No CodePractice questions were added. Expected exceptions and warnings are captured for answer/explanation review, not treated as automatic passes.",
      );
}

main().catch((error) => {
      console.error(error);
      process.exitCode = 1;
});
