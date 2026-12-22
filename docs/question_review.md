# Question review

## Stage 0 — Python Foundations

Compared with the pre-review `HEAD`, Stage 0 retains every existing question ID and adds 40 new MCQs. No question was replaced or deleted.

| Question type | Revised | Replaced |  Added | Before → after |
| ------------- | ------: | -------: | -----: | -------------: |
| MCQ           |      23 |        0 |     40 |       69 → 109 |
| Fill blank    |       4 |        0 |      0 |        37 → 37 |
| Reorder       |       2 |        0 |      0 |          6 → 6 |
| Code practice |       2 |        0 |      0 |          6 → 6 |
| **Total**     |  **31** |    **0** | **40** |  **118 → 158** |

Stage 0 has 79 cards (57 `core`, 22 `later`). A direct `assesses` inventory found no card below the requested floor: every `core` card is assessed by at least two questions and every `later` card by at least one. All 37 fill-blank templates have the expected number of blank markers for their specified slots.

All 158 current Stage 0 questions were read against their related cards. The changes add understanding and application checks across string methods, loops, collection mutation/access, errors, and file paths. Existing IDs were preserved; new questions use new IDs. The final pass reframed a duplicate relative-path question to test file/folder/path distinctions and corrected questions that relied on `Path.parts`, `type(...).__name__`, or tuple unpacking before those concepts were taught. Stage 0 code-practice items were reviewed, with no new code-practice items added.

### Interleaving review

The built Stage 0 roadmap was checked using `buildInterleavedSteps`. Trailing question counts after the card/walkthrough portion are:

| Lesson | Trailing questions |
| ------ | -----------------: |
| 0.1    |                  2 |
| 0.1b   |                  4 |
| 0.2    |                  2 |
| 0.3    |                  2 |
| 0.3b   |                  2 |
| 0.4    |                  2 |
| 0.4b   |                  2 |
| 0.4c   |                  5 |

No card-based lesson has more than five questions accumulated at the end. Lesson `0.9` is a cardless module quiz and has 11 quiz steps at the end by design; there is no related card after which those module-quiz questions could be interleaved.

### Executed question snippets and remaining automation limits

The 93 MCQ snippets containing executable code were run with Python. Results: **78 `MATCH`, 4 `OUTPUT_REVIEW`, 5 `ERROR_MATCH`, 5 `ERROR_REVIEW`, 1 `MULTI_REVIEW`; no script-classified failures**. The review categories are intentional limits of the simple output matcher, not reported as automatic matches:

- `q-0-1-1-b`, `q-0-1-4-a`, and `q-0-3-1-b` ask why a result occurs (including mutation/return behavior), so their explanations were checked against execution.
- `q-0-4-1-a` tests call expressions rather than printing output; valid calls were run and the invalid positional-after-keyword call was confirmed to raise `SyntaxError`.
- `q-0-3-4-b`, `q-0-3-5-a`, `q-0-4-3b-error-line`, `q-0-3-4c-list-key-error`, and `q-0-4-2c-conditional-local` intentionally assess the cause of an exception; their exception types/messages were checked against the explanation.
- `q-0-1-1f-falsy` is a multi-select item and was manually checked against the executed values.

The snippet runner provides execution evidence, not learner testing. No browser-based or real-learner test was performed for this Stage 0 pass.
