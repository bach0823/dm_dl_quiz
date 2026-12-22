# Stage 1 — Blind audit of the 90 legacy questions

Scope: the 100 Stage 1 questions present before the prior coverage pass, excluding its 10 revised IDs. The 90 are 46 MCQs, 34 fill blanks, 4 reorders and 6 code practices. The 17 questions added and 10 questions revised in that earlier pass are outside this list.

Blind procedure: `scripts/blind_stage1_question_audit.mjs export` writes prompts/options/templates and shuffles reorder lines using a deterministic seed, while omitting answer keys, hints and explanations. My independent responses were recorded in `scripts/stage1_blind_predictions.json` before comparing with the source keys. The final export contains 111 Stage 1 MCQ/fill-blank/reorder questions; the recorded responses match 111/111. Code practices are reviewed separately below. A matching key is necessary, not sufficient: each row also records why the prompt is retained or changed.

“Giữ” means the question remains suitable as written after this pass. “Sửa” means its id was retained and a specific ambiguity/quality issue was corrected.

## MCQ — 46

| ID | Kết luận | Lý do cụ thể |
| --- | --- | --- |
| `q-1-1-3-a` | Giữ | Duplicate keyword `cmap` from explicit argument and `**cm_args` raises `TypeError`; alternatives test plausible exception confusion. |
| `q-1-2-2-a` | Giữ | Requires applying `filter` before `map` and materializing the iterator; output distinguishes order and laziness. |
| `q-1-2-3-b` | Giữ | Local `n += 1` without `nonlocal` explains `UnboundLocalError`; distractors target scope misconceptions. |
| `q-1-2-5-a` | Giữ | Contrasts hashable tuple/range inputs with an unhashable list as an `lru_cache` key. |
| `q-1-3-1-a` | Giữ | Distinguishes a module imported as `helper` from the directly executed `__main__` module. |
| `q-1-3-2-a` | Giữ | Tests the Cartesian-product count as the product of the two input lengths. |
| `q-1-3-3-a` | Giữ | Separates Enum member equality from equality of its `.value` to a string. |
| `q-1-3-4-a` | Giữ | Diagnoses mutable `@dataclass` defaults and distinguishes `default_factory` from unrelated type/syntax errors. |
| `q-1-3-6-a` | Giữ | Tests approximate float comparison with `pytest.approx`, not rounding/string conversion. |
| `q-1-4-1-a` | Giữ | Multi-select correctly covers attribute access, bound method `self`, and chaining via a returned object. |
| `q-1-4-2-a` | Giữ | Missing `super().__init__()` leaves the base-created attribute absent; the snippet produces `AttributeError`. |
| `q-1-4-3-a` | Giữ | Maps subscription syntax `ds[3]` to `__getitem__`, not length/index/iteration hooks. |
| `q-1-4-4-a` | Giữ | Distinguishes `classmethod` receiving `cls` from `staticmethod` receiving neither implicit argument. |
| `q-1-5-1-a` | Giữ | Contrasts I/O waits with CPU-bound work affected by the GIL when selecting process workers. |
| `q-1-5-2-a` | Giữ | The blocking `time.sleep` serializes event-loop work despite `gather`; the other options target coroutine misconceptions. |
| `q-1-2-1b-a` | Giữ | Two reads of one generator distinguish one-shot consumption from a reusable iterable. |
| `q-1-3-1b-a` | Giữ | Checks that `random.shuffle` mutates the list and returns `None`; nondeterministic order is not treated as the answer. |
| `q-1-4-4-b` | Giữ | `@property` returns an integer here, so calling `b.count()` raises `TypeError`; distinguishes property access from method call. |
| `q-1-4-5-a` | Giữ | Traces `classmethod` factory construction: `cls` is `Config` and the return is a `Config` instance. |
| `q-1-4-6-a` | Giữ | Directly tests the no-implicit-`self`/`cls` role of `staticmethod`. |
| `q-1-1-3-b` | Giữ | Counts positional values in `args` and keyword names in `kwargs` from a new call. |
| `q-1-3-1b-b` | Giữ | Shows `defaultdict(list)` creating a list on first missing-key access before append. |
| `q-1-3-2-b` | Giữ | Requires understanding `chain` flattens the inputs and `islice` limits the resulting stream. |
| `q-1-3-7-b` | Giữ | Checks `tqdm` as progress display while iteration still yields each path, not parallel execution. |
| `q-1-4-3-b` | Giữ | Identifies `__call__` as the hook that makes an instance callable. |
| `q-1-5-1-b` | Sửa | Replaced the exaggerated “infinite processes” claim with the precise `spawn`/module-reimport reason; clarified that threads suit I/O waits. |
| `q-1-2-1d-a` | Giữ | Tests that generator-object truthiness does not report whether it still has yielded values. |
| `q-1-2-3-c` | Giữ | Confirms a nested function reads the enclosing `k` via closure/LEGB without rebinding it. |
| `q-1-4-2b-a` | Giữ | An unimplemented abstract method prevents instantiation and raises `TypeError`; alternatives distinguish the failure stage. |
| `q-1-4-3b-a` | Giữ | Contrasts `__str__` for direct printing with `__repr__` for an object inside a list. |
| `q-1-4-3e-a` | Sửa | Changed from an underspecified container/iterator contrast to a concrete nested-loop requirement: each call to `__iter__` must provide an independent iterator state. |
| `q-1-3-1g-a` | Giữ | Tests local module shadowing on `sys.path` as the cause of a standard-library import collision. |
| `q-1-3-1h-a` | Giữ | Traces bounded `deque.append`: the oldest item is discarded when `maxlen` is reached. |
| `q-1-3-1e-a` | Giữ | Distinguishes `perf_counter` as a high-resolution monotonic elapsed-time clock from wall-clock `time.time`. |
| `q-1-3-1f-a` | Giữ | Separates warning filters from exception handling; ignoring warnings does not suppress real exceptions. |
| `q-1-3-1d-a` | Giữ | Tests the no-match `None` result of `re.search` and the resulting unsafe `.group()` call. |
| `q-1-3-3b-a` | Giữ | Checks that type hints are not runtime argument enforcement; `2.5 + 1` evaluates to `3.5`. |
| `q-1-3-6b-a` | Giữ | Tests the standard `pytest.raises` / `TestCase.assertRaises` context-manager pattern for expected exceptions. |
| `q-1-4-3e-read` | Giữ | The `deque(maxlen=2)` fixture discards the oldest job before iteration; the result tests this state change and iterator exhaustion. |
| `q-1-4-2b-mro` | Giữ | Combines left-to-right base precedence in MRO with an explicitly implemented value-based `__eq__`. |
| `q-1-3-3b-types` | Giữ | Matches three distinct typing needs: callable signature, fixed dictionary shape and restricted string values. |
| `q-1-2-4-b` | Giữ | Traces decorator execution order and the wrapper's returned value in an unfamiliar short example. |
| `q-1-4-1b-a` | Giữ | Distinguishes an instance list attribute from a callable method and identifies the resulting `TypeError`. |
| `q-1-4-2a-a` | Giữ | Traces parent behavior invoked by `super()` before the subclass appends its result. |
| `q-1-3-1-b` | Giữ | Checks that direct import and aliased module import expose two valid names for the same function. |
| `q-1-3-6-b` | Giữ | Contrasts pytest's function/assert style with `unittest.TestCase` and standard-library availability. |

## Fill blanks — 34

| ID | Kết luận | Lý do cụ thể |
| --- | --- | --- |
| `fb-1-1-1` | Giữ | Requires the dictionary-comprehension key/value shape and its `for` clause. |
| `fb-1-1-2` | Giữ | Tests an inline `lambda` key selecting tuple element 1 for sorting. |
| `fb-1-1-3` | Giữ | Separately tests positional `*` unpacking and keyword `**` unpacking. |
| `fb-1-2-1` | Giữ | Pairs `iter()` with the two-argument `next()` default for exhaustion. |
| `fb-1-2-2` | Giữ | Uses lazy `filter` and then explicit `list` materialization. |
| `fb-1-2-3` | Giữ | Tests `nonlocal` specifically where a nested function rebinds an enclosing local. |
| `fb-1-2-4` | Giữ | Tests `functools.wraps(fn)` in the decorator's taught position. |
| `fb-1-2-5` | Giữ | Applies `functools.partial` to freeze a keyword argument for reuse. |
| `fb-1-2-6` | Giữ | Tests `contextmanager` both as imported decorator and as the function decorator. |
| `fb-1-3-1` | Giữ | Tests both parts of the direct-execution guard, not just the variable name. |
| `fb-1-3-2` | Giữ | Tests concatenating iterables lazily with `itertools.chain`. |
| `fb-1-3-3` | Giữ | Separates an Enum member from the stored string in `.value`. |
| `fb-1-3-4` | Giữ | Checks per-instance mutable dataclass defaults via `field(default_factory=list)`. |
| `fb-1-3-5` | Giữ | Tests the logging level name required for informational messages. |
| `fb-1-3-6` | Giữ | Tests tolerance-based numeric comparison using the taught pytest helper. |
| `fb-1-3-7` | Giữ | Tests `argparse`'s boolean switch action rather than a value-taking argument. |
| `fb-1-4-1` | Giữ | Checks both constructor method name and instance parameter in a class context. |
| `fb-1-4-2` | Giữ | Tests calling the base initializer through `super()` in a subclass. |
| `fb-1-4-3` | Giữ | Tests the paired sequence hooks `__len__` and `__getitem__` in their correct positions. |
| `fb-1-4-4` | Giữ | Checks property decoration for attribute-like access to a computed value. |
| `fb-1-5-1` | Giữ | Tests the process executor and guarded pool construction for the stated Windows script context. |
| `fb-1-5-2` | Giữ | Tests both coroutine declaration and awaiting the gathered coroutines. |
| `fb-1-2-1b` | Giữ | Tests yielding each transformed item rather than building/returning a list. |
| `fb-1-3-1b` | Giữ | Tests `Counter` as the standard frequency-counting tool. |
| `fb-1-4-5` | Giữ | Tests the factory decorator, `cls` parameter and class-based construction as separate blanks. |
| `fb-1-4-6` | Giữ | Tests `staticmethod` for a utility without implicit instance/class receiver. |
| `fb-1-4-4b` | Giữ | Tests read-only property behavior and access to the double-underscore name-mangled attribute. |
| `fb-1-2-1d` | Giữ | Tests `yield from` delegation rather than returning the child generator object. |
| `fb-1-4-3d` | Giữ | Tests the two context-manager protocol hooks for `with`. |
| `fb-1-4-3e` | Sửa | Replaced a fragment that did not specify a complete iteration outcome with a runnable two-class iterator whose output and exhaustion condition are explicit. |
| `fb-1-3-1d` | Giữ | Tests `re.findall` against a prompt asking for every digit group, not the first match. |
| `fb-1-3-3b` | Giữ | Tests the Python 3.10 union-type syntax in the declared return annotation. |
| `fb-1-3-6b` | Giữ | Tests the `unittest` exception assertion context manager around a failing input. |
| `fb-1-3-1g-pkg` | Giữ | Covers package marker filename, named tuple factory and file-copy function in a single linked setup. |

## Reorders — 4

| ID | Kết luận | Lý do cụ thể |
| --- | --- | --- |
| `ro-1-2-4` | Giữ | Decorator definition, `wraps`, nested wrapper, return and call forwarding have a constrained dependency order. |
| `ro-1-4-2b` | Giữ | The import must precede the class, and the decorator must directly precede the abstract method. |
| `ro-1-1-1` | Sửa | Replaced the vague “normalize scores” wording with the actual operation—filter negative scores, add one lazily, then sum—so the prompt matches the lines. |
| `ro-1-3-1h` | Sửa | Added the three other valid orders for independent import/use lines; both imports precede their uses, but unrelated lines need not be ordered against one another. |

## Code practices — 6

| ID | Kết luận | Lý do cụ thể |
| --- | --- | --- |
| `cp-1-1-comp` | Giữ | Tests dict-comprehension unpacking, filtering at an inclusive threshold, custom threshold and empty result. |
| `cp-1-1-args` | Giữ | Tests positional variadic arguments, scaling and descending sort, including no values and a negative scale. |
| `cp-1-2b-closure` | Giữ | Tests returning a closure that retains two enclosing values and keeps separate factory instances independent. |
| `cp-1-3-oop` | Giữ | Tests instance state, chainable mutation and a defined empty mean, with chained and empty cases. |
| `cp-1-3b-len` | Giữ | Tests both `len()` and subscription protocol hooks, including negative indexing and an empty object. |
| `cp-1-4-rank` | Giữ | Tests key-based descending sort and projection to names, including an empty input. |

## Audit result

- Total classified: 90/90; **Giữ 85, Sửa 5**, with no deleted questions.
- Legacy-question edits: `q-1-5-1-b`, `q-1-4-3e-a`, `fb-1-4-3e`, `ro-1-1-1`, `ro-1-3-1h`.
- The other 85 legacy questions remain unchanged. Their prompts, options/templates and answerability were checked in the blind export; the six code practices were additionally reviewed against their stated test cases and current Stage 1 integrity-runner results.
- The blind export covers MCQ, fill blank and reorder only. Code-practice validation is by the integrity verifier, not the blind-answer comparison.
- This is a code/content audit, not a learner study; no claim is made about real-learner success rates.
