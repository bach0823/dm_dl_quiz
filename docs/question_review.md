# Question review

## Stage 0 — Python Foundations

### Counts

Cumulative comparison with `e2bfdfc`: Stage 0 now has 110 MCQs (from 69), 37 fill blanks, 6 reorders and 6 code practices (159 questions total). Across the refactor, 23 legacy MCQs, 4 fill blanks, 2 reorders and 2 code practices were revised; 41 MCQs were added; none were deleted. No Stage 2–8 code practices were added.

This follow-up, compared with `HEAD` (`9ee1e04`), revised 37 existing MCQs, added one MCQ, and replaced/deleted none. The new question is `q-0-4-5-a-json`. Stage 0 has 79 cards (57 `core`, 22 `later`).

| Comparison              | MCQ revised | MCQ added | MCQ replaced/deleted | Current Stage 0 MCQs |
| ----------------------- | ----------: | --------: | -------------------: | -------------------: |
| Follow-up vs `9ee1e04`  |          37 |         1 |                    0 |                  110 |
| Cumulative vs `e2bfdfc` |   23 legacy |        41 |                    0 |                  110 |

### Manual question review

The 40 MCQs added in the initial pass and the 23 legacy MCQs changed since `e2bfdfc` were read against their assessed card's `meaning`, `beginnerGotcha` and example. Each was checked for a distinct learner misconception, one unambiguous answer (except multi-select items), and an explanation consistent with the taught material. The follow-up revised these IDs:

`q-0-1-1-core`, `q-0-4-3b-a`, `q-0-4-5-a`, `q-0-4-5-path-a`, `q-0-1-2-b2`, `q-0-4-6c-read`, `q-0-2-2-for`, `q-0-1-0-print-apply`, `q-0-1-1-update`, `q-0-1-1f-falsy`, `q-0-1-2-type-string`, `q-0-1-2d-length-context`, `q-0-1-2e-from-import`, `q-0-1-3-operators`, `q-0-1-3c-not-or`, `q-0-1-4f-reverse`, `q-0-1-4d-escape-length`, `q-0-1-4h-substring`, `q-0-1-4b-fixed-decimals`, `q-0-1-4b-align`, `q-0-2-2e-range-step`, `q-0-3-1-slice-start`, `q-0-3-1e-append-return`, `q-0-3-1c-sum-start`, `q-0-3-1j-empty`, `q-0-3-3b-unpack-ignore`, `q-0-4-5c-context-path`, `q-0-4-5-path-join`, `q-0-4-6-write-concat`, `q-0-2-2d-natural-end`, `q-0-3-6-mutate-through-parameter`, `q-0-4-2-read-global`, `q-0-4-2c-conditional-local`, `q-0-1-4g-ascii`, `q-0-2-2-for-values`, `q-0-3-1f-del`, `q-0-3-4-lookup`.

The old questions that had been made easier than `e2bfdfc` were restored or strengthened: `q-0-1-2-b2` again checks `isinstance` and `type`; `q-0-2-2-for` checks both the accumulator and final loop variable; `q-0-4-3b-a` presents a real Traceback for bottom-up reading; `q-0-4-6c-read` again traces a multi-step JSON program. The former mixed-core/later `q-0-4-5-a` is now a core-only file/encoding question; the later JSON distinction is separately assessed by `q-0-4-5-a-json`.

The 40 initial new IDs reviewed were:

`q-0-1-0-print-apply`, `q-0-1-1-update`, `q-0-4-3b-error-line`, `q-0-1-1e-constant`, `q-0-1-1d-none-value`, `q-0-1-1f-falsy`, `q-0-1-2-type-string`, `q-0-1-2d-length-context`, `q-0-1-2b-measurement`, `q-0-1-2e-from-import`, `q-0-1-3-operators`, `q-0-1-3c-not-or`, `q-0-1-4f-reverse`, `q-0-1-4d-escape-length`, `q-0-1-4h-substring`, `q-0-1-4b-fixed-decimals`, `q-0-1-4b-align`, `q-0-2-2e-range-step`, `q-0-3-1-slice-start`, `q-0-3-1e-append-return`, `q-0-3-1c-sum-start`, `q-0-3-1j-empty`, `q-0-3-3b-unpack-ignore`, `q-0-3-2b-iterator-once`, `q-0-4-4-unhandled-typeerror`, `q-0-4-5c-context-path`, `q-0-4-5-path-join`, `q-0-4-6-write-concat`, `q-0-4-6e-encoding`, `q-0-2-2d-natural-end`, `q-0-3-1g-mutate-cell`, `q-0-3-4c-list-key-error`, `q-0-3-6-mutate-through-parameter`, `q-0-4-2-read-global`, `q-0-4-2c-conditional-local`, `q-0-1-4g-ascii`, `q-0-2-2-for-values`, `q-0-2-2c-pass`, `q-0-3-1f-del`, `q-0-3-4-lookup`.

The 23 legacy IDs compared with `e2bfdfc` were:

`q-0-1-1-core`, `q-0-1-1-b`, `q-0-1-3-b`, `q-0-1-4-a`, `q-0-2-2-a`, `q-0-3-1-b`, `q-0-3-4-b`, `q-0-3-5-a`, `q-0-4-1-ret`, `q-0-4-2b-a`, `q-0-4-3b-a`, `q-0-4-5-a`, `q-0-4-6-a`, `q-0-4-5-path-a`, `q-0-4-5-path-b`, `q-0-3-2-b`, `q-0-3-1-c`, `q-0-1-2-b2`, `q-0-1-4d-a`, `q-0-4-4e-a`, `q-0-4-6c-read`, `q-0-2-2-for`, `q-0-4-6e-eof`.

### Executed question code

Committed runner: `node scripts/run_stage0_question_snippets.mjs`. It loads the current Stage 0 TypeScript bundle, executes each code snippet in a separate temporary directory, captures stdout and exceptions, and supplies the prompt's `20` input for `q-0-1-1c-a`. It executed 92 code-bearing Stage 0 MCQs; no output is classified as an automatic pass by the runner. For the revised executable IDs below, the observed stdout/error was compared with the selected answer and explanation:

`q-0-4-5-path-a`, `q-0-1-2-b2`, `q-0-4-6c-read`, `q-0-2-2-for`, `q-0-1-0-print-apply`, `q-0-1-1-update`, `q-0-1-1f-falsy`, `q-0-1-2-type-string`, `q-0-1-2d-length-context`, `q-0-1-2e-from-import`, `q-0-1-3-operators`, `q-0-1-3c-not-or`, `q-0-1-4f-reverse`, `q-0-1-4d-escape-length`, `q-0-1-4h-substring`, `q-0-1-4b-fixed-decimals`, `q-0-1-4b-align`, `q-0-2-2e-range-step`, `q-0-3-1-slice-start`, `q-0-3-1e-append-return`, `q-0-3-1c-sum-start`, `q-0-3-1j-empty`, `q-0-3-3b-unpack-ignore`, `q-0-4-5-path-join`, `q-0-4-6-write-concat`, `q-0-2-2d-natural-end`, `q-0-3-6-mutate-through-parameter`, `q-0-4-2-read-global`, `q-0-4-2c-conditional-local`, `q-0-1-4g-ascii`, `q-0-2-2-for-values`, `q-0-3-1f-del`, `q-0-3-4-lookup`.

Non-executable/manual checks: `q-0-1-1-core` was checked against the five-value type classification in its card; `q-0-4-3b-a` was checked against the displayed Traceback and the executed `NameError` behavior in `q-0-4-3b-error-line`; `q-0-4-5c-context-path` was checked by tracing from `reports` to its sibling `data`; `q-0-4-5-a` and `q-0-4-5-a-json` were checked against the core file/encoding and later JSON cards respectively.

### Interleaving review

The Stage 0 roadmap was built through `buildInterleavedSteps`; trailing MCQ/fill-blank/reorder steps after the last card or walkthrough are:

| Lesson          | Trailing questions | Total quiz steps |
| --------------- | -----------------: | ---------------: |
| 0.1             |                  2 |               24 |
| 0.1b            |                  4 |               28 |
| 0.2             |                  2 |               15 |
| 0.3             |                  2 |               24 |
| 0.3b            |                  2 |               16 |
| 0.4             |                  2 |               12 |
| 0.4b            |                  2 |                9 |
| 0.4c            |                  5 |               26 |
| 0.9 module quiz |                 11 |               11 |

No card-based lesson has more than five trailing questions. Lesson 0.9 is cardless and its 11 module-quiz steps remain at the end by design.

### Validation

- `npm run build`: passed; Vite reported the existing large-chunk advisory (>500 kB).
- `node scripts/audit_learner_first.mjs --strict`: passed; `forwardRefs=0`, `sequenceIssues=0`, `regressionErrors=0`, `contentQualityIssues=0`. The non-blocking title-to-content review queue still reports 98 cards across the curriculum.
- `node scripts/verify_curriculum_integrity.mjs --require-tier-stages=0 --require-clean-stages=0 --require-assesses-stages=0 --py-stages=all`: passed; `passed=383/384`, `skipped=1` (`u-0-1-1c` uses `input()`), `failures=0`; CodePractice `37/37` passed.
- `node scripts/run_stage0_question_snippets.mjs`: executed 92 MCQ snippets. Expected exceptions include `TypeError` for `q-0-1-1c-a`, `FileExistsError` for `q-0-4-5-path-a`, `NameError` for `q-0-1-2e-from-import`, and `UnboundLocalError` for `q-0-4-2c-conditional-local`; each was checked against its question's selected answer/explanation.
- `git diff --check`: passed; Git emitted only the repository's LF-to-CRLF conversion warning.

### Not done / uncertainty

- No browser-based quiz interaction or real-learner test was performed; Python execution verifies behavior, not learner comprehension.
- The existing 98-card title-to-content review queue from the strict audit was not addressed by this question-review task.

### Targeted Stage 0 follow-up (2026-12-23)

The three requested questions were retained. `q-0-1-1-core` now starts directly with the variable scenario instead of a leading cue. `q-0-2-2c-pass` now requires tracking the `pass` branch and the statement after the conditional across three states; its string-based trace avoids using list methods before their lesson. `q-0-4-6e-encoding` now compares `utf-8` and `utf-8-sig` reads of a BOM-bearing file and closes file handles explicitly, avoiding a forward reference to the later `with` card. No card or UI content changed.

`node scripts/run_stage0_question_snippets.mjs --only q-0-2-2c-pass q-0-4-6e-encoding` executed both snippets: the pass trace printed `checked|READY|checked|retry|checked|`, and the BOM trace printed `False False 5 4`, matching the selected answers. `q-0-1-1-core` has no code snippet; its prompt/options were checked against the five values directly. The final strict audit reports `forwardRefs=0`.

## Stage 1 — Python Intermediate, OOP & Concurrency

### Counts and changes

Compared with the recorded starting `HEAD` `4c6d1806901d286906bf74344002428c29b533b7`, Stage 1 had 56 MCQs, 34 fill blanks, 4 reorders and 6 code practices (100 total). It now has 73 MCQs, 34 fill blanks, 4 reorders and 6 code practices (117 total). Ten existing MCQs were revised in place, 17 MCQs were added, and no questions were replaced or deleted. Stage 1 has 63 cards (45 `core`, 18 `later`); every core card has at least two directly assessed questions and every later card at least one.

| Type          | Before | Revised | Added | Replaced/deleted | After |
| ------------- | -----: | ------: | ----: | ---------------: | ----: |
| MCQ           |     56 |      10 |    17 |                0 |    73 |
| Fill blank    |     34 |       0 |     0 |                0 |    34 |
| Reorder       |      4 |       0 |     0 |                0 |     4 |
| Code practice |      6 |       0 |     0 |                0 |     6 |
| Total         |    100 |      10 |    17 |                0 |   117 |

Revised IDs (IDs retained):

`q-1-1-1-a`, `q-1-1-1-b`, `q-1-1-2-a`, `q-1-2-1-a`, `q-1-2-3-a`, `q-1-2-4-a`, `q-1-2-6-a`, `q-1-3-5-a`, `q-1-3-7-a`, `q-1-3-1i-a`.

New IDs:

`q-1-2-1b-lazy`, `q-1-2-4-keyword`, `q-1-4-2a-override`, `q-1-4-4b-mangle`, `q-1-4-3b-nested`, `q-1-4-3c-call`, `q-1-3-1-alias`, `q-1-3-1b-missing`, `q-1-3-1n-read`, `q-1-3-1c-seed`, `q-1-3-1e-clock`, `q-1-3-1f-warn`, `q-1-3-1d-first`, `q-1-3-1d2-sub`, `q-1-3-2b-first`, `q-1-3-6-assert`, `q-1-3-7b-total`.

No Stage 1 card content needed correction to make these questions answerable. No UI or Stage 2–8 content/code-practice data was changed.

### Question and code review

The Stage 1 cards and questions were reviewed against each assessed card's main `meaning`, `beginnerGotcha` and example; `advancedNote` was not used as a prerequisite for core questions. Revised/new prompts use new situations and target distinctions such as lazy generator start, wrapper keyword forwarding, instance/class attribute lookup, name mangling, `__repr__` in containers, standard-library edge cases and callable objects. Existing IDs and their tested misconception/bait were retained when revising.

Committed runner: `node scripts/run_stage1_question_snippets.mjs`. It executed all 43 MCQ `codeSnippet`s, all 34 fill-blank templates populated from their declared answer slots, and all 4 reorder questions in their correct order. Small explicit fixtures were supplied only for names/files the prompt presupposes; `fb-1-3-3b` received a `pass` body solely to make its function-signature fragment executable. The 43 MCQ runs confirmed their selected answers. Expected exceptions, checked against the prompt and explanation, were `TypeError` in `q-1-1-3-a`, `q-1-2-4-keyword`, `q-1-4-1b-a` and `q-1-4-4-b`; `UnboundLocalError` in `q-1-2-3-b`; `ValueError` in `q-1-3-4-a`; and `AttributeError` in `q-1-4-2-a`. `q-1-3-1b-a` prints `None` for the shuffled variable; the list order is intentionally nondeterministic and is not part of the answer.

`fb-1-3-6` was executed but could not complete because this environment has no installed `pytest` module (`ModuleNotFoundError`). The remaining filled templates and all correct-order reorder programs executed without an exception. Six existing CodePractice solutions/test sets were independently exercised by the curriculum-integrity verifier; see Validation.

The 30 MCQs without standalone code were checked directly against their cards and explanations rather than sent to Python: `q-1-2-4-a`, `q-1-3-1-a`, `q-1-3-2-a`, `q-1-3-5-a`, `q-1-3-6-a`, `q-1-4-1-a`, `q-1-4-3-a`, `q-1-4-4-a`, `q-1-5-1-a`, `q-1-4-6-a`, `q-1-3-2-b`, `q-1-3-7-b`, `q-1-4-3-b`, `q-1-5-1-b`, `q-1-2-1d-a`, `q-1-4-2b-a`, `q-1-4-3e-a`, `q-1-3-1g-a`, `q-1-3-1e-a`, `q-1-3-1f-a`, `q-1-3-1d-a`, `q-1-3-3b-a`, `q-1-3-6b-a`, `q-1-3-3b-types`, `q-1-3-1-b`, `q-1-3-6-b`, `q-1-3-1e-clock`, `q-1-3-1f-warn`, `q-1-3-6-assert`, `q-1-3-7b-total`. These are concept/diagram/error-report prompts with no executable standalone `codeSnippet` field.

The fill-blank audit found no supplied blanks and no mismatch between `___BLANK___` placeholders and declared answer slots. Coverage was updated in `M-S1-02`, `M-S1-03` and `M-S1-04` in `docs/curriculum_coverage_matrix.md`.

### Interleaving review

Measured by building the Stage 1 roadmap with `buildRoadmapStages` and counting quiz steps after the final card/walkthrough in each lesson:

| Lesson                     | Trailing questions | Total quiz steps |
| -------------------------- | -----------------: | ---------------: |
| 1.1                        |                  0 |                8 |
| 1.2                        |                  2 |               10 |
| 1.2b                       |                  2 |               13 |
| 1.3                        |                  0 |               18 |
| 1.3b                       |                  1 |               10 |
| 1.4                        |                  2 |               28 |
| 1.4b                       |                  2 |               19 |
| 1.5                        |                  3 |                6 |
| 1.9 module quiz (cardless) |                 13 |               13 |

No card-based lesson has more than five trailing questions. The cardless 1.9 module quiz is intentionally presented as a block, so its 13 questions remain together at the end.

### Validation

- `npm run build`: passed (`tsc -b` and Vite production build); Vite retained its large-chunk advisory (2,483.83 kB minified JS, above the 500 kB threshold).
- `node scripts/audit_learner_first.mjs --strict`: passed; `coverageMatrixErrors=0`, `contentQualityIssues=0`, `duplicateIds=0`, `brokenPrereqs=0`, `forwardRefs=0`, `sequenceIssues=0`, `regressionErrors=0`. The non-blocking title-to-content review queue remains 98 cards.
- `node scripts/verify_curriculum_integrity.mjs --require-tier-stages=1 --require-clean-stages=1 --require-assesses-stages=1 --py-stages=1`: passed; duplicate/reference/roadmap-tier-unlock errors all 0, Stage 1 Python card examples `63/63`, skipped `0`, failures `0`; CodePractice test cases `16/16`, failures `0`.
- `node scripts/audit_stage1_question_coverage.mjs`: passed; current counts match the table, no core/later quota gaps, no fill-blank placeholder/slot mismatches. No card-based lesson exceeds five trailing questions; the 13-question 1.9 module quiz is cardless by design.
- `node scripts/run_stage1_question_snippets.mjs`: exited successfully after running 43 MCQ snippets, 34 completed fill-blank templates and 4 correct-order reorder snippets. The `pytest.approx` template `fb-1-3-6` could not complete because `pytest` is not installed (`ModuleNotFoundError`); all other fill-blank and reorder executions completed, and MCQ expected exceptions are enumerated above.
- `git diff --check`: passed; only LF-to-CRLF working-copy warnings were emitted.

### Not done / uncertainty

- `fb-1-3-6` remains unverified at runtime in this environment because `pytest` is not installed; the intended `pytest.approx` expression was not substituted with a fake implementation.
- No browser-based learner interaction or real-learner study was performed; code execution confirms runtime behavior, not learner comprehension.

### Targeted Stage 1 follow-up (2026-12-23)

Question counts remain 73 MCQs, 34 fill blanks, 4 reorders and 6 code practices (117 total); no questions were added or deleted. Five of the 90 legacy questions were revised in place (`q-1-5-1-b`, `q-1-4-3e-a`, `fb-1-4-3e`, `ro-1-1-1`, `ro-1-3-1h`); the other 85 were classified Giữ with an ID-specific rationale in [`stage1_legacy_question_audit.md`](stage1_legacy_question_audit.md). Three previously revised MCQs were also corrected: `q-1-1-2-a` now has answer-only options and asks for both key values and sorted names; `q-1-2-4-a` and `q-1-3-5-a` have `correctIndex: 0` for their intended answers. Thus eight existing Stage 1 question IDs were touched in this follow-up, with no ID changes. No card edits or UI changes were needed.

Blind audit artifacts: `scripts/blind_stage1_question_audit.mjs` exports prompts/options/templates without answer keys, explanations or hints, shuffles reorder lines deterministically, and compares separately recorded predictions. Final compare: 111/111 correct, no failures, missing or extra IDs. This covers MCQ, fill blank and reorder only; CodePractice is checked separately. The six existing CodePractice tasks remained unchanged.

Executed-code check reused `scripts/run_stage1_question_snippets.mjs`: 43 MCQ snippets, 34 completed fill-blank templates and all 4 correct-order reorders were run. The MCQs without standalone snippets were reviewed manually (30 IDs; runner lists them on output). `fb-1-3-6` is the one template that could not complete: this environment lacks `pytest` (`ModuleNotFoundError`); the intended expression was not replaced with a fake implementation. Integrity verification separately passed the six CodePractice tasks (16/16 cases).

Final checks: `npm run build` passed (Vite's existing >500 kB chunk advisory remains); `node scripts/audit_learner_first.mjs --strict` passed with `forwardRefs=0`, `contentQualityIssues=0`, and the existing 98-card title-to-content review queue; Stage 1 integrity passed with 63/63 Python card examples and 16/16 CodePractice cases; `node scripts/audit_stage1_question_coverage.mjs` found no tier/coverage or fill-blank gaps and no card-based lesson with more than five trailing questions. The 1.9 module quiz has 13 trailing steps and is cardless by design. `git diff --check` passed (only Git's LF-to-CRLF working-copy warnings). M-S1-01 through M-S1-05 already reference the retained IDs and assessed cards, so their coverage mapping did not change.

## Stage 2 — NumPy question review (2026-12-23)

### Counts and changes

The baseline was recorded at HEAD `6abab900c94b47f8a301eff4d7752f68b923530c`. Counts changed from 46 MCQs, 24 fill blanks, 3 reorders and 0 CodePractice questions (73 total) to 65 MCQs, 28 fill blanks, 3 reorders and 0 CodePractice questions (96 total). No question was deleted, and no Stage 2 CodePractice or UI data was added or changed.

Fourteen retained MCQ IDs were revised: `q-2-1-2-a`, `q-2-1-3-a`, `q-2-1-4-a`, `q-2-2-3-a`, `q-2-3-4-a`, `q-2-4-4-a`, `q-2-4-5-a`, `q-2-4-4-b`, `q-2-1-2-b`, `q-2-1-4-b`, `q-2-4-4b-b`, `q-2-1-2-c`, `q-2-1-1-list-array` and `q-2-1-4d-float16`. The change to `q-2-2-3-a` is an additional direct `assesses` link to the View/Copy card it already tests; the other revisions retain their IDs and tested distinction. New IDs: `q-2-1-1-add`, `q-2-1-1b-sample-shape`, `q-2-1-2-full`, `q-2-1-3-rng-state`, `q-2-1-3b-reset`, `q-2-1-4-nep50`, `q-2-1-4d-precision`, `q-2-1-4c-round-negative`, `q-2-2-1-ambiguous-reshape`, `q-2-2-1e-batch-transpose`, `q-2-2-1f-keep-batch`, `q-2-2-2d-rows`, `q-2-3-1-negative-floor`, `q-2-3-1c-abs-exp`, `q-2-4-0-extremes`, `q-2-3-3b-empty`, `q-2-4-2b-clip-copy`, `q-2-4-3a-batch`, `q-2-4-4-inf`, `fb-2-2-3c-index`, `fb-2-2-3e-filter`, `fb-2-4-2d-counts` and `fb-2-4-4e-log1p`. No IDs were removed.

The only card edit is `u-2-4-4`: its main meaning now explicitly says `nan == nan` is `False`, so the retained equality-vs-`np.isnan` question does not depend on the gotcha text. No other card needed a content change. Static direct-assessment audit: no core card remains below two questions and no later card is without a question. The 23 new question IDs were added to the relevant `M-S2-01` through `M-S2-04` rows in `docs/curriculum_coverage_matrix.md`; `M-S2-05` is unchanged.

### Question and code review

The revised/new questions were checked against the main card material; advanced notes were not used to justify core answers. New prompts cover mixed-dtype inference, batch-axis interpretation, choosing the correct initializer, generator state/reseeding, narrow integer overflow, reduced-precision loss, negative half rounding, ambiguous reshape, moving selected axes, squeezing one axis, stack axis placement, negative floor division, chained ufunc use, global reductions, empty-array truthiness, clip copy behavior, per-row argmax and distinguishing `nan` from `inf`. New values and contexts were used rather than simply replaying the card examples. Distractors target plausible mistakes and questions asking for a repair do not state the repair in the prompt.

Committed runner: `node scripts/run_stage2_question_snippets.mjs`. It executes standalone MCQ snippets, prompt-derived inline-code fixtures for MCQs without `codeSnippet`, every fill-blank template populated from its declared answer slots, all correct and accepted reorder orders, and all six variants each of `var-py-axis` and `var-py-argsort`. The inline `np.memmap` cases use small temporary fixtures; the 40 GB performance scenario in `q-2-4-5-a` was not benchmarked at that size. `q-2-3-3-a` intentionally raises `ValueError`; `q-2-4-4-a` returns a NaN array and emits NumPy's expected invalid-division `RuntimeWarning`. The unique-unpack, split and singular-matrix error cases are caught and checked in their inline fixtures. All other question executions completed without an uncaught exception.

All 27 MCQs without a standalone `codeSnippet` were given a prompt-derived executable fixture and run. Their IDs are listed in the runner output. The fixtures for `q-2-1-5-b` and `q-2-4-5-a` use small temporary memory-mapped files, so they check the API/setup but do not demonstrate actual 40 GB paging performance. All 28 fill-blank templates matched their answer-slot count; no blank was supplied by the template. The two accepted orders for `r-2-4-4b` both executed.

### Interleaving review

Measured by `buildRoadmapStages()` and counting quiz steps after the final card or walkthrough in each Stage 2 lesson. Card-based lessons have at most four trailing questions (2.3, 2.4 and 2.4b). The only lesson above five is the existing cardless module quiz `2.9` with 13 questions; as with the Stage 1 module quiz, it is intentionally a question-only block.

### Validation

- `node scripts/run_stage2_question_snippets.mjs` — PASS: 38 standalone MCQ snippets, 27 prompt-derived inline MCQ fixtures, 28 completed fill-blank templates, 4 correct/accepted reorder orders, and 12 parameterized variants executed. `q-2-3-3-a` raises its expected `ValueError`; `q-2-4-4-a` emits NumPy's expected invalid-division `RuntimeWarning`. The runner completed, and no other snippet had an uncaught exception. Direct-assessment counts: no core card below two questions and no later card without a question.
- `npm run build` — PASS (`tsc -b` and Vite production build); Vite reports the existing >500 kB chunk-size advisory.
- `node scripts/audit_learner_first.mjs --strict` — PASS; `contentQualityIssues=0`, `duplicateIds=0`, and `coverageMatrixErrors=0`. It still reports the general title-to-content review queue; Stage 2 entries include `u-2-4-3` (example token `K`), `u-2-4-4d` (meaning token `inf`), and `u-2-4-5` (example token `RAM`). These are non-blocking card-review signals left unchanged because this task is question-only.
- `node scripts/verify_curriculum_integrity.mjs --require-tier-stages=2 --require-clean-stages=2 --require-assesses-stages=2 --py-stages=2` — PASS; Stage 2 Python examples `52/52`, skipped `0`, failures `0`; no duplicate, reference, roadmap/tier/unlock errors. CodePractice tests: `0/0` (Stage 2 has none).
- `git diff --check` — PASS (no whitespace errors).

Interleaving was measured from `buildRoadmapStages()` (which calls `buildInterleavedSteps`) after the final card/walkthrough. Card-based lessons have at most four trailing quiz steps. The only lesson above five is the existing cardless module quiz `2.9`, with 13 trailing questions; this intentional question-only block is unchanged.

### Not done / uncertainty

- No 40 GB file or constrained-RAM benchmark was created; `np.memmap` behavior was executed against small temporary files only.
- No browser-based learner interaction or real-learner study was performed; execution confirms runtime behavior, not learner comprehension.

## Stage 3 — Matplotlib question review (2026-12-23)

### Counts and changes

Baseline recorded at HEAD `db13e51c0ff67473e1ca17da336922ab3e25727b`: 25 MCQs, 11 fill blanks, 1 reorder and 0 CodePractice questions (37 total). The final bank has 44 MCQs, 13 fill blanks, 1 reorder and 0 CodePractice questions (58 total). Thirteen existing MCQs and one fill blank were revised in place; 19 MCQs and two fill blanks were added. No question was deleted or replaced, and all existing question IDs were retained.

| Type          | Before | Revised | Added | Replaced/deleted | After |
| ------------- | -----: | ------: | ----: | ---------------: | ----: |
| MCQ           |     25 |      13 |    19 |                0 |    44 |
| Fill blank    |     11 |       1 |     2 |                0 |    13 |
| Reorder       |      1 |       0 |     0 |                0 |     1 |
| Code practice |      0 |       0 |     0 |                0 |     0 |
| Total         |     37 |      14 |    21 |                0 |    58 |

Revised MCQ IDs: `q-3-1-1-a`, `q-3-1-1-line`, `q-3-1-1-state`, `q-3-1-1b-bar`, `q-3-1-2-a`, `q-3-1-2-sc`, `q-3-1-3-title`, `q-3-1-3b-label`, `q-3-2-1-a`, `q-3-2-2-b`, `q-3-2-2-c`, `q-3-2-4-a` and `q-3-3-2-b`. New MCQ IDs: `q-3-1-1c-index`, `q-3-1-1b-pairing`, `q-3-1-1d-edge`, `q-3-1-2-context`, `q-3-1-2-style`, `q-3-1-2c-grid`, `q-3-1-3-label-vs-legend`, `q-3-1-3c-nonpositive`, `q-3-1-figure-state`, `q-3-1-3b-padding`, `q-3-2-1-unpack`, `q-3-2-2-share`, `q-3-2-4d-after-labels`, `q-3-2-4c-tick-params`, `q-3-2-4b-common-scale`, `q-3-1-3-axis-labels`, `q-3-1-1f-gray-print`, `q-3-1-1e-override` and `q-3-1-3e-missing-legend`.

Revised fill-blank ID: `fb-3-1-3c` (now tests all three taught limits/scale calls). Added fill-blank IDs: `fb-3-2-2b-limits` and `fb-3-2-4f-transpose`. No Stage 3 card, UI or CodePractice data was changed. `M-S3-01` and `M-S3-02` list the new direct-assessment IDs; `M-S3-03` remains unchanged.

### Question review

The new contexts test pyplot's current Figure and default X positions, matching bar labels to values, histogram edge behavior, scatter vs line, visual encodings, labels vs legends, log-scale limits, Axes layout, and consistent color scaling. Core questions were checked against card main content rather than `advancedNote`. Review found and corrected two issues while retaining IDs: `q-3-2-2-c` had a stale `correctIndex` after its options changed (now index `0`), and `q-3-1-1-state` used the later term `Axes` even though it assesses the pyplot Figure card (now asks only which Figure is current). The common-scale question now states that both images use the same colormap.

### Executed question code

Runner: `node scripts/run_stage3_question_snippets.mjs`. It executes all 10 MCQ `codeSnippet` fields, 34 inline MCQ fixtures, all 13 fill blanks after substituting every answer, and the reorder's correct order. It checks expected exception types and has explicit selected-answer/stdout assertions for `q-3-2-2-c` and `q-3-1-1-state`; other outputs are printed for review rather than all being asserted. The confirmed expected exceptions are `RuntimeError` (`q-3-1-2-a`), `TypeError` (`q-3-2-2-a`, `q-3-2-4b-a`), `ValueError` (`q-3-2-3-a`) and `AttributeError` (`q-3-2-1-unpack`). Runtime: Python 3.13.7, NumPy 2.5.2 and Matplotlib 3.11.2. The selected `bar_label` format in `q-3-1-3b-padding` was separately executed and produced `12,500` and `9,300`.

### Interleaving review

Measured from the Stage 3 roadmap generated by `buildRoadmapStages()`/`buildInterleavedSteps`. Trailing quiz counts are `3.1=3`, `3.2=1`, `3.3=2`; no card-based lesson exceeds five. Cardless module quiz `3.4` has 14 trailing questions and remains an intentional question-only block. Direct-assessment gaps: core `none`, later `none`.

### Validation

- `node scripts/run_stage3_question_snippets.mjs` — PASS: 10 MCQ snippets, 34 inline fixtures, 13 completed fill blanks and 1 reorder order executed; expected errors matched; answer/output guards passed; direct-assessment gaps `core=none`, `later=none`; card-based lessons above five trailing questions `none`.
- `npm run build` — PASS (`tsc -b` and Vite production build); Vite reports the existing >500 kB chunk advisory (2,549.58 kB minified JS).
- `npx tsc --noEmit` — PASS.
- `node scripts/audit_learner_first.mjs --strict` — PASS; `coverageMatrixErrors=0`, `untestedExampleTokensInExercises=0`, `cardsWithoutExercises=0`, `contentQualityIssues=0`, `duplicateIds=0`, `brokenPrereqs=0`, `forwardRefs=0`, `sequenceIssues=0` and `regressionErrors=0`. The informational title-to-content queue includes four Stage 3 card candidates: `u-3-2-1` (`OOP`), `u-3-2-2b` (`Axes`), `u-3-2-1b` (`Artist`) and `u-3-2-2c` (`X`); cards were outside this question-only change.
- `node scripts/verify_curriculum_integrity.mjs --require-tier-stages=3 --require-clean-stages=3 --require-assesses-stages=3 --py-stages=3` — PASS; Stage 3 Python examples `30/30`, skipped `0`, failures `0`; duplicate/reference/roadmap-tier-unlock errors `0`; CodePractice tests `0/0`.
- `git diff --check` — PASS (Git may emit LF-to-CRLF working-copy warnings).

### Not done / uncertainty

The `plt.show()` snippet and reorder run with Matplotlib's non-interactive Agg backend, which emits the expected non-interactive warning; this does not verify GUI blocking behavior on a desktop backend. No browser-based learner interaction or real-learner study was performed; executed code validates runtime behavior, not learner comprehension.

## Stage 4 — Pandas question review (2026-12-23)

### Counts and changes

Baseline recorded before edits at HEAD `bf9e2d02d1428bd752a37929fdb63ff7423a088c`: 38 MCQs, 24 fill blanks, 2 reorder questions and 0 CodePractice questions (64 total). The final bank has 47 MCQs, 24 fill blanks, 2 reorder questions and 0 CodePractice questions (73 total). Eight existing MCQs were revised in place and nine MCQs were added; no question was deleted or replaced, and existing IDs were retained.

| Type          | Before | Revised | Added | Replaced/deleted | After |
| ------------- | -----: | ------: | ----: | ---------------: | ----: |
| MCQ           |     38 |       8 |     9 |                0 |    47 |
| Fill blank    |     24 |       0 |     0 |                0 |    24 |
| Reorder       |      2 |       0 |     0 |                0 |     2 |
| Code practice |      0 |       0 |     0 |                0 |     0 |
| Total         |     64 |       8 |     9 |                0 |    73 |

Revised MCQ IDs: `q-4-2-4-a`, `q-4-2-5-a`, `q-4-2-6-a`, `q-4-3-1-a`, `q-4-3-2-a`, `q-4-3-3-b`, `q-4-3-6-a` and `q-4-3-4-c`. Added MCQ IDs: `q-4-1-1-labels`, `q-4-1-2-header`, `q-4-1-1c-head-shape`, `q-4-1-2d-numeric`, `q-4-1-2c-series`, `q-4-1-1d-assignment-align`, `q-4-2-2c-drop-column`, `q-4-3-2d-csv-header` and `q-4-3-4f-concat-align`. No fill blank or reorder IDs changed; no item was deleted. Six generated variants `var-pd-quantile-v0` through `var-pd-quantile-v5` were revised in the parameterized generator; the generated variant count remains 18. No Stage 4 card, UI or CodePractice data was changed. `M-S4-01`, `M-S4-02a` and `M-S4-03` now list the added direct-assessment IDs.

### Question and code review

Core questions assess material taught in the cards' main content; none relies on `advancedNote`. The revised `q-4-3-4-c` now tests the taught distinction between `pivot_table(..., aggfunc="mean")` for numeric measurements and `crosstab` for pair counts, rather than relying on `df.pivot` from an advanced note. New contexts check Index labels/alignment, CSV headers, Series-vs-DataFrame shape, safe column removal, CSV export, and horizontal concat alignment. The six `var-pd-quantile` variants now apply fixed `pd.cut` boundaries instead of only testing sequential label assignment. No fill-blank question was changed or added.

Committed runner: `node scripts/run_stage4_question_snippets.mjs`. It executes every MCQ snippet or prompt-derived fixture, all fill blanks after inserting every declared answer, both reorder items in canonical order, and all 18 generated variants. It prints the selected answer and captured output/error for review; expected errors are `ValueError` in `q-4-1-1-df`, `q-4-2-1-a`, `q-4-2-3-a` and `fb-4-2-2`, `AttributeError` in `q-4-2-3b-a`, and `KeyError` in `q-4-3-5-a`. Runtime: Python 3.13.7 and Pandas 3.0.5. No snippet was intentionally skipped.

### Interleaving review

Measured from the Stage 4 roadmap produced by `buildRoadmapStages()`, which invokes `buildInterleavedSteps`. Trailing quiz counts are `4.1=0`, `4.2=3`, `4.2b=2`, `4.3=0` and `4.3b=4`; no card-based lesson exceeds five. Cardless module quiz `4.6` has 14 trailing questions, an intentional question-only block.

### Validation

- `node scripts/run_stage4_question_snippets.mjs` — PASS: 47 MCQs (13 standalone snippets and 34 prompt-derived fixtures), 24 completed fill blanks, 2 reorder items and 18 generated variants executed; no snippet skipped and no unexpected/missing exception mismatch; core quota gaps `none`, later-card gaps `none`; no CodePractice items were added. The runner reports only `4.6` above five trailing questions.
- `npm run build` — PASS (`tsc -b` and Vite production build); Vite emitted the existing >500 kB chunk-size advisory (2,536.22 kB minified JS).
- `node scripts/audit_learner_first.mjs --strict` — PASS (exit 0): `coverageMatrixErrors=0`, `untestedExampleTokensInExercises=0`, `cardsWithoutExercises=0`, `contentQualityIssues=0`, `duplicateIds=0`, `brokenPrereqs=0`, `forwardRefs=0`, `sequenceIssues=0`, `regressionErrors=0`.
- `node scripts/verify_curriculum_integrity.mjs --require-tier-stages=4 --require-clean-stages=4 --require-assesses-stages=4 --py-stages=4` — PASS: Stage 4 Python examples `41/41`, skipped `0`, failures `0`; duplicate/reference/roadmap-tier-unlock errors `0`; CodePractice tests `0/0`.
- `git diff --check` — PASS (no whitespace errors).

### Not done / uncertainty

No browser-based learner interaction or real-learner study was performed. Executed outputs validate runtime behavior in the recorded Python/Pandas environment, not learner comprehension across environments.

## Stage 5 — Seaborn question review (2026-12-23)

### Counts and changes

Baseline recorded before edits at HEAD `bf9e2d02d1428bd752a37929fdb63ff7423a088c`: 8 MCQs, 6 fill blanks, 1 reorder and 0 CodePractice questions (15 total). The final bank has 13 MCQs, 6 fill blanks, 1 reorder and 0 CodePractice questions (20 total). Eight existing MCQs and two existing fill blanks were revised in place; five MCQs were added. No question was deleted or replaced, and all existing IDs were retained.

| Type          | Before | Revised | Added | Replaced/deleted | After |
| ------------- | -----: | ------: | ----: | ---------------: | ----: |
| MCQ           |      8 |       8 |     5 |                0 |    13 |
| Fill blank    |      6 |       2 |     0 |                0 |     6 |
| Reorder       |      1 |       0 |     0 |                0 |     1 |
| Code practice |      0 |       0 |     0 |                0 |     0 |
| Total         |     15 |      10 |     5 |                0 |    20 |

Revised MCQ IDs: `q-5-1-0a`, `q-5-1-1-a`, `q-5-1-1b-a`, `q-5-1-2-a`, `q-5-1-2-b`, `q-5-1-2b-a`, `q-5-1-3-b` and `q-5-1-4-a`. Revised fill-blank IDs: `fb-5-1-1` and `fb-5-1-1b`.

New IDs: `q-5-1-0-observations`, `q-5-1-0b-mapping`, `q-5-1-1b-b`, `q-5-1-2c-mean` and `q-5-1-2d-duplicate-x`. No Stage 5 card, UI or CodePractice data was changed. No core card remains below two directly assessed questions; neither later card is without a question. `M-S5-01` now lists all direct question IDs; `M-S5-02` was already accurate and remains unchanged.

### Question and code review

The revised prompts preserve the original distinctions: long vs wide layout, the one-axis `countplot` constraint, float formatting in `heatmap`, boxplot vs barplot, scatterplot vs lineplot, heatmap annotations and Figure-level facets. New contexts test repeated entity IDs as separate measurements, parameter-to-column mapping, histogram bins vs row count, grouped mean vs count, and aggregation/sorting of repeated lineplot x-values. Core questions rely on card main material, not `advancedNote`; KDE and `relplot` questions directly assess their later cards. The fill blanks contain no supplied answer slot and use changed contexts rather than copying the card examples.

Committed runner: `node scripts/run_stage5_question_snippets.mjs`. It executes every Stage 5 MCQ `codeSnippet`, all six fill-blank templates after substituting every declared answer slot, the reorder's correct order and its accepted alternate order, and checks direct-assessment quotas, blank counts and roadmap interleaving. Runtime was Python 3.13.7, Seaborn 0.13.2, Pandas 3.0.5 and Matplotlib 3.11.2. The expected errors were `TypeError` in `q-5-1-1-a` (both `x` and `y` passed to `countplot`) and `ValueError` in `q-5-1-2-a` (`fmt="d"` used with float values). No snippet was skipped.

### Interleaving review

Measured from `buildRoadmapStages({}, "all", false)`, which uses `buildInterleavedSteps`. Card-based lesson `5.1` has 2 trailing quiz steps: `q-5-1-1-a` and the existing inline Stage 0 spiral question `inline-spiral:stage_5_seaborn_viz:q-0-1-2b-measurement`. The cardless module quiz `5.2` has 9 trailing questions (6 selected Stage 5 questions plus 3 prior-stage spiral questions); it is the intentionally question-only module block generated by the roadmap. No card-based Stage 5 lesson has more than five trailing questions.

### Validation

- `node scripts/run_stage5_question_snippets.mjs` — PASS: 13 MCQ snippets, 6 completed fill blanks, 2 reorder orders executed; expected errors matched; `failures=0`; direct-assessment gaps `core=none`, `later=none`; blank mismatches `none`.
- `npm run build` — PASS (`tsc -b` and Vite production build); Vite reports the existing >500 kB chunk advisory (recorded at 2,536.22 kB minified JS).
- `npx tsc --noEmit` — PASS.
- `node scripts/audit_learner_first.mjs --strict` — PASS (exit code `0`); `coverageMatrixErrors=0`, `untestedExampleTokensInExercises=0`, `cardsWithoutExercises=0`, `contentQualityIssues=0`, `duplicateIds=0`, `brokenPrereqs=0`, `forwardRefs=0`, `sequenceIssues=0` and `regressionErrors=0`. No Stage 5 audit issue was reported.
- `node scripts/verify_curriculum_integrity.mjs --require-tier-stages=5 --require-clean-stages=5 --require-assesses-stages=5 --py-stages=5` — PASS; no duplicate, reference or roadmap/tier/unlock errors; Stage 5 Python card examples `11/11`, skipped `0`, failures `0`; CodePractice `0/0`.
- `git diff --check` — PASS; no whitespace errors (Git emitted LF-to-CRLF working-copy warnings).

### Not done / uncertainty

No browser-based interaction or learner study was performed. The Python run validates behavior in the recorded environment, not comprehension across environments or by first-time learners. The 9-item `5.2` module quiz remains a deliberate question-only block; the card-based lesson stays below the requested five-trailing-question threshold.

## Stage 6 — Scikit-learn question review (2026-12-23)

### Counts and changes

Baseline recorded before Stage 6 edits at HEAD `db13e51c0ff67473e1ca17da336922ab3e25727b`: 52 MCQs, 26 fill blanks, 1 reorder and 0 CodePractice (79 static questions), plus 18 parameterized variants. The final bank has 93 MCQs, 26 fill blanks, 1 reorder and 0 CodePractice (120 static questions), plus the same 18 parameterized variants (138 total pool items). Sixteen existing MCQs and one existing fill-blank hint were revised in place; 41 MCQs were added. No question was replaced or deleted; all prior IDs remain.

| Type          | Before | Revised | Added | Replaced/deleted | After |
| ------------- | -----: | ------: | ----: | ---------------: | ----: |
| MCQ           |     52 |      16 |    41 |                0 |    93 |
| Fill blank    |     26 |       1 |     0 |                0 |    26 |
| Reorder       |      1 |       0 |     0 |                0 |     1 |
| Code practice |      0 |       0 |     0 |                0 |     0 |
| Total static  |     79 |      17 |    41 |                0 |   120 |

Revised MCQ IDs: `q-6-1-1-b`, `q-6-1-4b-a`, `q-6-2-1-a`, `q-6-2-3-a`, `q-6-2-3b-a`, `q-6-2-4-a`, `q-6-2-4b-a`, `q-6-3-1-a`, `q-6-3-3-b`, `q-6-4-4-b`, `q-6-4-5-a`, `q-6-1-3b-mf`, `q-6-3-1b-a`, `q-6-2-3d-perm`, `q-6-4-4-disp` and `q-6-2-1-linear`. Revised fill-blank ID: `fb-6-4-4` (hint wording only).

New MCQ IDs: `q-6-1-3c-median`, `q-6-1-4-minmax-middle`, `q-6-1-4b-order-trace`, `q-6-1-4e-nominal`, `q-6-2-1-coef-intercept`, `q-6-2-1c-proba`, `q-6-2-3-leaf-regression`, `q-6-2-3e-plot-fitted`, `q-6-2-3f-permutation-drop`, `q-6-2-3g-column-shape`, `q-6-4-1-kfold-limits`, `q-6-4-1d-groups-source`, `q-6-4-1e-validation-shape`, `q-6-4-2b-fit-budget`, `q-6-4-4-confusion-cell`, `q-6-4-4f-support`, `q-6-4-4c-load-joblib`, `q-6-1-1b-random-state`, `q-6-1-1-fit-transform`, `q-6-1-2b-baseline-compare`, `q-6-1-3c-leakage`, `q-6-1-4-standardization`, `q-6-2-3-class-leaf`, `q-6-2-3c-svr`, `q-6-2-3d-causality`, `q-6-2-3e-feature-names`, `q-6-1-4b-nominal-trap`, `q-6-1-4e-fit-train`, `q-6-2-1-linear-combine`, `q-6-2-1c-predict-max`, `q-6-2-3f-correlated`, `q-6-4-4e-precision-recall`, `q-6-4-4-multiclass-cell`, `q-6-4-4f-averaging`, `q-6-2-3g-route-columns`, `q-6-4-1-kfold-shuffle`, `q-6-4-1d-group-splitter`, `q-6-4-1c-train-score`, `q-6-4-1e-curve-choice`, `q-6-4-2b-sampled-vs-grid` and `q-6-4-4c-save-pipeline`. No Stage 6 card or UI was changed, and no CodePractice question was added. The Stage 6 rows in `M-S6-01a`, `M-S6-01b`, `M-S6-02a`, `M-S6-02b` and `M-S6-04a` now include the added direct-question IDs. Every core card has at least three directly assessed questions after adding a distinct angle to each of the 15 core cards that had exactly two; all later cards have at least one direct assessment.

### Question and code review

Revised items retain their original IDs and traps while clarifying the requested operation, correcting misleading distractors/explanations, or fixing assessed-card links. Notable repairs include the estimator-method distinction (`q-6-1-1-b`), `OneHotEncoder` handling (`q-6-1-4b-a`), the Pipeline answer index (`q-6-2-3b-a`), silhouette interpretation (`q-6-3-1b-a`), and the balanced-class assessment link (`q-6-4-4-b`). New items use distinct data and situations rather than copying card examples: repeatable synthetic data, estimator method selection, baseline comparison, imputer leakage, scaler calculations, ordinal/one-hot encoding traps, linear-model equations, classifier/regressor leaf predictions, LogisticRegression probability selection, correlated feature importance, tree plot labels/colors, grouped and stratified validation decisions, validation-score interpretation, CV fit budgets and outputs, randomized-vs-grid search, confusion-matrix reading, per-class metrics/averaging and model loading. Fifteen core cards that previously had exactly two direct assessments each gained a third question on a separate main-card idea. Core questions rely on card main material rather than `advancedNote`; no fill-blank supplies any answer slot. The KFold item was revised to have exactly one unguaranteed property.

### Executed question code

Committed runner: `node scripts/run_stage6_question_snippets.mjs`. It imports the Stage 6 bundle and all parameterized variants; executes every static MCQ `codeSnippet`, every filled fill-blank template, the reorder's correct order, all 12 executable snippets from the Stage 6 generated variants, and validation checks for the six generated Train/Validation tables. It also checks selected output for trace snippets, direct-assessment quotas and roadmap interleaving. The `RandomizedSearchCV` fit-budget check runs the search and verifies the six candidates across four folds (24 CV fits). No code snippet failed or was skipped. The six validation-table variants contain no executable code; the runner independently parses each candidate and verifies the selected configuration has the highest Validation score.

### Interleaving review

Measured from `buildRoadmapStages()`, which invokes `buildInterleavedSteps`. Trailing quiz counts for card-based lessons are `6.1=0`, `6.1b=2`, `6.2=3`, `6.2b=1`, `6.3=3`, `6.4=1` and `6.4b=2`; none exceeds five. Cardless module quiz `6.8` has 14 trailing questions and no card content, so it is not included in the card-based threshold.

### Validation

- `node scripts/run_stage6_question_snippets.mjs` — PASS: 14 static MCQ snippets, 12 generated snippets, 26 completed fill blanks and 1 correct-order reorder executed; 6 generated validation tables checked; failures `0`; core/later direct-assessment gaps `none`; core cards exactly at two `none`; no card-based lesson above five trailing questions. Stage 6 counts: 93 MCQs, 26 fill blanks, 1 reorder, 0 CodePractice, plus 18 generated variants.
- `npm run build` — PASS (`tsc -b` and Vite production build); Vite emitted the >500 kB chunk advisory (2,598.37 kB minified JS).
- `node scripts/audit_learner_first.mjs --strict` — PASS (exit 0): `coverageMatrixErrors=0`, `untestedExampleTokensInExercises=0`, `cardsWithoutExercises=0`, `contentQualityIssues=0`, `duplicateIds=0`, `brokenPrereqs=0`, `forwardRefs=0`, `sequenceIssues=0` and `regressionErrors=0`.
- `node scripts/verify_curriculum_integrity.mjs --require-tier-stages=6 --require-clean-stages=6 --require-assesses-stages=6 --py-stages=6` — PASS: duplicate/reference/roadmap-tier-unlock errors `0`; Stage 6 Python card examples `54/54`, skipped `0`, failures `0`; CodePractice tests `0/0`.
- `git diff --check` — PASS (exit 0); only Git LF-to-CRLF working-copy warnings were emitted.

### Not done / uncertainty

No browser-based UI interaction or real-learner study was performed. Execution validates the recorded local Python/scikit-learn environment, not comprehension or compatibility across other package versions. Concept-only code fragments in prompts/options are not standalone programs; runnable `codeSnippet`, completed `codeTemplate` and reorder code were executed.

## Stage 7 — Librosa audio question review (2026-12-23)

### Counts and changes

Baseline recorded at HEAD `38f72ba120b4a626933357d15e6b8cad715b624e`: 7 static MCQs, 4 fill blanks, 2 reorders and 0 CodePractice questions (13 static questions), plus 18 existing parameterized MCQ variants (31 total pool items). The updated bank has 13 static MCQs, 4 fill blanks, 2 reorders and 0 CodePractice questions (19 static questions), plus the same 18 parameterized variants (37 total pool items). Seven existing MCQs were revised in place and six MCQs were added. No question was replaced or deleted; existing IDs remain. No Stage 7 card, UI or CodePractice data was changed.

| Type              | Before | Revised | Added | Replaced/deleted | After |
| ----------------- | -----: | ------: | ----: | ---------------: | ----: |
| Static MCQ        |      7 |       7 |     6 |                0 |    13 |
| Parameterized MCQ |     18 |       0 |     0 |                0 |    18 |
| Fill blank        |      4 |       0 |     0 |                0 |     4 |
| Reorder           |      2 |       0 |     0 |                0 |     2 |
| Code practice     |      0 |       0 |     0 |                0 |     0 |
| Total pool items  |     31 |       7 |     6 |                0 |    37 |

Revised MCQ IDs: `q-7-1-1-a`, `q-7-1-1-b`, `q-7-1-2-c`, `q-7-1-2-b`, `q-7-1-2-a`, `q-7-1-3-a` and `q-7-1-2a-stft`.

New MCQ IDs: `q-7-1-1-mono`, `q-7-1-1-nyquist`, `q-7-1-2a-hop`, `q-7-1-2b-zcr`, `q-7-1-2d-hop` and `q-7-1-3d-octave`. No IDs were removed. `M-S7-01` now lists these six additions, and its Core API requirements no longer include `spectral_centroid` or `rms`, which appear only in an `advancedNote`; no question uses those notes.

### Question and code review

All ten Stage 7 cards and their existing questions were read directly. Revised questions retain their IDs and original tested distinctions while replacing implausible distractors or clarifying what is being tested. In particular, `q-7-1-1-a` no longer depends on `sr=None` from an `advancedNote`; it tests the sample-count versus duration trap for `fix_length` and the taught `resample` step. The truncation question still distinguishes cutting the tail from padding, selecting the start/end segment or resampling. STFT questions distinguish complex coefficients, magnitude, power, window stepping and time/frequency axes. MFCC tasks test reduction across frames and the separate per-frame `zero_crossing_rate`; Log-Mel display tests mismatched hop lengths; augmentation questions distinguish duration changes from pitch changes. Core questions use main-card content only. No card edits were necessary.

All core cards have at least two directly assessed questions; no later cards exist in this Stage. There are no supplied fill-blank answers. No Stage 2–8 CodePractice task was added.

### Executed question code

Committed runner: `node scripts/run_stage7_question_snippets.mjs`. It executes every static MCQ `codeSnippet` with output/state assertions, all four completed fill-blank templates, both reorder programs in their correct order and all 18 generated Stage 7 parameterized MCQs. All 37 programs completed without an uncaught exception or skip under Python 3.13.7, NumPy 2.5.2, Librosa 1.0.1, SoundFile 0.14.0 and Matplotlib 3.11.2. The Nyquist fixture reports `7000 Hz` for a `9000 Hz` tone sampled at `16000 Hz`; the hop-mismatch display width ratio is `2.0`; the `pitch_shift` fixture shifts the composite signal down five semitones (dominant peak `165 Hz`) while retaining `(8000,)` shape.

### Interleaving review

Measured from `buildRoadmapStages()` (using `buildInterleavedSteps`). Card-based lessons have trailing questions `7.1=2` and `7.1b=1` (the latter is an existing inline spiral question); neither exceeds five. Cardless module quiz `7.3` has 10 trailing items and no card content, so it remains a question-only block and is not part of the card-based threshold.

### Validation

- `node scripts/run_stage7_question_snippets.mjs` — PASS: 13 static MCQ snippets, 4 completed fill blanks, 2 reorder programs and 18 parameterized snippets executed; no skips or failures. Direct-assessment gaps: core `none`, later `none`. Card-based lessons have no trailing count above five.
- `npm run build` — PASS (`tsc -b` and Vite production build); Vite emitted its >500 kB chunk advisory (2,598.37 kB minified JS).
- `npx tsc --noEmit` — PASS; no diagnostics.
- `node scripts/audit_learner_first.mjs --strict` — PASS (exit 0): `coverageMatrixErrors=0`, `untestedExampleTokensInExercises=0`, `cardsWithoutExercises=0`, `contentQualityIssues=0`, `duplicateIds=0`, `brokenPrereqs=0`, `forwardRefs=0`, `sequenceIssues=0` and `regressionErrors=0`. The informational title-to-content review queue remains 98 cards across all stages.
- `node scripts/verify_curriculum_integrity.mjs --require-tier-stages=7 --require-clean-stages=7 --require-assesses-stages=7 --py-stages=7` — PASS: Stage 7 Python examples `10/10`, skipped `0`, failures `0`; duplicate/reference/roadmap-tier-unlock errors `0`; CodePractice `0/0`. The command emitted one `numba` `RuntimeWarning: invalid value encountered in cast`; it did not cause an example failure and was not suppressed.
- `git diff --check` — PASS; no whitespace errors (Git emitted LF-to-CRLF working-copy warnings).

The `buildInterleavedSteps` measurement is included in the runner output: card-based `7.1` has 2 trailing questions and `7.1b` has 1 (an existing inline spiral item); the cardless `7.3` module quiz has 10 trailing items by design.

## Stage 8 — PyTorch question review (2026-12-23)

### Counts and changes

Baseline recorded at HEAD `38f72ba120b4a626933357d15e6b8cad715b624e`. The Stage 8 bundle had 39 MCQs, 22 fill blanks, 2 reorders and 0 CodePractice questions (63 static items), plus 18 parameterized MCQ variants. It now has 59 MCQs, 22 fill blanks, 2 reorders and 0 CodePractice questions (83 static items), plus the same 18 variants (101 total pool items). The bundle includes two pre-existing Stage 7 MCQs (`q-7-1-3-b`, `q-7-1-3-c`) and one Stage 7 fill blank (`fb-7-1-3`); the Stage-8-ID subset changed from 37 to 57 MCQs, with 21 fill blanks and 2 reorders unchanged. Seventeen existing static Stage 8 MCQs, all 18 generated parameterized variants and three Stage 8 fill blanks were revised in place; 20 static MCQs were added. No question was replaced or deleted, and existing IDs remain. No UI or CodePractice data was changed.

| Type              | Before | Revised | Added | Replaced/deleted | After |
| ----------------- | -----: | ------: | ----: | ---------------: | ----: |
| Static MCQ        |     39 |      17 |    20 |                0 |    59 |
| Parameterized MCQ |     18 |      18 |     0 |                0 |    18 |
| Fill blank        |     22 |       3 |     0 |                0 |    22 |
| Reorder           |      2 |       0 |     0 |                0 |     2 |
| Code practice     |      0 |       0 |     0 |                0 |     0 |
| Total pool items  |     81 |      38 |    20 |                0 |   101 |

Revised MCQ IDs: `q-8-1-1-a`, `q-8-1-2c-a`, `q-8-1-2d-a`, `q-8-1-3-a`, `q-8-1-4-a`, `q-8-1-5-a`, `q-8-1-5b-a`, `q-8-1-6-b`, `q-8-2-1-a`, `q-8-2-2-b`, `q-8-2-3-a`, `q-8-2-3b-a`, `q-8-3-1-a`, `q-8-3-1-b`, `q-8-3-2-b`, `q-8-3-3-a` and `q-8-3-3c-ablation`.

New MCQ IDs: `q-8-1-2-layout`, `q-8-1-2a-squeeze`, `q-8-1-2c-device`, `q-8-1-2e-ops`, `q-8-1-2f-batch`, `q-8-1-3-softmax`, `q-8-1-3c-labels`, `q-8-1-5-step`, `q-8-2-1-channels`, `q-8-2-1-padding`, `q-8-2-2-values`, `q-8-2-2b-linear-in`, `q-8-2-2c-forward-shape`, `q-8-2-2d-variable-size`, `q-8-2-2e-trainable`, `q-8-2-2f-moduledict`, `q-8-3-1-item-bug`, `q-8-3-3b-patience`, `q-8-3-3c-result` and `q-8-3-3d-row-normalize`. Revised fill-blank IDs: `fb-8-1-1`, `fb-8-1-2` and `fb-8-2-1`. No IDs were removed.

### Question and card review

Revised questions retain their prior tested distinctions while replacing implausible distractors, clarifying the requested operation or making explanations agree with the selected answer. New questions use distinct situations and errors rather than copying card examples with changed numbers. In particular, the new Tensor trace combines same-shape score correction, row-wise `argmax(dim=1)` and the exclusive stop in `torch.arange`; the Softmax item tests per-sample row normalization; scheduler ordering, MaxPool's non-trainable spatial reduction and the interpretation of a diagonal entry in a row-normalized confusion matrix use conceptual situations instead of repeating the card's arithmetic examples.

Card `u-8-1-2e` was expanded to teach row-wise `argmax(dim=1)` and its `(B,)` output shape in the main content, data mechanism and runnable example. This was necessary because the new question applies that operation; it is not taken from an `advancedNote`. The `M-S8-01` coverage row now includes the taught token and the Stage 8 question IDs. Other cards were not edited. Every core card has at least two directly assessed questions, no later card lacks a direct question, and no supplied fill-blank answer is present in its template. No Stage 2–8 CodePractice task was added.

Three Stage 8 parameterized templates were updated in `src/data/curriculum/parameterizedGenerators.ts` (`var-pt-convblock`, `var-pt-gap`, `var-pt-steps`); all 18 generated variants were revised in place and retain their IDs: `var-pt-convblock-v0`–`var-pt-convblock-v5`, `var-pt-gap-v0`–`var-pt-gap-v5` and `var-pt-steps-v0`–`var-pt-steps-v5`.

### Executed question code

Committed runner: `node scripts/run_stage8_question_snippets.mjs`. It executes every static MCQ `codeSnippet`, all generated Stage 8 MCQ snippets, each completed fill-blank template and both reorder programs in their correct order. The final run executed 53/53 cases: 11 static MCQ snippets plus 18 generated MCQ snippets, 22 completed fill blanks and 2 reorders; skips and failures were 0. Code fragments in prose/options that are not standalone programs were not treated as executable snippets.

The run used local PyTorch `2.6.0+cu124` with CUDA available. The CUDA `.numpy()` case (`q-8-1-2c-a`) raised the expected `TypeError`; `q-8-1-2d-a` printed `torch.Size([4]) [1, 0, 2, 1]` before the expected `RuntimeError` for `mean()` on an `int64` tensor; and `q-8-2-1-channels` raised the expected `RuntimeError` for the 1-versus-3 input-channel mismatch. Other expected-output snippets, completed fill blanks and correct-order reorders passed.

### Interleaving review

The committed runner builds the Stage 8 roadmap via `buildRoadmapStages()` and reports trailing quiz counts after the last card/walkthrough. Card-based lessons are `8.1=0`, `8.1b=2`, `8.2=0`, `8.2b=2` and `8.3=3`; none exceeds five. Cardless module quiz `8.6` has 14 trailing questions and no card content, so it is reported separately rather than treated as a card-based lesson over the limit.

### Validation

- `node scripts/run_stage8_question_snippets.mjs` — PASS: 53/53 executable cases, skips `0`, failures `0`; core cards below two direct assessments `none`; later cards without a direct question `none`; no card-based lesson above five trailing questions. `8.6` is the cardless 14-question module quiz.
- `npm run build` — PASS (`tsc -b` and Vite production build); Vite emitted its existing >500 kB chunk advisory (2,598.70 kB minified JS).
- `node scripts/audit_learner_first.mjs --strict` — PASS (exit 0): coverage matrix errors `0`, untested example tokens `0`, cards without exercises `0`, content quality issues `0`, duplicate IDs `0`, broken prerequisites `0`, forward references `0`, sequence issues `0`, regression errors `0`. The informational title-to-content review queue remains 98 cards across all stages.
- `node scripts/verify_curriculum_integrity.mjs --require-tier-stages=8 --require-clean-stages=8 --require-assesses-stages=8 --py-stages=8` — PASS: Stage 8 Python examples `44/44`, skipped `0`, failures `0`; duplicate/reference/roadmap-tier-unlock errors `0`; CodePractice tests `0/0`.
- `git diff --check` — PASS; no whitespace errors (Git may emit LF-to-CRLF working-copy warnings).
- Stage 8 diagnostics — no errors or warnings.

### Not done / uncertainty

No browser-based interaction or real-learner study was performed. The executable examples and question code were checked in the local Python/PyTorch environment above; runtime/error wording can differ across PyTorch versions and devices.
