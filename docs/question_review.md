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
