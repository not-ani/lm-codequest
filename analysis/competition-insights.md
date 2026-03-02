# LM Code Quest Competition Insights (Deterministic Pass, Modeled Points)

Generated: 2026-03-02T19:35:26.442Z
Run window: 2026-03-02T19:31:43.530Z -> 2026-03-02T19:35:26.442Z

## Dataset Overview

- Problems analyzed: 264 (2015-2025).
- 2022 now contains only the 25 official packet problems (non-official extras removed).
- Average estimated solve time: 33.9 minutes/problem.
- Extraction methods: ocr_tesseract=138, pdftotext=126.
- Debug risk mix: low=161, medium=101, high=2.

## Point Model (New)

- Points are no longer API tier points; they are modeled packet-style points.
- Model version: `v2-2022-anchor-2026-tail`.
- 2022 anchors: exact mapping for the official 25 problems (sum = 1400 points).
- 2026 tail guidance applied for extrapolation; Problem 11 was guesstimated to 30.
- Original API values are preserved in DB as `source_points`; modeled values are in `points`/`modeled_points`.
- Point-model audit: `analysis/point-model-summary.json`.

## Difficulty Model (New)

- Legacy API tiers are retained as legacy metadata (`problems.difficulty_level`).
- Active strategy class model: `v1-qualitative-pdase`.
- Each problem now has `L1`..`L5` class labels (`quick-win`, `standard`, `tricky`, `hard`, `brutal`) backed by deterministic dimensions:
  - `P` parsing/format/numeric traps
  - `D` data-structure sophistication
  - `A` algorithmic leap
  - `S` state/bug surface
  - `E` edge-case burden
- Tie-break policy for equal score uses higher `D` first (`difficulty_sort_score`).
- Difficulty-model audit: `analysis/difficulty-model-summary.json`.

## Score Economics Under New Points

- Total modeled points in corpus: 16,810.
- Average modeled points/problem: 63.7.
- Global ROI baseline: 1.881 points/minute (16,810 points / 8,939 estimated minutes).
- ROI by modeled class (all years): L1 quick-win=1.296, L2 standard=1.933, L3 tricky=1.797, L4 hard=2.178, L5 brutal=1.887.
- Excluding 2019 outlier, modeled-class ROI remains stable: L1 quick-win=0.956, L2 standard=1.483, L3 tricky=1.592, L4 hard=1.699, L5 brutal=1.887.

## Cross-Year Trends (Topic/Pattern)

- Topic trend: Algebra And Arithmetic appears in 59/264 problems (22.3%).
- Topic trend: Strings And Text Processing appears in 53/264 problems (20.1%).
- Topic trend: Cryptography And Encoding appears in 28/264 problems (10.6%).
- Topic trend: Simulation And State appears in 27/264 problems (10.2%).
- Topic trend: Sorting And Ordering appears in 23/264 problems (8.7%).
- Topic trend: Dates And Time appears in 17/264 problems (6.4%).
- Topic trend: Data Management And Aggregation appears in 16/264 problems (6.1%).
- Topic trend: Recursion And Backtracking appears in 14/264 problems (5.3%).
- Pattern trend: Date Time Arithmetic appears in 90/264 problems (34.1%).
- Pattern trend: Direct Implementation appears in 68/264 problems (25.8%).
- Pattern trend: Sorting Ordering appears in 48/264 problems (18.2%).
- Pattern trend: Record Aggregation appears in 47/264 problems (17.8%).
- Pattern trend: Binary Bit Logic appears in 28/264 problems (10.6%).
- Pattern trend: Encoding Decoding appears in 27/264 problems (10.2%).
- Pattern trend: Graph Search appears in 25/264 problems (9.5%).
- Pattern trend: Grid Simulation appears in 22/264 problems (8.3%).

## Prep Priorities (Point-Weighted)

- Train for value density, not just easiest-first: mid/high tiers now carry outsized scoring impact.
- Keep an explicit pivot rule: if early low-tier pace slips, move to highest-confidence higher-point problems.
- Build reusable templates for simulation/state, sorting tie-breaks, and record aggregation.
- Practice parsing drills aggressively; parsing drag still blocks high-point conversions.
- Run output-diff checklist on every submission (formatting errors are expensive at higher point values).

## Per-Problem Insights

### 2015

#### Aerospace Intruders (aerospace-intruders)
- Core objective: this is primarily a Sorting And Ordering problem (L3 tricky, score 9/15; legacy 3/4, 25 points) with tags [lockheed-martin, sorting] and secondary signals in [Algebra And Arithmetic, Geometry And Trigonometry, Sports And Game Logic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 29 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Grid Simulation, Sorting Ordering using Array List, Sorted Array, State Variables; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Incorrect state transition order causing subtle coordinate/state bugs.
- Edge-case checklist: Negative numbers/sign handling; Direction/state update order (turn vs move) correctness; Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Carrier Landing (carrier-landing)
- Core objective: this is primarily a Algebra And Arithmetic problem (L2 standard, score 5/15; legacy 3/4, 25 points) with tags [algebra] and secondary signals in [Sorting And Ordering, Cryptography And Encoding, Geometry And Trigonometry].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 25 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### CSI (csi)
- Core objective: this is primarily a Strings And Text Processing problem (L2 standard, score 4/15; legacy 4/4, 45 points) with tags [strings] and secondary signals in [Data Management And Aggregation, Arrays And Indexing, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 18 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Grains of Sand (grains-of-sand)
- Core objective: this is primarily a Data Management And Aggregation problem (L1 quick-win, score 3/15; legacy 2/4, 5 points) with tags [data-management] and secondary signals in [Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 9 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Hamming Code (hamming-code)
- Core objective: this is primarily a Cryptography And Encoding problem (L3 tricky, score 9/15; legacy 4/4, 50 points) with tags [binary] and secondary signals in [Algebra And Arithmetic, Simulation And State, Data Management And Aggregation].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 12 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Binary Bit Logic, Date Time Arithmetic, Encoding Decoding, Record Aggregation using Array List, Hash Map; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Is It Hot In Here (is-it-hot-in-here)
- Core objective: this is primarily a Algebra And Arithmetic problem (L2 standard, score 4/15; legacy 2/4, 5 points) with tags [algebra] and secondary signals in [Dates And Time].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 16 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~19 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Zero-value handling.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Leap Year (leap-year)
- Core objective: this is primarily a Dates And Time problem (L3 tricky, score 9/15; legacy 2/4, 10 points) with tags [dates-times] and secondary signals in [Algebra And Arithmetic, Cryptography And Encoding].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 13 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Number Theory using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~19 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Leap-year or calendar boundaries; Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Money, Money, Money (money-money-money)
- Core objective: this is primarily a Sorting And Ordering problem (L4 hard, score 10/15; legacy 2/4, 20 points) with tags [sorting] and secondary signals in [Algebra And Arithmetic, Strings And Text Processing, Data Management And Aggregation].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 19 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Graph Search, Sorting Ordering using Array List, Graph Adjacency List, Queue Or Stack, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(V+E) traversal per test case, with linear memory in graph size. Estimated solve window is ~22 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Wrong tie-break ordering relative to problem statement rules.
- Edge-case checklist: Stable tie handling in sorted output; Termination conditions and visited-state management.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Monogram (monogram)
- Core objective: this is primarily a Strings And Text Processing problem (L2 standard, score 4/15; legacy 2/4, 15 points) with tags [strings] and secondary signals in [Sorting And Ordering, Algebra And Arithmetic, Arrays And Indexing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 14 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~19 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Reflection (reflection)
- Core objective: this is primarily a Strings And Text Processing problem (L3 tricky, score 8/15; legacy 3/4, 30 points) with tags [strings] and secondary signals in [Algebra And Arithmetic, Sorting And Ordering, Dates And Time].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 48 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Sorting Ordering using Array List, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Wrong tie-break ordering relative to problem statement rules.
- Edge-case checklist: Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### RPN (rpn)
- Core objective: this is primarily a Strings And Text Processing problem (L3 tricky, score 8/15; legacy 4/4, 55 points) with tags [logic, strings] and secondary signals in [Algebra And Arithmetic, Simulation And State, Data Management And Aggregation].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 26 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Sky Scraper (sky-scraper)
- Core objective: this is primarily a Machine Learning And Classification problem (L3 tricky, score 7/15; legacy 4/4, 60 points) with tags [machine-learning] and secondary signals in [Algebra And Arithmetic, Dates And Time].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 19 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Soundex Encoding (soundex-encoding)
- Core objective: this is primarily a Strings And Text Processing problem (L2 standard, score 5/15; legacy 3/4, 35 points) with tags [strings] and secondary signals in [Algebra And Arithmetic, Arrays And Indexing, Simulation And State].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 20 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Zero-value handling.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Word Worm (word-worm)
- Core objective: this is primarily a Strings And Text Processing problem (L3 tricky, score 9/15; legacy 3/4, 40 points) with tags [arrays, strings] and secondary signals in [Arrays And Indexing, Simulation And State, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 24 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Graph Search using Array List, Graph Adjacency List, Queue Or Stack; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(V+E) traversal per test case, with linear memory in graph size. Estimated solve window is ~39 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Infinite loops or repeated work due to missing visited/stop guards.
- Edge-case checklist: Termination conditions and visited-state management.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

### 2016

#### Anagram Checker (anagram-checker)
- Core objective: this is primarily a Strings And Text Processing problem (L2 standard, score 6/15; legacy 2/4, 20 points) with tags [strings] and secondary signals in [Algebra And Arithmetic, Sorting And Ordering, Dates And Time].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 15 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Frequency Counting using Array List, Hash Map; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~19 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Change for the World (change-for-the-world)
- Core objective: this is primarily a Algebra And Arithmetic problem (L1 quick-win, score 3/15; legacy 2/4, 5 points) with tags [money] and secondary signals in [Sorting And Ordering, Arrays And Indexing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 9 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Commutative Combo (commutative-combo)
- Core objective: this is primarily a Sorting And Ordering problem (L4 hard, score 10/15; legacy 3/4, 35 points) with tags [sorting] and secondary signals in [Algebra And Arithmetic, Dates And Time, Arrays And Indexing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 10 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Sorting Ordering using Array List, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Wrong tie-break ordering relative to problem statement rules.
- Edge-case checklist: Cross-boundary transitions (day/month/year rollover); Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Encryption (encryption)
- Core objective: this is primarily a Cryptography And Encoding problem (L3 tricky, score 7/15; legacy 3/4, 40 points) with tags [cryptography] and secondary signals in [Strings And Text Processing, Algebra And Arithmetic, Data Management And Aggregation].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 21 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Encoding Decoding using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### GCAS (gcas)
- Core objective: this is primarily a Algebra And Arithmetic problem (L4 hard, score 10/15; legacy 3/4, 60 points) with tags [machine-learning] and secondary signals in [Machine Learning And Classification, Sorting And Ordering, Cryptography And Encoding].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 35 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Binary Bit Logic, Graph Search using Array List, Graph Adjacency List, Queue Or Stack; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(V+E) traversal per test case, with linear memory in graph size. Estimated solve window is ~39 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Infinite loops or repeated work due to missing visited/stop guards.
- Edge-case checklist: Termination conditions and visited-state management.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Honeycomb (honeycomb)
- Core objective: this is primarily a Recursion And Backtracking problem (L4 hard, score 11/15; legacy 4/4, 70 points) with tags [mazes] and secondary signals in [Geometry And Trigonometry, Algebra And Arithmetic, Sorting And Ordering].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 20 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Graph Search using Array List, Graph Adjacency List, Queue Or Stack; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(V+E) traversal per test case, with linear memory in graph size. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Cross-boundary transitions (day/month/year rollover); Termination conditions and visited-state management.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### I'm Board (im-board)
- Core objective: this is primarily a Arrays And Indexing problem (L1 quick-win, score 2/15; legacy 2/4, 5 points) with tags [arrays] and secondary signals in [Strings And Text Processing, Algebra And Arithmetic, Sports And Game Logic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 6 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Interstellar Travel (interstellar-travel)
- Core objective: this is primarily a Recursion And Backtracking problem (L4 hard, score 12/15; legacy 4/4, 75 points) with tags [mazes] and secondary signals in [Simulation And State, Algebra And Arithmetic, Dates And Time].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 32 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Graph Search, Grid Simulation, Record Aggregation using Array List, Graph Adjacency List, Hash Map, Queue Or Stack, State Variables; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(V+E) traversal per test case, with linear memory in graph size. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Incorrect state transition order causing subtle coordinate/state bugs.
- Edge-case checklist: Direction/state update order (turn vs move) correctness; Cross-boundary transitions (day/month/year rollover); Termination conditions and visited-state management.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: high, confidence: 0.99).

#### Message Integrity (message-integrity)
- Core objective: this is primarily a Cryptography And Encoding problem (L3 tricky, score 7/15; legacy 3/4, 25 points) with tags [binary, cryptography] and secondary signals in [Algebra And Arithmetic, Simulation And State, Sorting And Ordering].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 9 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Binary Bit Logic, Encoding Decoding using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~31 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Zero-value handling.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Mobile Miser (mobile-miser)
- Core objective: this is primarily a Algebra And Arithmetic problem (L2 standard, score 4/15; legacy 2/4, 10 points) with tags [money] and secondary signals in [Strings And Text Processing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 8 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Zero-value handling; Tie-breaking rules.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Muddled Music (muddled-music)
- Core objective: this is primarily a Sorting And Ordering problem (L4 hard, score 10/15; legacy 3/4, 45 points) with tags [sorting] and secondary signals in [Dates And Time, Strings And Text Processing, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 19 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Record Aggregation, Sorting Ordering using Array List, Hash Map, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Wrong tie-break ordering relative to problem statement rules.
- Edge-case checklist: Cross-boundary transitions (day/month/year rollover); Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Navigating the World (navigating-the-world)
- Core objective: this is primarily a Algebra And Arithmetic problem (L1 quick-win, score 3/15; legacy 3/4, 30 points) with tags [algebra, trigonometry] and secondary signals in [Geometry And Trigonometry, Cryptography And Encoding, Dates And Time].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 8 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Grid Simulation using Array List, State Variables; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~31 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Incorrect state transition order causing subtle coordinate/state bugs.
- Edge-case checklist: Direction/state update order (turn vs move) correctness.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Secret Message (secret-message)
- Core objective: this is primarily a Cryptography And Encoding problem (L2 standard, score 6/15; legacy 3/4, 50 points) with tags [cryptography] and secondary signals in [Strings And Text Processing, Simulation And State, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 37 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Encoding Decoding using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Tower of Hanoi (tower-of-hanoi)
- Core objective: this is primarily a Recursion And Backtracking problem (L3 tricky, score 8/15; legacy 4/4, 65 points) with tags [recursion] and secondary signals in [Sorting And Ordering, Simulation And State, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 8 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Recursion Backtracking, Sorting Ordering using Array List, Recursion Stack, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~52 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Wrong tie-break ordering relative to problem statement rules; Infinite loops or repeated work due to missing visited/stop guards.
- Edge-case checklist: Stable tie handling in sorted output; Termination conditions and visited-state management.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Turkey (turkey)
- Core objective: this is primarily a Sports And Game Logic problem (L3 tricky, score 9/15; legacy 3/4, 55 points) with tags [sports] and secondary signals in [Strings And Text Processing, Algebra And Arithmetic, Cryptography And Encoding].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 13 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Zero-value handling; Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### What Triangle Is This? (what-triangle-is-this)
- Core objective: this is primarily a Simulation And State problem (L1 quick-win, score 2/15; legacy 2/4, 15 points) with tags [logic] and secondary signals in [Algebra And Arithmetic, Geometry And Trigonometry, Strings And Text Processing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 8 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Who's the Valedictorian? (whos-the-valedictorian)
- Core objective: this is primarily a Sorting And Ordering problem (L4 hard, score 10/15; legacy 2/4, 25 points) with tags [sorting] and secondary signals in [Algebra And Arithmetic, Data Management And Aggregation, Dates And Time].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 29 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Grid Simulation, Record Aggregation, Sorting Ordering using Array List, Hash Map, Sorted Array, State Variables; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~19 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Incorrect state transition order causing subtle coordinate/state bugs.
- Edge-case checklist: Direction/state update order (turn vs move) correctness; Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

### 2017

#### A Virtual Issue (a-virtual-issue)
- Core objective: this is primarily a Algebra And Arithmetic problem (L5 brutal, score 13/15; legacy 3/4, 85 points) with tags [machine-learning] and secondary signals in [Machine Learning And Classification, Dates And Time].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 12 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Graph Search using Array List, Graph Adjacency List, Queue Or Stack; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(V+E) traversal per test case, with linear memory in graph size. Estimated solve window is ~39 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Tie-breaking rules; Cross-boundary transitions (day/month/year rollover); Termination conditions and visited-state management.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Addiply (addiply)
- Core objective: this is primarily a Algebra And Arithmetic problem (L1 quick-win, score 1/15; legacy 2/4, 5 points) with tags [algebra] and secondary signals in [Dates And Time].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 8 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Batter Up (batter-up)
- Core objective: this is primarily a Algebra And Arithmetic problem (L2 standard, score 4/15; legacy 2/4, 30 points) with tags [algebra, sports] and secondary signals in [Sports And Game Logic, Arrays And Indexing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 20 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~19 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Catalog It (catalog-it)
- Core objective: this is primarily a Data Management And Aggregation problem (L2 standard, score 4/15; legacy 3/4, 65 points) with tags [data-management, lockheed-martin] and secondary signals in [Algebra And Arithmetic, Sorting And Ordering, Arrays And Indexing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 21 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Charlie Quebec (charlie-quebec)
- Core objective: this is primarily a Strings And Text Processing problem (L2 standard, score 4/15; legacy 2/4, 35 points) with tags [strings] and secondary signals in [Algebra And Arithmetic, Cryptography And Encoding, Dates And Time].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 13 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~19 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Compounding the Problem (compounding-the-problem)
- Core objective: this is primarily a Algebra And Arithmetic problem (L2 standard, score 5/15; legacy 3/4, 70 points) with tags [money] and secondary signals in [Dates And Time, Arrays And Indexing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 74 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Dollar Bill Poker (dollar-bill-poker)
- Core objective: this is primarily a Strings And Text Processing problem (L3 tricky, score 7/15; legacy 3/4, 75 points) with tags [strings] and secondary signals in [Sorting And Ordering, Algebra And Arithmetic, Sports And Game Logic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 15 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Sorting Ordering using Array List, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Wrong tie-break ordering relative to problem statement rules.
- Edge-case checklist: Zero-value handling; Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Donor Sort (donor-sort)
- Core objective: this is primarily a Sorting And Ordering problem (L3 tricky, score 8/15; legacy 2/4, 5 points) with tags [data-management, sorting] and secondary signals in [Data Management And Aggregation, Dates And Time, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 11 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Sorting Ordering using Array List, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Wrong tie-break ordering relative to problem statement rules; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Cross-boundary transitions (day/month/year rollover); Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Drow Lasrever (drow-lasrever)
- Core objective: this is primarily a Strings And Text Processing problem (L1 quick-win, score 1/15; legacy 3/4, 60 points) with tags [strings] and secondary signals in [Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 7 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~31 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Encode Quest (encode-quest)
- Core objective: this is primarily a Cryptography And Encoding problem (L2 standard, score 5/15; legacy 3/4, 75 points) with tags [cryptography] and secondary signals in [Strings And Text Processing, Dates And Time, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 9 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Encoding Decoding using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Fibonacci (fibonacci)
- Core objective: this is primarily a Recursion And Backtracking problem (L3 tricky, score 9/15; legacy 2/4, 55 points) with tags [recursion] and secondary signals in [Simulation And State, Algebra And Arithmetic, Arrays And Indexing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 12 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Recursion Backtracking using Array List, Recursion Stack; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Use pruning/memoization where possible; naive recursion can blow up quickly. Estimated solve window is ~22 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Infinite loops or repeated work due to missing visited/stop guards.
- Edge-case checklist: Termination conditions and visited-state management.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### File Extensions (file-extensions)
- Core objective: this is primarily a Strings And Text Processing problem (L1 quick-win, score 3/15; legacy 2/4, 10 points) with tags [data-management, strings] and secondary signals in [Data Management And Aggregation, Simulation And State, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 10 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Hidden Messages (hidden-messages)
- Core objective: this is primarily a Cryptography And Encoding problem (L2 standard, score 5/15; legacy 2/4, 40 points) with tags [cryptography] and secondary signals in [Strings And Text Processing, Algebra And Arithmetic, Simulation And State].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 15 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Encoding Decoding using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~19 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Is There an Echo In Here? (is-there-an-echo-in-here)
- Core objective: this is primarily a Strings And Text Processing problem (L1 quick-win, score 1/15; legacy 2/4, 15 points) with tags [strings] and secondary signals in [Algebra And Arithmetic, Cryptography And Encoding, Dates And Time].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 6 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Mirror Mirror (mirror-mirror)
- Core objective: this is primarily a Strings And Text Processing problem (L1 quick-win, score 1/15; legacy 2/4, 20 points) with tags [strings] and secondary signals in [Algebra And Arithmetic, Sorting And Ordering].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 6 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Mission to Mars (mission-to-mars)
- Core objective: this is primarily a Dates And Time problem (L3 tricky, score 7/15; legacy 3/4, 80 points) with tags [algebra, dates-times] and secondary signals in [Algebra And Arithmetic, Strings And Text Processing, Geometry And Trigonometry].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 13 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Scrambled Equations (scrambled-equations)
- Core objective: this is primarily a Algebra And Arithmetic problem (L2 standard, score 4/15; legacy 4/4, 90 points) with tags [algebra, logic, machine-learning] and secondary signals in [Simulation And State, Machine Learning And Classification, Sorting And Ordering].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 11 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~52 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Someting's Missing (sometings-missing)
- Core objective: this is primarily a Strings And Text Processing problem (L1 quick-win, score 2/15; legacy 2/4, 25 points) with tags [strings] and secondary signals in [Simulation And State, Algebra And Arithmetic, Arrays And Indexing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 10 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Sort Numbers (sort-numbers)
- Core objective: this is primarily a Sorting And Ordering problem (L2 standard, score 4/15; legacy 2/4, 45 points) with tags [sorting] and secondary signals in [Algebra And Arithmetic, Arrays And Indexing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 7 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Sorting Ordering using Array List, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~19 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Wrong tie-break ordering relative to problem statement rules.
- Edge-case checklist: Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Tic Tac Toe (tic-tac-toe)
- Core objective: this is primarily a Sports And Game Logic problem (L4 hard, score 10/15; legacy 4/4, 100 points) with tags [machine-learning, sports] and secondary signals in [Algebra And Arithmetic, Machine Learning And Classification, Simulation And State].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 11 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Sorting Ordering, State Machine Simulation using Array List, Sorted Array, State Variables; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~52 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Incorrect state transition order causing subtle coordinate/state bugs; Wrong tie-break ordering relative to problem statement rules.
- Edge-case checklist: Zero-value handling; Empty input or empty strings; Direction/state update order (turn vs move) correctness.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Under Pressure (under-pressure)
- Core objective: this is primarily a Strings And Text Processing problem (L3 tricky, score 8/15; legacy 4/4, 100 points) with tags [machine-learning] and secondary signals in [Machine Learning And Classification, Algebra And Arithmetic, Geometry And Trigonometry].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 12 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### When I Say Lockheed, You Say Martin! (when-i-say-lockheed-you-say-martin)
- Core objective: this is primarily a Simulation And State problem (L2 standard, score 4/15; legacy 2/4, 50 points) with tags [lockheed-martin, logic] and secondary signals in [Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 16 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~19 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Who Sells More Newspapers? (who-sells-more-newspapers)
- Core objective: this is primarily a Simulation And State problem (L2 standard, score 4/15; legacy 2/4, 25 points) with tags [logic] and secondary signals in [Algebra And Arithmetic, Dates And Time].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 8 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

### 2018

#### AEIOU (aeiou)
- Core objective: this is primarily a Strings And Text Processing problem (L1 quick-win, score 1/15; legacy 2/4, 5 points) with tags [strings] and secondary signals in [Algebra And Arithmetic, Cryptography And Encoding, Dates And Time].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 7 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Apollo 13 (apollo-13)
- Core objective: this is primarily a Algebra And Arithmetic problem (L2 standard, score 4/15; legacy 3/4, 55 points) with tags [algebra] and secondary signals in [Simulation And State, Dates And Time, Strings And Text Processing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 8 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~31 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Zero-value handling; Negative numbers/sign handling.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Are Eucliding Me? (are-eucliding-me)
- Core objective: this is primarily a Algebra And Arithmetic problem (L2 standard, score 6/15; legacy 3/4, 75 points) with tags [recursion] and secondary signals in [Recursion And Backtracking, Data Management And Aggregation, Dates And Time].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 7 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Number Theory, Record Aggregation, Recursion Backtracking using Array List, Hash Map, Recursion Stack; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Use pruning/memoization where possible; naive recursion can blow up quickly. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Infinite loops or repeated work due to missing visited/stop guards.
- Edge-case checklist: Termination conditions and visited-state management.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Bishop's Move (bishops-move)
- Core objective: this is primarily a Sports And Game Logic problem (L3 tricky, score 7/15; legacy 3/4, 75 points) with tags [sports] and secondary signals in [Simulation And State, Algebra And Arithmetic, Dates And Time].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 22 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Chroma Key Effect (chroma-key-effect)
- Core objective: this is primarily a Algebra And Arithmetic problem (L1 quick-win, score 2/15; legacy 3/4, 60 points) with tags [algebra] and secondary signals in [Geometry And Trigonometry, Simulation And State, Cryptography And Encoding].
- Input model: Multi-case input with leading test-count T. Parsing difficulty is low with 4 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~31 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Collatz Conjecture (collatz-conjecture)
- Core objective: this is primarily a Recursion And Backtracking problem (L3 tricky, score 9/15; legacy 2/4, 50 points) with tags [recursion] and secondary signals in [Algebra And Arithmetic, Dates And Time, Arrays And Indexing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 12 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Recursion Backtracking using Array List, Recursion Stack; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Use pruning/memoization where possible; naive recursion can blow up quickly. Estimated solve window is ~22 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Infinite loops or repeated work due to missing visited/stop guards.
- Edge-case checklist: Termination conditions and visited-state management.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Color Wheel (color-wheel)
- Core objective: this is primarily a Strings And Text Processing problem (L1 quick-win, score 3/15; legacy 2/4, 5 points) with tags [strings] and secondary signals in [Algebra And Arithmetic, Sorting And Ordering].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 10 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Dominating Disney (dominating-disney)
- Core objective: this is primarily a Recursion And Backtracking problem (L2 standard, score 6/15; legacy 4/4, 100 points) with tags [mazes] and secondary signals in [Strings And Text Processing, Algebra And Arithmetic, Sorting And Ordering].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 9 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Graph Search using Array List, Graph Adjacency List, Queue Or Stack; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(V+E) traversal per test case, with linear memory in graph size. Estimated solve window is ~52 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Infinite loops or repeated work due to missing visited/stop guards.
- Edge-case checklist: Termination conditions and visited-state management.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### It's an Enigma! (its-an-enigma)
- Core objective: this is primarily a Cryptography And Encoding problem (L2 standard, score 5/15; legacy 4/4, 110 points) with tags [cryptography] and secondary signals in [Simulation And State, Strings And Text Processing, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 18 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Encoding Decoding using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Zero-value handling.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Location Sortation (location-sortation)
- Core objective: this is primarily a Sorting And Ordering problem (L1 quick-win, score 3/15; legacy 2/4, 10 points) with tags [sorting] and secondary signals in [Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 8 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Sorting Ordering using Array List, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Wrong tie-break ordering relative to problem statement rules.
- Edge-case checklist: Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Manipulation for Mass (manipulation-for-mass)
- Core objective: this is primarily a Algebra And Arithmetic problem (L1 quick-win, score 2/15; legacy 2/4, 15 points) with tags [algebra] and secondary signals in [none].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 8 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Zero-value handling.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Palindrome Series (palindrome-series)
- Core objective: this is primarily a Strings And Text Processing problem (L2 standard, score 4/15; legacy 2/4, 35 points) with tags [strings] and secondary signals in [Arrays And Indexing, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 18 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~19 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Pass-Fail (pass-fail)
- Core objective: this is primarily a Simulation And State problem (L1 quick-win, score 3/15; legacy 2/4, 20 points) with tags [logic] and secondary signals in [Algebra And Arithmetic, Arrays And Indexing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 10 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Tie-breaking rules.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Peoplebook (peoplebook)
- Core objective: this is primarily a Data Management And Aggregation problem (L3 tricky, score 9/15; legacy 3/4, 80 points) with tags [data-management] and secondary signals in [Strings And Text Processing, Arrays And Indexing, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 37 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Wrap-around behavior; Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Piecewise Encrypter (piecewise-encrypter)
- Core objective: this is primarily a Cryptography And Encoding problem (L2 standard, score 4/15; legacy 3/4, 65 points) with tags [cryptography, logic] and secondary signals in [Simulation And State, Strings And Text Processing, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 6 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Encoding Decoding, Number Theory, Record Aggregation using Array List, Hash Map; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~31 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Positive-Negative (positive-negative)
- Core objective: this is primarily a Simulation And State problem (L1 quick-win, score 1/15; legacy 2/4, 25 points) with tags [logic] and secondary signals in [Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 8 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Negative numbers/sign handling.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Quick Reading (quick-reading)
- Core objective: this is primarily a Strings And Text Processing problem (L1 quick-win, score 3/15; legacy 2/4, 25 points) with tags [strings] and secondary signals in [Algebra And Arithmetic, Dates And Time].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 9 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Rock, Paper, Scissors (rock-paper-scissors)
- Core objective: this is primarily a Simulation And State problem (L2 standard, score 4/15; legacy 2/4, 40 points) with tags [logic] and secondary signals in [Sports And Game Logic, Algebra And Arithmetic, Arrays And Indexing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 18 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~19 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Sieve of Eratosthenes (sieve-of-eratosthenes)
- Core objective: this is primarily a Arrays And Indexing problem (L2 standard, score 6/15; legacy 3/4, 70 points) with tags [arrays] and secondary signals in [Algebra And Arithmetic, Cryptography And Encoding, Dates And Time].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 11 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Number Theory using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~31 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Space Station Repair Lights (space-station-repair-lights)
- Core objective: this is primarily a Simulation And State problem (L1 quick-win, score 2/15; legacy 2/4, 30 points) with tags [logic] and secondary signals in [Algebra And Arithmetic, Strings And Text Processing, Sorting And Ordering].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 11 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### SufFIX (suffix)
- Core objective: this is primarily a Simulation And State problem (L4 hard, score 10/15; legacy 2/4, 45 points) with tags [logic] and secondary signals in [Algebra And Arithmetic, Dates And Time].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 13 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~19 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Tic Tac Toe Checker (tic-tac-toe-checker)
- Core objective: this is primarily a Simulation And State problem (L3 tricky, score 9/15; legacy 3/4, 100 points) with tags [arrays, logic] and secondary signals in [Arrays And Indexing, Strings And Text Processing, Cryptography And Encoding].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 24 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement State Machine Simulation using Array List, State Variables; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~39 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Incorrect state transition order causing subtle coordinate/state bugs.
- Edge-case checklist: Direction/state update order (turn vs move) correctness.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Twinkle Twinkle (twinkle-twinkle)
- Core objective: this is primarily a Geometry And Trigonometry problem (L2 standard, score 5/15; legacy 3/4, 85 points) with tags [trigonometry] and secondary signals in [Algebra And Arithmetic, Arrays And Indexing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 14 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Zero-value handling.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### ZIPPER text (zipper-text)
- Core objective: this is primarily a Strings And Text Processing problem (L3 tricky, score 7/15; legacy 3/4, 90 points) with tags [strings] and secondary signals in [Cryptography And Encoding, Dates And Time, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 26 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Encoding Decoding using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

### 2019

#### Animal Farm (animal-farm)
- Core objective: this is primarily a Algebra And Arithmetic problem (L2 standard, score 4/15; legacy 2/4, 5 points) with tags [algebra] and secondary signals in [Cryptography And Encoding, Data Management And Aggregation, Dates And Time].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 10 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Around and Around (around-and-around)
- Core objective: this is primarily a Algebra And Arithmetic problem (L1 quick-win, score 3/15; legacy 2/4, 5 points) with tags [algebra, resource-packet] and secondary signals in [Dates And Time, Cryptography And Encoding, Geometry And Trigonometry].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 9 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Be Rational (be-rational)
- Core objective: this is primarily a Algebra And Arithmetic problem (L2 standard, score 5/15; legacy 4/4, 180 points) with tags [resource-packet] and secondary signals in [Cryptography And Encoding, Geometry And Trigonometry, Arrays And Indexing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 10 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Binary Bit Logic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~52 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Tie-breaking rules.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Bird Watching (bird-watching)
- Core objective: this is primarily a Machine Learning And Classification problem (L4 hard, score 12/15; legacy 4/4, 200 points) with tags [machine-learning, resource-packet] and secondary signals in [Geometry And Trigonometry, Algebra And Arithmetic, Strings And Text Processing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 41 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Graph Search, Sorting Ordering using Array List, Graph Adjacency List, Queue Or Stack, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(V+E) traversal per test case, with linear memory in graph size. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Wrong tie-break ordering relative to problem statement rules.
- Edge-case checklist: Tie-breaking rules; Stable tie handling in sorted output; Termination conditions and visited-state management.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Brick House (brick-house)
- Core objective: this is primarily a Simulation And State problem (L2 standard, score 6/15; legacy 2/4, 10 points) with tags [logic] and secondary signals in [Strings And Text Processing, Algebra And Arithmetic, Cryptography And Encoding].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 10 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Negative numbers/sign handling; Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Bring John Glenn Home (bring-john-glenn-home)
- Core objective: this is primarily a Algebra And Arithmetic problem (L3 tricky, score 9/15; legacy 4/4, 210 points) with tags [algebra, cryptography] and secondary signals in [Cryptography And Encoding, Data Management And Aggregation, Geometry And Trigonometry].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 12 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Encoding Decoding, Grid Simulation, Record Aggregation using Array List, Hash Map, State Variables; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Incorrect state transition order causing subtle coordinate/state bugs.
- Edge-case checklist: Zero-value handling; Direction/state update order (turn vs move) correctness.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Caesar Cipher (caesar-cipher)
- Core objective: this is primarily a Cryptography And Encoding problem (L2 standard, score 5/15; legacy 3/4, 90 points) with tags [cryptography] and secondary signals in [Strings And Text Processing, Algebra And Arithmetic, Sorting And Ordering].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 14 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Encoding Decoding using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Tie-breaking rules.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### CalculatOR (calculator)
- Core objective: this is primarily a Algebra And Arithmetic problem (L3 tricky, score 7/15; legacy 3/4, 100 points) with tags [algebra] and secondary signals in [Sorting And Ordering, Cryptography And Encoding, Dates And Time].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 13 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Caught Speeding (caught-speeding)
- Core objective: this is primarily a Simulation And State problem (L2 standard, score 4/15; legacy 2/4, 15 points) with tags [logic] and secondary signals in [Cryptography And Encoding, Algebra And Arithmetic, Dates And Time].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 8 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Binary Bit Logic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Code Racer (code-racer)
- Core objective: this is primarily a Sports And Game Logic problem (L4 hard, score 11/15; legacy 4/4, 220 points) with tags [sports] and secondary signals in [Simulation And State, Strings And Text Processing, Dates And Time].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 34 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Graph Search using Array List, Graph Adjacency List, Queue Or Stack; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(V+E) traversal per test case, with linear memory in graph size. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Cross-boundary transitions (day/month/year rollover); Termination conditions and visited-state management.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Conway's Game of Life (conways-game-of-life)
- Core objective: this is primarily a Machine Learning And Classification problem (L2 standard, score 4/15; legacy 3/4, 100 points) with tags [machine-learning, resource-packet] and secondary signals in [Algebra And Arithmetic, Strings And Text Processing, Simulation And State].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 18 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Zero-value handling.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Count to 10 (count-to-10)
- Core objective: this is primarily a Cryptography And Encoding problem (L2 standard, score 4/15; legacy 3/4, 65 points) with tags [binary] and secondary signals in [Algebra And Arithmetic, Data Management And Aggregation, Sorting And Ordering].
- Input model: Multi-case input with leading test-count T. Parsing difficulty is low with 5 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Binary Bit Logic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~31 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Zero-value handling.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Data Lockdown (data-lockdown)
- Core objective: this is primarily a Algebra And Arithmetic problem (L4 hard, score 10/15; legacy 2/4, 55 points) with tags [resource-packet] and secondary signals in [Data Management And Aggregation, Sorting And Ordering, Cryptography And Encoding].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 18 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Record Aggregation using Array List, Hash Map; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~19 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Diode Dance (diode-dance)
- Core objective: this is primarily a Arrays And Indexing problem (L4 hard, score 12/15; legacy 4/4, 230 points) with tags [arrays] and secondary signals in [Simulation And State, Dates And Time, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 32 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Graph Search using Array List, Graph Adjacency List, Queue Or Stack; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(V+E) traversal per test case, with linear memory in graph size. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Negative numbers/sign handling; Cross-boundary transitions (day/month/year rollover); Termination conditions and visited-state management.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Divide By Zero (divide-by-zero)
- Core objective: this is primarily a Algebra And Arithmetic problem (L3 tricky, score 7/15; legacy 3/4, 70 points) with tags [resource-packet] and secondary signals in [Dates And Time, Strings And Text Processing, Cryptography And Encoding].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 10 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~31 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Zero-value handling; Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Endian Handler (endian-handler)
- Core objective: this is primarily a Cryptography And Encoding problem (L1 quick-win, score 3/15; legacy 4/4, 190 points) with tags [binary] and secondary signals in [Sorting And Ordering, Strings And Text Processing, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 9 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Binary Bit Logic, Record Aggregation, Sorting Ordering using Array List, Hash Map, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~52 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Wrong tie-break ordering relative to problem statement rules.
- Edge-case checklist: Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Evacuate! (evacuate)
- Core objective: this is primarily a Simulation And State problem (L4 hard, score 12/15; legacy 4/4, 240 points) with tags [resource-packet] and secondary signals in [Dates And Time, Strings And Text Processing, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 49 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Graph Search using Array List, Graph Adjacency List, Queue Or Stack; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(V+E) traversal per test case, with linear memory in graph size. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Empty input or empty strings; Cross-boundary transitions (day/month/year rollover); Termination conditions and visited-state management.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Foveated Rendering (foveated-rendering)
- Core objective: this is primarily a Arrays And Indexing problem (L2 standard, score 4/15; legacy 2/4, 20 points) with tags [arrays] and secondary signals in [Algebra And Arithmetic, Simulation And State, Data Management And Aggregation].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 8 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Grid Simulation using Array List, State Variables; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Incorrect state transition order causing subtle coordinate/state bugs.
- Edge-case checklist: Direction/state update order (turn vs move) correctness.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Free Up Disk Space (free-up-disk-space)
- Core objective: this is primarily a Dates And Time problem (L4 hard, score 11/15; legacy 4/4, 250 points) with tags [data-management, dates-times, sorting] and secondary signals in [Sorting And Ordering, Data Management And Aggregation, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 27 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Sorting Ordering using Array List, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Wrong tie-break ordering relative to problem statement rules.
- Edge-case checklist: Zero-value handling; Leap-year or calendar boundaries; Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Goofy Gorillas (goofy-gorillas)
- Core objective: this is primarily a Algebra And Arithmetic problem (L1 quick-win, score 1/15; legacy 2/4, 25 points) with tags [resource-packet] and secondary signals in [Cryptography And Encoding].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 6 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Have You Seen My Key (have-you-seen-my-key)
- Core objective: this is primarily a Cryptography And Encoding problem (L2 standard, score 6/15; legacy 3/4, 110 points) with tags [binary, cryptography] and secondary signals in [Strings And Text Processing, Dates And Time, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 16 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Binary Bit Logic, Encoding Decoding, Record Aggregation using Array List, Hash Map; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Hidden In Plain Sight (hidden-in-plain-sight)
- Core objective: this is primarily a Strings And Text Processing problem (L4 hard, score 10/15; legacy 3/4, 130 points) with tags [resource-packet] and secondary signals in [Dates And Time, Cryptography And Encoding, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample appears compact and token-dense. Parsing difficulty is low with 2 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Graph Search using Array List, Graph Adjacency List, Queue Or Stack; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(V+E) traversal per test case, with linear memory in graph size. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Boundary rollover bugs for date/time arithmetic; Infinite loops or repeated work due to missing visited/stop guards.
- Edge-case checklist: Zero-value handling; Negative numbers/sign handling; Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Hide Your Spies (hide-your-spies)
- Core objective: this is primarily a Algebra And Arithmetic problem (L2 standard, score 4/15; legacy 4/4, 260 points) with tags [algebra] and secondary signals in [Simulation And State, Data Management And Aggregation, Sorting And Ordering].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 24 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Homeward Bound (homeward-bound)
- Core objective: this is primarily a Data Management And Aggregation problem (L3 tricky, score 9/15; legacy 3/4, 135 points) with tags [data-management] and secondary signals in [Algebra And Arithmetic, Sorting And Ordering, Cryptography And Encoding].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 21 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Tie-breaking rules; Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### I See Three (i-see-three)
- Core objective: this is primarily a Sorting And Ordering problem (L2 standard, score 4/15; legacy 3/4, 75 points) with tags [sorting] and secondary signals in [Algebra And Arithmetic, Cryptography And Encoding, Arrays And Indexing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 8 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Sorting Ordering using Array List, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~31 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Wrong tie-break ordering relative to problem statement rules.
- Edge-case checklist: Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Image Compression (image-compression)
- Core objective: this is primarily a Algebra And Arithmetic problem (L2 standard, score 6/15; legacy 2/4, 60 points) with tags [algebra] and secondary signals in [Sorting And Ordering, Cryptography And Encoding, Arrays And Indexing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 19 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Frequency Counting using Array List, Hash Map; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~19 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Let's Ship (lets-ship)
- Core objective: this is primarily a Algebra And Arithmetic problem (L4 hard, score 10/15; legacy 4/4, 270 points) with tags [data-management, money] and secondary signals in [Data Management And Aggregation, Dates And Time, Sorting And Ordering].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 35 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Record Aggregation using Array List, Hash Map; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Zero-value handling; Tie-breaking rules; Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Letter Counting (letter-counting)
- Core objective: this is primarily a Strings And Text Processing problem (L1 quick-win, score 1/15; legacy 2/4, 25 points) with tags [resource-packet] and secondary signals in [Algebra And Arithmetic, Cryptography And Encoding].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 7 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### LMCoin (lmcoin)
- Core objective: this is primarily a Dates And Time problem (L3 tricky, score 8/15; legacy 3/4, 135 points) with tags [resource-packet] and secondary signals in [Algebra And Arithmetic, Cryptography And Encoding, Arrays And Indexing].
- Input model: Multi-case input with leading test-count T. Core fields are space-separated tokens. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 18 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Record Aggregation using Array List, Hash Map; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Mandelbrot Set (mandelbrot-set)
- Core objective: this is primarily a Algebra And Arithmetic problem (L2 standard, score 6/15; legacy 3/4, 140 points) with tags [algebra, recursion] and secondary signals in [Recursion And Backtracking, Simulation And State, Data Management And Aggregation].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 9 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Record Aggregation, Recursion Backtracking using Array List, Hash Map, Recursion Stack; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Use pruning/memoization where possible; naive recursion can blow up quickly. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Infinite loops or repeated work due to missing visited/stop guards.
- Edge-case checklist: Termination conditions and visited-state management.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Matrix Math (matrix-math)
- Core objective: this is primarily a Arrays And Indexing problem (L3 tricky, score 8/15; legacy 3/4, 150 points) with tags [arrays] and secondary signals in [Algebra And Arithmetic, Cryptography And Encoding, Sports And Game Logic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 28 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Binary Bit Logic, Date Time Arithmetic, Record Aggregation using Array List, Hash Map; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Mayan Math (mayan-math)
- Core objective: this is primarily a Algebra And Arithmetic problem (L2 standard, score 5/15; legacy 3/4, 75 points) with tags [algebra] and secondary signals in [Cryptography And Encoding, Sorting And Ordering, Dates And Time].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 7 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Binary Bit Logic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~31 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Zero-value handling; Negative numbers/sign handling.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Minesweeper (minesweeper)
- Core objective: this is primarily a Arrays And Indexing problem (L2 standard, score 4/15; legacy 3/4, 160 points) with tags [arrays] and secondary signals in [Sports And Game Logic, Strings And Text Processing, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 23 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Monty Hall (monty-hall)
- Core objective: this is primarily a Algebra And Arithmetic problem (L2 standard, score 5/15; legacy 3/4, 170 points) with tags [resource-packet] and secondary signals in [Simulation And State, Sorting And Ordering, Cryptography And Encoding].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 12 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Zero-value handling; Tie-breaking rules.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Network Ranger (network-ranger)
- Core objective: this is primarily a Cryptography And Encoding problem (L2 standard, score 6/15; legacy 4/4, 280 points) with tags [binary] and secondary signals in [Strings And Text Processing, Algebra And Arithmetic, Data Management And Aggregation].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 15 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Binary Bit Logic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### No More Shouting (no-more-shouting)
- Core objective: this is primarily a Strings And Text Processing problem (L1 quick-win, score 1/15; legacy 2/4, 30 points) with tags [strings] and secondary signals in [Algebra And Arithmetic, Cryptography And Encoding].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 6 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Pascal's Triangle (pascals-triangle)
- Core objective: this is primarily a Algebra And Arithmetic problem (L1 quick-win, score 2/15; legacy 3/4, 80 points) with tags [resource-packet] and secondary signals in [Geometry And Trigonometry, Cryptography And Encoding, Arrays And Indexing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 7 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~31 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Negative numbers/sign handling; Tie-breaking rules.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Round 'Em Up (round-em-up)
- Core objective: this is primarily a Simulation And State problem (L1 quick-win, score 1/15; legacy 2/4, 35 points) with tags [logic] and secondary signals in [Algebra And Arithmetic, Cryptography And Encoding].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 7 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Stalling Out (stalling-out)
- Core objective: this is primarily a Simulation And State problem (L1 quick-win, score 3/15; legacy 2/4, 40 points) with tags [logic] and secondary signals in [Algebra And Arithmetic, Data Management And Aggregation, Cryptography And Encoding].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 10 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Sudoku (sudoku)
- Core objective: this is primarily a Arrays And Indexing problem (L3 tricky, score 8/15; legacy 4/4, 290 points) with tags [arrays, logic] and secondary signals in [Simulation And State, Strings And Text Processing, Sports And Game Logic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 24 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Grid Simulation using Array List, State Variables; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Incorrect state transition order causing subtle coordinate/state bugs.
- Edge-case checklist: Tie-breaking rules; Direction/state update order (turn vs move) correctness.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Sum It Up (sum-it-up)
- Core objective: this is primarily a Simulation And State problem (L1 quick-win, score 2/15; legacy 2/4, 45 points) with tags [logic] and secondary signals in [Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 9 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Negative numbers/sign handling.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Time and Time Again (time-and-time-again)
- Core objective: this is primarily a Dates And Time problem (L2 standard, score 6/15; legacy 3/4, 85 points) with tags [resource-packet] and secondary signals in [Algebra And Arithmetic, Strings And Text Processing, Sorting And Ordering].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 9 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~31 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Zero-value handling; Negative numbers/sign handling; Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Whack-A-Mole (whack-a-mole)
- Core objective: this is primarily a Strings And Text Processing problem (L1 quick-win, score 1/15; legacy 2/4, 50 points) with tags [strings] and secondary signals in [Sports And Game Logic, Simulation And State, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 8 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Empty input or empty strings.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Word by Word (word-by-word)
- Core objective: this is primarily a Cryptography And Encoding problem (L4 hard, score 10/15; legacy 4/4, 300 points) with tags [cryptography, data-management] and secondary signals in [Data Management And Aggregation, Algebra And Arithmetic, Strings And Text Processing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 13 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Encoding Decoding, Graph Search, Sorting Ordering using Array List, Graph Adjacency List, Queue Or Stack, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(V+E) traversal per test case, with linear memory in graph size. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Wrong tie-break ordering relative to problem statement rules.
- Edge-case checklist: Stable tie handling in sorted output; Termination conditions and visited-state management.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

### 2020

#### Autocorrect (autocorrect)
- Core objective: this is primarily a Strings And Text Processing problem (L3 tricky, score 7/15; legacy 2/4, 25 points) with tags [lockheed-martin, strings] and secondary signals in [Algebra And Arithmetic, Data Management And Aggregation, Sorting And Ordering].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 21 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Frequency Counting, Sorting Ordering using Array List, Hash Map, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~19 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Wrong tie-break ordering relative to problem statement rules.
- Edge-case checklist: Tie-breaking rules; Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Chinese Zodiac (chinese-zodiac)
- Core objective: this is primarily a Algebra And Arithmetic problem (L2 standard, score 6/15; legacy 2/4, 5 points) with tags [algebra] and secondary signals in [Arrays And Indexing, Cryptography And Encoding, Dates And Time].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 8 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Negative numbers/sign handling; Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Factorial (factorial)
- Core objective: this is primarily a Recursion And Backtracking problem (L2 standard, score 5/15; legacy 2/4, 15 points) with tags [recursion] and secondary signals in [Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 6 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Recursion Backtracking using Array List, Recursion Stack; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Use pruning/memoization where possible; naive recursion can blow up quickly. Estimated solve window is ~18 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Infinite loops or repeated work due to missing visited/stop guards.
- Edge-case checklist: Termination conditions and visited-state management.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Fibbing Fibonacci, Byteman! (fibbing-fibonacci-byteman)
- Core objective: this is primarily a Recursion And Backtracking problem (L2 standard, score 6/15; legacy 2/4, 20 points) with tags [lockheed-martin, recursion] and secondary signals in [Algebra And Arithmetic, Cryptography And Encoding, Dates And Time].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 8 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Recursion Backtracking using Array List, Recursion Stack; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Use pruning/memoization where possible; naive recursion can blow up quickly. Estimated solve window is ~18 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Infinite loops or repeated work due to missing visited/stop guards.
- Edge-case checklist: Negative numbers/sign handling; Termination conditions and visited-state management.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Fit In The Box (fit-in-the-box)
- Core objective: this is primarily a Strings And Text Processing problem (L3 tricky, score 9/15; legacy 3/4, 35 points) with tags [lockheed-martin, strings] and secondary signals in [Algebra And Arithmetic, Data Management And Aggregation, Dates And Time].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 13 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Wrap-around behavior; Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Flower Power (flower-power)
- Core objective: this is primarily a Strings And Text Processing problem (L1 quick-win, score 2/15; legacy 4/4, 55 points) with tags [strings] and secondary signals in [Simulation And State, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 9 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~52 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Look After The Pennies (look-after-the-pennies)
- Core objective: this is primarily a Algebra And Arithmetic problem (L2 standard, score 5/15; legacy 2/4, 25 points) with tags [money] and secondary signals in [Strings And Text Processing, Cryptography And Encoding, Arrays And Indexing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 17 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~19 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Zero-value handling; Tie-breaking rules.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Make The Grade (make-the-grade)
- Core objective: this is primarily a Strings And Text Processing problem (L2 standard, score 5/15; legacy 3/4, 40 points) with tags [strings] and secondary signals in [Algebra And Arithmetic, Cryptography And Encoding, Sorting And Ordering].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 19 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Zero-value handling.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Mars Vacation (mars-vacation)
- Core objective: this is primarily a Geometry And Trigonometry problem (L2 standard, score 4/15; legacy 3/4, 45 points) with tags [trigonometry] and secondary signals in [Simulation And State, Algebra And Arithmetic, Cryptography And Encoding].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 12 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Not So Self-Driving (not-so-self-driving)
- Core objective: this is primarily a Simulation And State problem (L3 tricky, score 7/15; legacy 1/4, 5 points) with tags [logic] and secondary signals in [Dates And Time, Cryptography And Encoding, Geometry And Trigonometry].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 15 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~12 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Pa$$w0rd (padollardollarw0rd)
- Core objective: this is primarily a Strings And Text Processing problem (L1 quick-win, score 1/15; legacy 3/4, 30 points) with tags [strings] and secondary signals in [Arrays And Indexing, Algebra And Arithmetic, Sorting And Ordering].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 8 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~31 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Recycle! (recycle)
- Core objective: this is primarily a Algebra And Arithmetic problem (L2 standard, score 5/15; legacy 2/4, 10 points) with tags [money] and secondary signals in [Simulation And State, Sorting And Ordering, Cryptography And Encoding].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 11 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Zero-value handling; Negative numbers/sign handling; Empty input or empty strings.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### The Calliframe (the-calliframe)
- Core objective: this is primarily a Strings And Text Processing problem (L2 standard, score 4/15; legacy 3/4, 50 points) with tags [strings] and secondary signals in [Algebra And Arithmetic, Data Management And Aggregation, Cryptography And Encoding].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 11 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

### 2021

#### Anti-Asteroid Weapon (anti-asteroid-weapon)
- Core objective: this is primarily a Sorting And Ordering problem (L4 hard, score 10/15; legacy 2/4, 20 points) with tags [lockheed-martin, resource-packet, sorting] and secondary signals in [Algebra And Arithmetic, Geometry And Trigonometry, Cryptography And Encoding].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 17 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Grid Simulation, Sorting Ordering using Array List, Sorted Array, State Variables; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~19 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Incorrect state transition order causing subtle coordinate/state bugs.
- Edge-case checklist: Direction/state update order (turn vs move) correctness; Cross-boundary transitions (day/month/year rollover); Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Around the Town (around-the-town)
- Core objective: this is primarily a Sorting And Ordering problem (L3 tricky, score 9/15; legacy 4/4, 80 points) with tags [lockheed-martin, machine-learning] and secondary signals in [Machine Learning And Classification, Simulation And State, Geometry And Trigonometry].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 21 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Grid Simulation, Sorting Ordering using Array List, Sorted Array, State Variables; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Incorrect state transition order causing subtle coordinate/state bugs.
- Edge-case checklist: Zero-value handling; Direction/state update order (turn vs move) correctness; Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### ASCII Squares (ascii-squares)
- Core objective: this is primarily a Strings And Text Processing problem (L2 standard, score 4/15; legacy 4/4, 85 points) with tags [arrays, strings] and secondary signals in [Arrays And Indexing, Algebra And Arithmetic, Sorting And Ordering].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 16 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Empty input or empty strings.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Assemble the Team (assemble-the-team)
- Core objective: this is primarily a Sorting And Ordering problem (L2 standard, score 6/15; legacy 3/4, 40 points) with tags [sorting] and secondary signals in [Strings And Text Processing, Algebra And Arithmetic, Data Management And Aggregation].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 10 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Record Aggregation, Sorting Ordering using Array List, Hash Map, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Wrong tie-break ordering relative to problem statement rules.
- Edge-case checklist: Tie-breaking rules; Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Bigger is Better (bigger-is-better)
- Core objective: this is primarily a Sorting And Ordering problem (L1 quick-win, score 3/15; legacy 2/4, 5 points) with tags [lockheed-martin, sorting] and secondary signals in [Algebra And Arithmetic, Cryptography And Encoding, Arrays And Indexing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 7 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Sorting Ordering using Array List, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Wrong tie-break ordering relative to problem statement rules.
- Edge-case checklist: Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Caesar With a Shift (caesar-with-a-shift)
- Core objective: this is primarily a Cryptography And Encoding problem (L3 tricky, score 7/15; legacy 3/4, 45 points) with tags [cryptography] and secondary signals in [Strings And Text Processing, Simulation And State, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 20 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Binary Bit Logic, Encoding Decoding using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Wrap-around behavior.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Checkmate (checkmate)
- Core objective: this is primarily a Sports And Game Logic problem (L3 tricky, score 7/15; legacy 4/4, 90 points) with tags [resource-packet, sports] and secondary signals in [Simulation And State, Strings And Text Processing, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 32 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Codebreaker (codebreaker)
- Core objective: this is primarily a Cryptography And Encoding problem (L3 tricky, score 7/15; legacy 3/4, 50 points) with tags [cryptography, lockheed-martin, resource-packet] and secondary signals in [Strings And Text Processing, Algebra And Arithmetic, Simulation And State].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 10 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Encoding Decoding, Frequency Counting using Array List, Hash Map; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Zero-value handling; Wrap-around behavior.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Complex Code (complex-code)
- Core objective: this is primarily a Strings And Text Processing problem (L4 hard, score 10/15; legacy 3/4, 55 points) with tags [lockheed-martin, resource-packet, strings] and secondary signals in [Sports And Game Logic, Simulation And State, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 45 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Negative numbers/sign handling; Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Confusing Conversions (confusing-conversions)
- Core objective: this is primarily a Strings And Text Processing problem (L1 quick-win, score 3/15; legacy 3/4, 25 points) with tags [lockheed-martin, strings] and secondary signals in [Dates And Time, Simulation And State, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 9 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~31 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Countdown to Launch (countdown-to-launch)
- Core objective: this is primarily a Dates And Time problem (L3 tricky, score 9/15; legacy 3/4, 60 points) with tags [lockheed-martin, trigonometry] and secondary signals in [Geometry And Trigonometry, Arrays And Indexing, Simulation And State].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 26 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Grid Simulation using Array List, State Variables; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Incorrect state transition order causing subtle coordinate/state bugs.
- Edge-case checklist: Negative numbers/sign handling; Direction/state update order (turn vs move) correctness; Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Dive Time (dive-time)
- Core objective: this is primarily a Data Management And Aggregation problem (L5 brutal, score 13/15; legacy 4/4, 100 points) with tags [data-management, lockheed-martin] and secondary signals in [Algebra And Arithmetic, Dates And Time, Simulation And State].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 29 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Record Aggregation using Array List, Hash Map; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Negative numbers/sign handling; Tie-breaking rules; Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Dot Dot Dot (dot-dot-dot)
- Core objective: this is primarily a Strings And Text Processing problem (L1 quick-win, score 3/15; legacy 3/4, 25 points) with tags [strings] and secondary signals in [Simulation And State, Algebra And Arithmetic, Sorting And Ordering].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 8 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Sorting Ordering using Array List, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~31 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Wrong tie-break ordering relative to problem statement rules.
- Edge-case checklist: Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Enter the Matrix (enter-the-matrix)
- Core objective: this is primarily a Algebra And Arithmetic problem (L4 hard, score 10/15; legacy 3/4, 65 points) with tags [algebra, arrays] and secondary signals in [Arrays And Indexing, Data Management And Aggregation, Sorting And Ordering].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 17 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Record Aggregation using Array List, Hash Map; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Zero-value handling; Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Flip Flop (flip-flop)
- Core objective: this is primarily a Arrays And Indexing problem (L3 tricky, score 7/15; legacy 3/4, 70 points) with tags [arrays] and secondary signals in [Sorting And Ordering, Algebra And Arithmetic, Data Management And Aggregation].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 21 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Record Aggregation, Sorting Ordering using Array List, Hash Map, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Wrong tie-break ordering relative to problem statement rules.
- Edge-case checklist: Empty input or empty strings; Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Go For Two (go-for-two)
- Core objective: this is primarily a Sports And Game Logic problem (L1 quick-win, score 3/15; legacy 2/4, 5 points) with tags [lockheed-martin, sports] and secondary signals in [Algebra And Arithmetic, Data Management And Aggregation, Cryptography And Encoding].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 8 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Record Aggregation using Array List, Hash Map; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Negative numbers/sign handling.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Labyrinth (labyrinth)
- Core objective: this is primarily a Recursion And Backtracking problem (L3 tricky, score 9/15; legacy 4/4, 100 points) with tags [mazes] and secondary signals in [Simulation And State, Algebra And Arithmetic, Strings And Text Processing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 25 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Graph Search using Array List, Graph Adjacency List, Queue Or Stack; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(V+E) traversal per test case, with linear memory in graph size. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Infinite loops or repeated work due to missing visited/stop guards.
- Edge-case checklist: Termination conditions and visited-state management.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Little Orphan ASCII (little-orphan-ascii)
- Core objective: this is primarily a Data Management And Aggregation problem (L4 hard, score 12/15; legacy 3/4, 75 points) with tags [data-management, lockheed-martin] and secondary signals in [Strings And Text Processing, Simulation And State, Sorting And Ordering].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 46 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Record Aggregation, Sorting Ordering using Array List, Hash Map, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Wrong tie-break ordering relative to problem statement rules.
- Edge-case checklist: Negative numbers/sign handling; Cross-boundary transitions (day/month/year rollover); Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Normal Math (normal-math)
- Core objective: this is primarily a Algebra And Arithmetic problem (L2 standard, score 4/15; legacy 3/4, 75 points) with tags [resource-packet] and secondary signals in [Simulation And State, Data Management And Aggregation, Sorting And Ordering].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 23 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Zero-value handling.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Phonebook (phonebook)
- Core objective: this is primarily a Strings And Text Processing problem (L1 quick-win, score 1/15; legacy 2/4, 10 points) with tags [strings] and secondary signals in [Algebra And Arithmetic, Cryptography And Encoding].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 9 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Playfair Cipher (playfair-cipher)
- Core objective: this is primarily a Cryptography And Encoding problem (L4 hard, score 11/15; legacy 4/4, 110 points) with tags [cryptography] and secondary signals in [Strings And Text Processing, Dates And Time, Simulation And State].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 15 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Encoding Decoding, Frequency Counting, Record Aggregation using Array List, Hash Map; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Wrap-around behavior; Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Playing with Polynomials (playing-with-polynomials)
- Core objective: this is primarily a Algebra And Arithmetic problem (L3 tricky, score 8/15; legacy 3/4, 30 points) with tags [algebra] and secondary signals in [Sorting And Ordering, Cryptography And Encoding, Dates And Time].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 11 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~31 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Zero-value handling; Negative numbers/sign handling; Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Race to the Finish (race-to-the-finish)
- Core objective: this is primarily a Recursion And Backtracking problem (L4 hard, score 11/15; legacy 4/4, 130 points) with tags [mazes] and secondary signals in [Simulation And State, Strings And Text Processing, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 41 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Graph Search, Grid Simulation using Array List, Graph Adjacency List, Queue Or Stack, State Variables; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(V+E) traversal per test case, with linear memory in graph size. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Incorrect state transition order causing subtle coordinate/state bugs.
- Edge-case checklist: Direction/state update order (turn vs move) correctness; Termination conditions and visited-state management.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Reschedule It (reschedule-it)
- Core objective: this is primarily a Dates And Time problem (L4 hard, score 10/15; legacy 4/4, 135 points) with tags [dates-times] and secondary signals in [Algebra And Arithmetic, Sorting And Ordering, Cryptography And Encoding].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 34 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Shifty Bits (shifty-bits)
- Core objective: this is primarily a Cryptography And Encoding problem (L3 tricky, score 7/15; legacy 4/4, 135 points) with tags [binary, lockheed-martin] and secondary signals in [Strings And Text Processing, Arrays And Indexing, Simulation And State].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 21 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Binary Bit Logic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Zero-value handling; Negative numbers/sign handling.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### That's Odd (thats-odd)
- Core objective: this is primarily a Simulation And State problem (L1 quick-win, score 3/15; legacy 2/4, 15 points) with tags [logic] and secondary signals in [Algebra And Arithmetic, Cryptography And Encoding].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 7 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Number Theory using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### The Last Place You Look (the-last-place-you-look)
- Core objective: this is primarily a Cryptography And Encoding problem (L4 hard, score 10/15; legacy 4/4, 140 points) with tags [resource-packet] and secondary signals in [Geometry And Trigonometry, Simulation And State, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 21 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Grid Simulation, Sorting Ordering using Array List, Sorted Array, State Variables; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Incorrect state transition order causing subtle coordinate/state bugs.
- Edge-case checklist: Direction/state update order (turn vs move) correctness; Cross-boundary transitions (day/month/year rollover); Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Three's Company (threes-company)
- Core objective: this is primarily a Simulation And State problem (L3 tricky, score 7/15; legacy 4/4, 150 points) with tags [logic] and secondary signals in [Strings And Text Processing, Algebra And Arithmetic, Sorting And Ordering].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 25 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Where's My Change (wheres-my-change)
- Core objective: this is primarily a Algebra And Arithmetic problem (L2 standard, score 5/15; legacy 3/4, 35 points) with tags [money] and secondary signals in [Cryptography And Encoding, Data Management And Aggregation, Sorting And Ordering].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 11 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Record Aggregation using Array List, Hash Map; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~31 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

### 2022

#### aMAZEing (amazeing)
- Core objective: this is primarily a Recursion And Backtracking problem (L4 hard, score 11/15; legacy 4/4, 100 points) with tags [mazes] and secondary signals in [Strings And Text Processing, Dates And Time, Simulation And State].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 34 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Graph Search using Array List, Graph Adjacency List, Queue Or Stack; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(V+E) traversal per test case, with linear memory in graph size. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Infinite loops or repeated work due to missing visited/stop guards.
- Edge-case checklist: Termination conditions and visited-state management.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Calling All Firefighters (calling-all-firefighters)
- Core objective: this is primarily a Algebra And Arithmetic problem (L3 tricky, score 7/15; legacy 4/4, 100 points) with tags [lockheed-martin] and secondary signals in [Strings And Text Processing, Simulation And State, Sorting And Ordering].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 32 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Zero-value handling; Tie-breaking rules.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Codebreaker Returned (codebreaker-returned)
- Core objective: this is primarily a Cryptography And Encoding problem (L2 standard, score 6/15; legacy 3/4, 65 points) with tags [cryptography, lockheed-martin, resource-packet] and secondary signals in [Algebra And Arithmetic, Strings And Text Processing, Simulation And State].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 10 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Encoding Decoding, Frequency Counting using Array List, Hash Map; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~31 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Zero-value handling.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Counting-out Rhyme (counting-out-rhyme)
- Core objective: this is primarily a Simulation And State problem (L1 quick-win, score 1/15; legacy 3/4, 45 points) with tags [logic] and secondary signals in [Strings And Text Processing, Algebra And Arithmetic, Sorting And Ordering].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 9 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~31 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### DNA Storage (dna-storage)
- Core objective: this is primarily a Strings And Text Processing problem (L2 standard, score 4/15; legacy 3/4, 30 points) with tags [lockheed-martin, resource-packet, strings] and secondary signals in [Cryptography And Encoding, Arrays And Indexing, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 7 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Binary Bit Logic, Number Theory, Record Aggregation using Array List, Hash Map; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~31 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Emergency Update (emergency-update)
- Core objective: this is primarily a Data Management And Aggregation problem (L3 tricky, score 7/15; legacy 3/4, 40 points) with tags [data-management, lockheed-martin, resource-packet] and secondary signals in [Sorting And Ordering, Dates And Time, Simulation And State].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 25 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Record Aggregation, Sorting Ordering using Array List, Hash Map, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Wrong tie-break ordering relative to problem statement rules.
- Edge-case checklist: Tie-breaking rules; Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Find the Missing Sensor (find-the-missing-sensor)
- Core objective: this is primarily a Sorting And Ordering problem (L2 standard, score 4/15; legacy 2/4, 25 points) with tags [lockheed-martin, resource-packet, sorting] and secondary signals in [Algebra And Arithmetic, Data Management And Aggregation, Arrays And Indexing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 11 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Sorting Ordering using Array List, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Wrong tie-break ordering relative to problem statement rules.
- Edge-case checklist: Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Get Out The Vote (get-out-the-vote)
- Core objective: this is primarily a Sorting And Ordering problem (L3 tricky, score 9/15; legacy 4/4, 75 points) with tags [lockheed-martin, resource-packet] and secondary signals in [Algebra And Arithmetic, Dates And Time, Strings And Text Processing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 34 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Grid Simulation using Array List, State Variables; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Incorrect state transition order causing subtle coordinate/state bugs.
- Edge-case checklist: Zero-value handling; Direction/state update order (turn vs move) correctness; Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Leak Loss (leak-loss)
- Core objective: this is primarily a Algebra And Arithmetic problem (L1 quick-win, score 3/15; legacy 2/4, 5 points) with tags [algebra] and secondary signals in [Dates And Time].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 9 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Morse Code (morse-code)
- Core objective: this is primarily a Cryptography And Encoding problem (L3 tricky, score 7/15; legacy 3/4, 50 points) with tags [cryptography, resource-packet] and secondary signals in [Strings And Text Processing, Algebra And Arithmetic, Sorting And Ordering].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 41 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Encoding Decoding, Frequency Counting using Array List, Hash Map; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Null Cipher (null-cipher)
- Core objective: this is primarily a Cryptography And Encoding problem (L1 quick-win, score 3/15; legacy 2/4, 5 points) with tags [cryptography, lockheed-martin, resource-packet] and secondary signals in [Strings And Text Processing, Algebra And Arithmetic, Simulation And State].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 7 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Encoding Decoding using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Past Is Prologue (past-is-prologue)
- Core objective: this is primarily a Data Management And Aggregation problem (L3 tricky, score 8/15; legacy 3/4, 35 points) with tags [data-management] and secondary signals in [Strings And Text Processing, Algebra And Arithmetic, Sorting And Ordering].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is high with 17 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Frequency Counting, Number Theory, Record Aggregation using Array List, Hash Map; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~39 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Plink (plink)
- Core objective: this is primarily a Recursion And Backtracking problem (L4 hard, score 11/15; legacy 4/4, 85 points) with tags [machine-learning, mazes, resource-packet] and secondary signals in [Machine Learning And Classification, Algebra And Arithmetic, Sports And Game Logic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 16 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Graph Search, Record Aggregation using Array List, Graph Adjacency List, Hash Map, Queue Or Stack; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(V+E) traversal per test case, with linear memory in graph size. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Infinite loops or repeated work due to missing visited/stop guards.
- Edge-case checklist: Tie-breaking rules; Termination conditions and visited-state management.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Power to Persevere (power-to-persevere)
- Core objective: this is primarily a Algebra And Arithmetic problem (L3 tricky, score 9/15; legacy 2/4, 25 points) with tags [algebra, lockheed-martin] and secondary signals in [Simulation And State, Dates And Time, Geometry And Trigonometry].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 13 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~19 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Zero-value handling; Tie-breaking rules; Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Shopping Spree (shopping-spree)
- Core objective: this is primarily a Data Management And Aggregation problem (L3 tricky, score 8/15; legacy 4/4, 90 points) with tags [data-management, lockheed-martin, resource-packet] and secondary signals in [Simulation And State, Strings And Text Processing, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 43 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Record Aggregation using Array List, Hash Map; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Special Treatment (special-treatment)
- Core objective: this is primarily a Strings And Text Processing problem (L1 quick-win, score 1/15; legacy 2/4, 15 points) with tags [lockheed-martin, resource-packet, strings] and secondary signals in [Simulation And State, Algebra And Arithmetic, Data Management And Aggregation].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 7 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Synaptic Server (synaptic-server)
- Core objective: this is primarily a Algebra And Arithmetic problem (L2 standard, score 5/15; legacy 4/4, 70 points) with tags [lockheed-martin, machine-learning, resource-packet] and secondary signals in [Machine Learning And Classification, Simulation And State, Strings And Text Processing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 17 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Take Me Out to the State Machine (take-me-out-to-the-state-machine)
- Core objective: this is primarily a Sports And Game Logic problem (L4 hard, score 12/15; legacy 4/4, 130 points) with tags [resource-packet, sports] and secondary signals in [Simulation And State, Data Management And Aggregation, Dates And Time].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 69 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Record Aggregation, State Machine Simulation using Array List, Hash Map, State Variables; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Incorrect state transition order causing subtle coordinate/state bugs.
- Edge-case checklist: Direction/state update order (turn vs move) correctness; Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### The Daily Grind (the-daily-grind)
- Core objective: this is primarily a Dates And Time problem (L3 tricky, score 7/15; legacy 4/4, 110 points) with tags [dates-times, lockheed-martin] and secondary signals in [Algebra And Arithmetic, Sorting And Ordering, Cryptography And Encoding].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 7 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Binary Bit Logic, Date Time Arithmetic, Sorting Ordering using Array List, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~52 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Wrong tie-break ordering relative to problem statement rules; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Cross-boundary transitions (day/month/year rollover); Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### The Good Ship Input (the-good-ship-input)
- Core objective: this is primarily a Arrays And Indexing problem (L4 hard, score 12/15; legacy 2/4, 10 points) with tags [arrays, lockheed-martin, resource-packet] and secondary signals in [Data Management And Aggregation, Sorting And Ordering, Dates And Time].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 21 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Sorting Ordering using Array List, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~19 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Wrong tie-break ordering relative to problem statement rules.
- Edge-case checklist: Duplicate entries or repeated values; Cross-boundary transitions (day/month/year rollover); Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### This Is Rocket Science (this-is-rocket-science)
- Core objective: this is primarily a Algebra And Arithmetic problem (L4 hard, score 11/15; legacy 4/4, 75 points) with tags [algebra, lockheed-martin] and secondary signals in [Simulation And State, Sorting And Ordering, Geometry And Trigonometry].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 23 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Grid Simulation, Sorting Ordering using Array List, Sorted Array, State Variables; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Incorrect state transition order causing subtle coordinate/state bugs.
- Edge-case checklist: Zero-value handling; Negative numbers/sign handling; Direction/state update order (turn vs move) correctness.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Tricky Timecards (tricky-timecards)
- Core objective: this is primarily a Dates And Time problem (L4 hard, score 10/15; legacy 2/4, 20 points) with tags [dates-times, lockheed-martin] and secondary signals in [Algebra And Arithmetic, Strings And Text Processing, Simulation And State].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 11 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Number Theory using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~19 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Tie-breaking rules; Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Trust, But Verify (trust-but-verify)
- Core objective: this is primarily a Cryptography And Encoding problem (L4 hard, score 12/15; legacy 4/4, 80 points) with tags [cryptography, lockheed-martin] and secondary signals in [Strings And Text Processing, Algebra And Arithmetic, Arrays And Indexing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 12 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Binary Bit Logic, Date Time Arithmetic, Encoding Decoding, Number Theory, Record Aggregation using Array List, Hash Map; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Zero-value handling; Tie-breaking rules; Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### What To Do? (what-to-do)
- Core objective: this is primarily a Sorting And Ordering problem (L3 tricky, score 7/15; legacy 3/4, 55 points) with tags [lockheed-martin, sorting] and secondary signals in [Strings And Text Processing, Algebra And Arithmetic, Data Management And Aggregation].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 22 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Sorting Ordering using Array List, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Wrong tie-break ordering relative to problem statement rules.
- Edge-case checklist: Tie-breaking rules; Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### You Can Depend On Me (you-can-depend-on-me)
- Core objective: this is primarily a Data Management And Aggregation problem (L3 tricky, score 9/15; legacy 3/4, 60 points) with tags [data-management, lockheed-martin] and secondary signals in [Strings And Text Processing, Simulation And State, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 19 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Tie-breaking rules; Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

### 2023

#### A Matter of 0's and 1's (a-matter-of-0s-and-1s)
- Core objective: this is primarily a Sports And Game Logic problem (L4 hard, score 11/15; legacy 4/4, 85 points) with tags [machine-learning, sports] and secondary signals in [Machine Learning And Classification, Strings And Text Processing, Simulation And State].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 17 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Binary Bit Logic, Grid Simulation, State Machine Simulation using Array List, State Variables; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Incorrect state transition order causing subtle coordinate/state bugs.
- Edge-case checklist: Empty input or empty strings; Direction/state update order (turn vs move) correctness.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### ADFGVX (adfgvx)
- Core objective: this is primarily a Cryptography And Encoding problem (L4 hard, score 11/15; legacy 4/4, 90 points) with tags [cryptography] and secondary signals in [Strings And Text Processing, Simulation And State, Data Management And Aggregation].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 35 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Encoding Decoding, Record Aggregation using Array List, Hash Map; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Duplicate entries or repeated values; Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Are We On Budget? (are-we-on-budget)
- Core objective: this is primarily a Algebra And Arithmetic problem (L2 standard, score 6/15; legacy 3/4, 35 points) with tags [lockheed-martin, money] and secondary signals in [Dates And Time, Arrays And Indexing, Sorting And Ordering].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 18 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Record Aggregation using Array List, Hash Map; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Zero-value handling.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Counting Cards (counting-cards)
- Core objective: this is primarily a Sports And Game Logic problem (L2 standard, score 6/15; legacy 3/4, 40 points) with tags [sports] and secondary signals in [Strings And Text Processing, Algebra And Arithmetic, Sorting And Ordering].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 17 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Sorting Ordering using Array List, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Wrong tie-break ordering relative to problem statement rules.
- Edge-case checklist: Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Data Forest (data-forest)
- Core objective: this is primarily a Strings And Text Processing problem (L4 hard, score 10/15; legacy 3/4, 45 points) with tags [data-management, recursion, sorting, strings] and secondary signals in [Sorting And Ordering, Recursion And Backtracking, Data Management And Aggregation].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 8 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Binary Bit Logic, Graph Search, Recursion Backtracking, Sorting Ordering using Array List, Graph Adjacency List, Queue Or Stack, Recursion Stack, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(V+E) traversal per test case, with linear memory in graph size. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Wrong tie-break ordering relative to problem statement rules; Infinite loops or repeated work due to missing visited/stop guards.
- Edge-case checklist: Stable tie handling in sorted output; Termination conditions and visited-state management.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Detecting Multipaction (detecting-multipaction)
- Core objective: this is primarily a Arrays And Indexing problem (L2 standard, score 6/15; legacy 2/4, 15 points) with tags [arrays, lockheed-martin, logic] and secondary signals in [Simulation And State, Algebra And Arithmetic, Strings And Text Processing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 14 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Frequency Counting using Array List, Hash Map; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~19 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Ellipses... (ellipses)
- Core objective: this is primarily a Algebra And Arithmetic problem (L4 hard, score 11/15; legacy 2/4, 30 points) with tags [algebra, lockheed-martin] and secondary signals in [Geometry And Trigonometry, Simulation And State, Dates And Time].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 21 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Graph Search using Array List, Graph Adjacency List, Queue Or Stack; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(V+E) traversal per test case, with linear memory in graph size. Estimated solve window is ~22 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Cross-boundary transitions (day/month/year rollover); Termination conditions and visited-state management.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Fill in the Blanks (fill-in-the-blanks)
- Core objective: this is primarily a Strings And Text Processing problem (L3 tricky, score 7/15; legacy 3/4, 50 points) with tags [data-management, lockheed-martin, strings] and secondary signals in [Data Management And Aggregation, Algebra And Arithmetic, Simulation And State].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 29 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Finding Nimo (finding-nimo)
- Core objective: this is primarily a Strings And Text Processing problem (L1 quick-win, score 1/15; legacy 2/4, 5 points) with tags [strings] and secondary signals in [Simulation And State, Algebra And Arithmetic, Data Management And Aggregation].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 7 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Flight Finder (flight-finder)
- Core objective: this is primarily a Dates And Time problem (L3 tricky, score 9/15; legacy 4/4, 100 points) with tags [lockheed-martin, machine-learning] and secondary signals in [Machine Learning And Classification, Algebra And Arithmetic, Sorting And Ordering].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 41 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Grid Simulation using Array List, State Variables; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Incorrect state transition order causing subtle coordinate/state bugs.
- Edge-case checklist: Zero-value handling; Direction/state update order (turn vs move) correctness; Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Hijacked! (hijacked)
- Core objective: this is primarily a Strings And Text Processing problem (L2 standard, score 4/15; legacy 3/4, 55 points) with tags [lockheed-martin, resource-packet, strings] and secondary signals in [Data Management And Aggregation, Cryptography And Encoding, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 12 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Tie-breaking rules.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Illegal Input (illegal-input)
- Core objective: this is primarily a Strings And Text Processing problem (L2 standard, score 5/15; legacy 2/4, 5 points) with tags [lockheed-martin, resource-packet, strings] and secondary signals in [Simulation And State, Algebra And Arithmetic, Data Management And Aggregation].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 8 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Record Aggregation using Array List, Hash Map; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Incoming! (incoming)
- Core objective: this is primarily a Algebra And Arithmetic problem (L2 standard, score 5/15; legacy 4/4, 80 points) with tags [machine-learning, resource-packet] and secondary signals in [Arrays And Indexing, Machine Learning And Classification, Simulation And State].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 10 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~52 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Zero-value handling; Tie-breaking rules.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Lost in the Mail (lost-in-the-mail)
- Core objective: this is primarily a Cryptography And Encoding problem (L3 tricky, score 7/15; legacy 4/4, 100 points) with tags [binary, data-management, lockheed-martin] and secondary signals in [Data Management And Aggregation, Strings And Text Processing, Sorting And Ordering].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 15 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Binary Bit Logic, Encoding Decoding, Record Aggregation, Sorting Ordering using Array List, Hash Map, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Wrong tie-break ordering relative to problem statement rules.
- Edge-case checklist: Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Make a Budget (make-a-budget)
- Core objective: this is primarily a Algebra And Arithmetic problem (L3 tricky, score 7/15; legacy 2/4, 20 points) with tags [data-management, money] and secondary signals in [Data Management And Aggregation, Strings And Text Processing, Simulation And State].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 35 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Record Aggregation using Array List, Hash Map; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~19 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Negative numbers/sign handling.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Maxwell's Demon (maxwells-demon)
- Core objective: this is primarily a Algebra And Arithmetic problem (L4 hard, score 10/15; legacy 4/4, 110 points) with tags [algebra] and secondary signals in [Simulation And State, Strings And Text Processing, Dates And Time].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 23 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Negative numbers/sign handling; Tie-breaking rules; Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Modem Mania (modem-mania)
- Core objective: this is primarily a Sorting And Ordering problem (L4 hard, score 12/15; legacy 3/4, 60 points) with tags [data-management, lockheed-martin, resource-packet, sorting] and secondary signals in [Data Management And Aggregation, Dates And Time, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 17 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Sorting Ordering using Array List, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Wrong tie-break ordering relative to problem statement rules.
- Edge-case checklist: Tie-breaking rules; Cross-boundary transitions (day/month/year rollover); Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Pennies Add Up (pennies-add-up)
- Core objective: this is primarily a Strings And Text Processing problem (L3 tricky, score 9/15; legacy 2/4, 25 points) with tags [arrays, strings] and secondary signals in [Arrays And Indexing, Algebra And Arithmetic, Sorting And Ordering].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 18 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~19 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Wrap-around behavior; Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Round It Out (round-it-out)
- Core objective: this is primarily a Algebra And Arithmetic problem (L2 standard, score 6/15; legacy 3/4, 65 points) with tags [algebra, resource-packet] and secondary signals in [Strings And Text Processing, Cryptography And Encoding, Arrays And Indexing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 21 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Number Theory using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Zero-value handling.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Ship's Health Summary (ships-health-summary)
- Core objective: this is primarily a Algebra And Arithmetic problem (L2 standard, score 6/15; legacy 2/4, 25 points) with tags [algebra, lockheed-martin, resource-packet] and secondary signals in [Data Management And Aggregation, Sorting And Ordering, Dates And Time].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 21 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Record Aggregation using Array List, Hash Map; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~19 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### The Bottom Line (the-bottom-line)
- Core objective: this is primarily a Simulation And State problem (L1 quick-win, score 2/15; legacy 2/4, 10 points) with tags [logic] and secondary signals in [Algebra And Arithmetic, Strings And Text Processing, Data Management And Aggregation].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 9 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Time Is in Your Hands (time-is-in-your-hands)
- Core objective: this is primarily a Dates And Time problem (L3 tricky, score 9/15; legacy 4/4, 130 points) with tags [dates-times, lockheed-martin, resource-packet] and secondary signals in [Algebra And Arithmetic, Data Management And Aggregation, Strings And Text Processing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 13 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Grid Simulation, Record Aggregation using Array List, Hash Map, State Variables; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Incorrect state transition order causing subtle coordinate/state bugs.
- Edge-case checklist: Direction/state update order (turn vs move) correctness; Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Time Troubles (time-troubles)
- Core objective: this is primarily a Dates And Time problem (L3 tricky, score 8/15; legacy 3/4, 70 points) with tags [dates-times, lockheed-martin] and secondary signals in [Algebra And Arithmetic, Data Management And Aggregation, Sorting And Ordering].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 15 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Grid Simulation using Array List, State Variables; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Incorrect state transition order causing subtle coordinate/state bugs.
- Edge-case checklist: Direction/state update order (turn vs move) correctness; Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Turing Interpreter (turing-interpreter)
- Core objective: this is primarily a Simulation And State problem (L4 hard, score 11/15; legacy 3/4, 75 points) with tags [logic, machine-learning] and secondary signals in [Machine Learning And Classification, Dates And Time, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 27 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Record Aggregation using Array List, Hash Map; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Zero-value handling; Negative numbers/sign handling; Wrap-around behavior.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Who's Your Supervisor? (whos-your-supervisor)
- Core objective: this is primarily a Sorting And Ordering problem (L3 tricky, score 7/15; legacy 3/4, 75 points) with tags [data-management, lockheed-martin, resource-packet, sorting] and secondary signals in [Data Management And Aggregation, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 24 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Record Aggregation, Sorting Ordering using Array List, Hash Map, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Wrong tie-break ordering relative to problem statement rules.
- Edge-case checklist: Zero-value handling; Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

### 2024

#### Air Terminator Control (air-terminator-control)
- Core objective: this is primarily a Dates And Time problem (L3 tricky, score 8/15; legacy 4/4, 75 points) with tags [dates-times, lockheed-martin, machine-learning] and secondary signals in [Machine Learning And Classification, Data Management And Aggregation, Strings And Text Processing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 52 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Breaking the Unbreakable (breaking-the-unbreakable)
- Core objective: this is primarily a Cryptography And Encoding problem (L4 hard, score 10/15; legacy 4/4, 80 points) with tags [cryptography, resource-packet] and secondary signals in [Strings And Text Processing, Simulation And State, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 28 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Encoding Decoding, Frequency Counting, Number Theory using Array List, Hash Map; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Collision Flare Gun (collision-flare-gun)
- Core objective: this is primarily a Algebra And Arithmetic problem (L4 hard, score 10/15; legacy 2/4, 5 points) with tags [algebra, lockheed-martin] and secondary signals in [Simulation And State, Cryptography And Encoding, Dates And Time].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 13 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Binary Bit Logic, Date Time Arithmetic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~19 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Zero-value handling; Tie-breaking rules; Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Count Your ABCs (count-your-abcs)
- Core objective: this is primarily a Strings And Text Processing problem (L1 quick-win, score 2/15; legacy 2/4, 10 points) with tags [strings] and secondary signals in [Algebra And Arithmetic, Sorting And Ordering, Cryptography And Encoding].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 8 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~19 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Countdown (countdown)
- Core objective: this is primarily a Dates And Time problem (L3 tricky, score 7/15; legacy 3/4, 35 points) with tags [dates-times, resource-packet] and secondary signals in [Strings And Text Processing, Algebra And Arithmetic, Geometry And Trigonometry].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 10 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~31 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Zero-value handling; Tie-breaking rules; Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Helicopter Rescue (helicopter-rescue)
- Core objective: this is primarily a Sorting And Ordering problem (L3 tricky, score 9/15; legacy 4/4, 85 points) with tags [lockheed-martin, logic, machine-learning, resource-packet] and secondary signals in [Simulation And State, Machine Learning And Classification, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 15 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Grid Simulation, Sorting Ordering using Array List, Sorted Array, State Variables; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Incorrect state transition order causing subtle coordinate/state bugs.
- Edge-case checklist: Tie-breaking rules; Direction/state update order (turn vs move) correctness; Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Highlight of My Day (highlight-of-my-day)
- Core objective: this is primarily a Algebra And Arithmetic problem (L3 tricky, score 8/15; legacy 4/4, 90 points) with tags [algebra, arrays, lockheed-martin] and secondary signals in [Arrays And Indexing, Dates And Time, Sorting And Ordering].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 38 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Income Tax (income-tax)
- Core objective: this is primarily a Algebra And Arithmetic problem (L2 standard, score 6/15; legacy 2/4, 15 points) with tags [logic, money, resource-packet] and secondary signals in [Simulation And State, Data Management And Aggregation, Dates And Time].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 10 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Record Aggregation using Array List, Hash Map; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~19 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Pathfinder (pathfinder)
- Core objective: this is primarily a Recursion And Backtracking problem (L4 hard, score 10/15; legacy 4/4, 130 points) with tags [lockheed-martin, mazes] and secondary signals in [Simulation And State, Cryptography And Encoding, Strings And Text Processing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 12 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Binary Bit Logic, Graph Search, Recursion Backtracking using Array List, Graph Adjacency List, Queue Or Stack, Recursion Stack; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(V+E) traversal per test case, with linear memory in graph size. Estimated solve window is ~61 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Infinite loops or repeated work due to missing visited/stop guards.
- Edge-case checklist: Termination conditions and visited-state management.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Roll for Initiative (roll-for-initiative)
- Core objective: this is primarily a Sorting And Ordering problem (L4 hard, score 10/15; legacy 3/4, 45 points) with tags [arrays, sorting, sports] and secondary signals in [Sports And Game Logic, Arrays And Indexing, Machine Learning And Classification].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 21 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Sorting Ordering using Array List, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Wrong tie-break ordering relative to problem statement rules.
- Edge-case checklist: Tie-breaking rules; Cross-boundary transitions (day/month/year rollover); Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Safety Perimeters (safety-perimeters)
- Core objective: this is primarily a Algebra And Arithmetic problem (L2 standard, score 4/15; legacy 2/4, 20 points) with tags [algebra, lockheed-martin, logic] and secondary signals in [Simulation And State, Sorting And Ordering, Geometry And Trigonometry].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 23 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~19 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Searching for a Sign (searching-for-a-sign)
- Core objective: this is primarily a Strings And Text Processing problem (L3 tricky, score 9/15; legacy 3/4, 50 points) with tags [lockheed-martin, strings] and secondary signals in [Algebra And Arithmetic, Sorting And Ordering, Cryptography And Encoding].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 15 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Case sensitivity and normalization; Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Seeing Red and Black (seeing-red-and-black)
- Core objective: this is primarily a Simulation And State problem (L4 hard, score 12/15; legacy 4/4, 100 points) with tags [data-management, lockheed-martin, resource-packet] and secondary signals in [Data Management And Aggregation, Strings And Text Processing, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 29 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Binary Bit Logic, Graph Search using Array List, Graph Adjacency List, Queue Or Stack; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(V+E) traversal per test case, with linear memory in graph size. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Infinite loops or repeated work due to missing visited/stop guards.
- Edge-case checklist: Duplicate entries or repeated values; Termination conditions and visited-state management.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Set the Stage (set-the-stage)
- Core objective: this is primarily a Simulation And State problem (L3 tricky, score 7/15; legacy 3/4, 55 points) with tags [arrays, logic] and secondary signals in [Arrays And Indexing, Algebra And Arithmetic, Data Management And Aggregation].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 28 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Record Aggregation using Array List, Hash Map; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Zero-value handling; Negative numbers/sign handling.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Ship Refueling (ship-refueling)
- Core objective: this is primarily a Sorting And Ordering problem (L5 brutal, score 14/15; legacy 4/4, 100 points) with tags [data-management, recursion, sorting] and secondary signals in [Data Management And Aggregation, Recursion And Backtracking, Dates And Time].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 30 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Grid Simulation, Recursion Backtracking, Sorting Ordering using Array List, Recursion Stack, Sorted Array, State Variables; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Incorrect state transition order causing subtle coordinate/state bugs.
- Edge-case checklist: Direction/state update order (turn vs move) correctness; Cross-boundary transitions (day/month/year rollover); Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: high, confidence: 0.99).

#### Sierpinski's Triangle (sierpinskis-triangle)
- Core objective: this is primarily a Recursion And Backtracking problem (L4 hard, score 10/15; legacy 2/4, 5 points) with tags [recursion] and secondary signals in [Algebra And Arithmetic, Geometry And Trigonometry, Simulation And State].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 9 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Recursion Backtracking using Array List, Recursion Stack; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Use pruning/memoization where possible; naive recursion can blow up quickly. Estimated solve window is ~18 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Infinite loops or repeated work due to missing visited/stop guards.
- Edge-case checklist: Zero-value handling; Negative numbers/sign handling; Tie-breaking rules.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Space Scores (space-scores)
- Core objective: this is primarily a Sports And Game Logic problem (L2 standard, score 5/15; legacy 2/4, 25 points) with tags [sports] and secondary signals in [Strings And Text Processing, Algebra And Arithmetic, Sorting And Ordering].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 9 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Frequency Counting using Array List, Hash Map; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~19 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Zero-value handling.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Spectral Identification (spectral-identification)
- Core objective: this is primarily a Machine Learning And Classification problem (L2 standard, score 4/15; legacy 4/4, 70 points) with tags [lockheed-martin, logic, machine-learning] and secondary signals in [Simulation And State, Data Management And Aggregation, Sorting And Ordering].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 8 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Record Aggregation, Sorting Ordering using Array List, Hash Map, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~52 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Wrong tie-break ordering relative to problem statement rules.
- Edge-case checklist: Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Stay Away From Me (stay-away-from-me)
- Core objective: this is primarily a Algebra And Arithmetic problem (L3 tricky, score 8/15; legacy 4/4, 75 points) with tags [algebra] and secondary signals in [Cryptography And Encoding, Geometry And Trigonometry].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 9 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Binary Bit Logic, Graph Search using Array List, Graph Adjacency List, Queue Or Stack; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(V+E) traversal per test case, with linear memory in graph size. Estimated solve window is ~52 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Infinite loops or repeated work due to missing visited/stop guards.
- Edge-case checklist: Zero-value handling; Termination conditions and visited-state management.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Suit Up for Space (suit-up-for-space)
- Core objective: this is primarily a Algebra And Arithmetic problem (L3 tricky, score 9/15; legacy 3/4, 60 points) with tags [algebra, lockheed-martin] and secondary signals in [Simulation And State, Dates And Time, Arrays And Indexing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 26 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Zero-value handling; Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### SWAP-C Trade Study (swap-c-trade-study)
- Core objective: this is primarily a Sorting And Ordering problem (L2 standard, score 6/15; legacy 2/4, 25 points) with tags [sorting] and secondary signals in [Algebra And Arithmetic, Sports And Game Logic, Cryptography And Encoding].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 25 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Sorting Ordering using Array List, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~19 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Wrong tie-break ordering relative to problem statement rules.
- Edge-case checklist: Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### The Proper Address (the-proper-address)
- Core objective: this is primarily a Strings And Text Processing problem (L2 standard, score 4/15; legacy 2/4, 30 points) with tags [arrays, lockheed-martin, resource-packet, strings] and secondary signals in [Arrays And Indexing, Dates And Time, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 12 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~19 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Tracking Effort (tracking-effort)
- Core objective: this is primarily a Dates And Time problem (L4 hard, score 12/15; legacy 3/4, 65 points) with tags [data-management, dates-times, lockheed-martin] and secondary signals in [Data Management And Aggregation, Algebra And Arithmetic, Strings And Text Processing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 33 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Record Aggregation using Array List, Hash Map; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Zero-value handling; Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Website Layout (website-layout)
- Core objective: this is primarily a Data Management And Aggregation problem (L4 hard, score 10/15; legacy 4/4, 110 points) with tags [data-management, lockheed-martin, resource-packet] and secondary signals in [Arrays And Indexing, Simulation And State, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 21 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Graph Search using Array List, Graph Adjacency List, Queue Or Stack; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(V+E) traversal per test case, with linear memory in graph size. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Infinite loops or repeated work due to missing visited/stop guards.
- Edge-case checklist: Negative numbers/sign handling; Termination conditions and visited-state management.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Which is Larger (which-is-larger)
- Core objective: this is primarily a Sorting And Ordering problem (L2 standard, score 5/15; legacy 3/4, 40 points) with tags [sorting, strings] and secondary signals in [Strings And Text Processing, Algebra And Arithmetic, Arrays And Indexing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 9 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Sorting Ordering using Array List, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~31 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Wrong tie-break ordering relative to problem statement rules.
- Edge-case checklist: Negative numbers/sign handling; Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

### 2025

#### AI Robot (ai-robot)
- Core objective: this is primarily a Simulation And State problem (L3 tricky, score 7/15; legacy 2/4, 25 points) with tags [lockheed-martin, logic] and secondary signals in [Strings And Text Processing, Algebra And Arithmetic, Sorting And Ordering].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 14 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Grid Simulation using Array List, State Variables; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~19 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Incorrect state transition order causing subtle coordinate/state bugs.
- Edge-case checklist: Direction/state update order (turn vs move) correctness.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Batch It Up (batch-it-up)
- Core objective: this is primarily a Data Management And Aggregation problem (L3 tricky, score 8/15; legacy 4/4, 75 points) with tags [data-management, lockheed-martin, resource-packet, strings] and secondary signals in [Strings And Text Processing, Cryptography And Encoding, Arrays And Indexing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 28 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Binary Bit Logic, Record Aggregation using Array List, Hash Map; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Empty input or empty strings; Tie-breaking rules.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Build-A-Title (build-a-title)
- Core objective: this is primarily a Strings And Text Processing problem (L3 tricky, score 9/15; legacy 4/4, 80 points) with tags [machine-learning, recursion, strings] and secondary signals in [Recursion And Backtracking, Machine Learning And Classification, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 15 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Recursion Backtracking using Array List, Recursion Stack; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Use pruning/memoization where possible; naive recursion can blow up quickly. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Infinite loops or repeated work due to missing visited/stop guards.
- Edge-case checklist: Termination conditions and visited-state management.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### CDRL Delivery Date (cdrl-delivery-date)
- Core objective: this is primarily a Dates And Time problem (L4 hard, score 10/15; legacy 4/4, 85 points) with tags [dates-times, lockheed-martin] and secondary signals in [Strings And Text Processing, Algebra And Arithmetic, Sorting And Ordering].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 18 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Cipher Clash (cipher-clash)
- Core objective: this is primarily a Strings And Text Processing problem (L4 hard, score 10/15; legacy 3/4, 45 points) with tags [arrays, lockheed-martin, resource-packet, strings] and secondary signals in [Arrays And Indexing, Cryptography And Encoding, Simulation And State].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 19 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Encoding Decoding, Frequency Counting using Array List, Hash Map; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Wrap-around behavior; Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Color Coding (color-coding)
- Core objective: this is primarily a Strings And Text Processing problem (L1 quick-win, score 2/15; legacy 2/4, 5 points) with tags [resource-packet, strings] and secondary signals in [Cryptography And Encoding, Simulation And State, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 9 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Coloring the Planet (coloring-the-planet)
- Core objective: this is primarily a Algebra And Arithmetic problem (L3 tricky, score 8/15; legacy 3/4, 50 points) with tags [algebra] and secondary signals in [Simulation And State, Sorting And Ordering, Arrays And Indexing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 30 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Sorting Ordering using Array List, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Wrong tie-break ordering relative to problem statement rules.
- Edge-case checklist: Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Deep Space Messages (deep-space-messages)
- Core objective: this is primarily a Cryptography And Encoding problem (L1 quick-win, score 3/15; legacy 2/4, 5 points) with tags [cryptography, resource-packet] and secondary signals in [Strings And Text Processing, Simulation And State, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 8 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Encoding Decoding using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Did We Calculate Correctly (did-we-calculate-correctly)
- Core objective: this is primarily a Algebra And Arithmetic problem (L3 tricky, score 7/15; legacy 4/4, 90 points) with tags [algebra] and secondary signals in [Sorting And Ordering, Strings And Text Processing, Arrays And Indexing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 13 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Sorting Ordering using Array List, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Wrong tie-break ordering relative to problem statement rules.
- Edge-case checklist: Zero-value handling; Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Flex Time (flex-time)
- Core objective: this is primarily a Dates And Time problem (L3 tricky, score 9/15; legacy 2/4, 25 points) with tags [lockheed-martin] and secondary signals in [Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 19 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~19 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Negative numbers/sign handling; Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Going in Circles (going-in-circles)
- Core objective: this is primarily a Data Management And Aggregation problem (L3 tricky, score 9/15; legacy 3/4, 55 points) with tags [arrays, data-management, lockheed-martin] and secondary signals in [Arrays And Indexing, Simulation And State, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 30 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Record Aggregation using Array List, Hash Map; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Negative numbers/sign handling; Empty input or empty strings; Wrap-around behavior.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Just One Thing (just-one-thing)
- Core objective: this is primarily a Arrays And Indexing problem (L4 hard, score 10/15; legacy 4/4, 100 points) with tags [arrays, lockheed-martin, machine-learning] and secondary signals in [Strings And Text Processing, Machine Learning And Classification, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 26 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Record Aggregation using Array List, Hash Map; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Wrap-around behavior; Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Keeping Cool (keeping-cool)
- Core objective: this is primarily a Simulation And State problem (L2 standard, score 4/15; legacy 2/4, 30 points) with tags [lockheed-martin, logic] and secondary signals in [Strings And Text Processing, Algebra And Arithmetic, Arrays And Indexing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 21 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~19 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Lost in Translation (lost-in-translation)
- Core objective: this is primarily a Strings And Text Processing problem (L1 quick-win, score 2/15; legacy 2/4, 10 points) with tags [cryptography, strings] and secondary signals in [Cryptography And Encoding, Simulation And State, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 7 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Encoding Decoding using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Mainframe Word Length (mainframe-word-length)
- Core objective: this is primarily a Cryptography And Encoding problem (L3 tricky, score 8/15; legacy 2/4, 35 points) with tags [binary] and secondary signals in [Dates And Time, Strings And Text Processing, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 15 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Binary Bit Logic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~19 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Negative numbers/sign handling; Tie-breaking rules.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Number War (number-war)
- Core objective: this is primarily a Simulation And State problem (L2 standard, score 5/15; legacy 2/4, 15 points) with tags [logic, resource-packet, sorting] and secondary signals in [Sorting And Ordering, Algebra And Arithmetic, Arrays And Indexing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 11 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Binary Bit Logic, Sorting Ordering using Array List, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Wrong tie-break ordering relative to problem statement rules.
- Edge-case checklist: Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Permissions Check (permissions-check)
- Core objective: this is primarily a Strings And Text Processing problem (L3 tricky, score 7/15; legacy 3/4, 60 points) with tags [lockheed-martin, resource-packet, strings] and secondary signals in [Recursion And Backtracking, Simulation And State, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 30 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Piece by Piece (piece-by-piece)
- Core objective: this is primarily a Data Management And Aggregation problem (L4 hard, score 10/15; legacy 4/4, 100 points) with tags [data-management, lockheed-martin] and secondary signals in [Strings And Text Processing, Arrays And Indexing, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 39 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Binary Bit Logic, Graph Search, Record Aggregation using Array List, Graph Adjacency List, Hash Map, Queue Or Stack; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(V+E) traversal per test case, with linear memory in graph size. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Infinite loops or repeated work due to missing visited/stop guards.
- Edge-case checklist: Termination conditions and visited-state management.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Prime Phone Numbers (prime-phone-numbers)
- Core objective: this is primarily a Strings And Text Processing problem (L1 quick-win, score 3/15; legacy 2/4, 20 points) with tags [resource-packet] and secondary signals in [Algebra And Arithmetic, Arrays And Indexing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 8 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Number Theory using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Tie-breaking rules.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Reciprocal Repetition (reciprocal-repetition)
- Core objective: this is primarily a Algebra And Arithmetic problem (L1 quick-win, score 3/15; legacy 3/4, 40 points) with tags [algebra] and secondary signals in [Cryptography And Encoding].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 9 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Binary Bit Logic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~31 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Zero-value handling.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Test Coverage (test-coverage)
- Core objective: this is primarily a Data Management And Aggregation problem (L3 tricky, score 9/15; legacy 3/4, 65 points) with tags [data-management, lockheed-martin] and secondary signals in [Sorting And Ordering, Simulation And State, Arrays And Indexing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 24 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Record Aggregation, Sorting Ordering using Array List, Hash Map, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Wrong tie-break ordering relative to problem statement rules.
- Edge-case checklist: Zero-value handling; Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Timecard Helper (timecard-helper)
- Core objective: this is primarily a Data Management And Aggregation problem (L3 tricky, score 7/15; legacy 3/4, 70 points) with tags [data-management, lockheed-martin, resource-packet] and secondary signals in [Dates And Time, Algebra And Arithmetic, Strings And Text Processing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 48 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Voynich Manuscript (voynich-manuscript)
- Core objective: this is primarily a Algebra And Arithmetic problem (L3 tricky, score 7/15; legacy 4/4, 110 points) with tags [algebra, cryptography, machine-learning, resource-packet] and secondary signals in [Cryptography And Encoding, Machine Learning And Classification, Strings And Text Processing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 16 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Encoding Decoding, Frequency Counting, Sorting Ordering using Array List, Hash Map, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Wrong tie-break ordering relative to problem statement rules.
- Edge-case checklist: Zero-value handling; Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

#### Word Search (word-search)
- Core objective: this is primarily a Strings And Text Processing problem (L4 hard, score 12/15; legacy 4/4, 130 points) with tags [mazes, sports, strings] and secondary signals in [Recursion And Backtracking, Sports And Game Logic, Simulation And State].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 20 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Graph Search, Grid Simulation using Array List, Graph Adjacency List, Queue Or Stack, State Variables; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(V+E) traversal per test case, with linear memory in graph size. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Incorrect state transition order causing subtle coordinate/state bugs.
- Edge-case checklist: Duplicate entries or repeated values; Direction/state update order (turn vs move) correctness; Termination conditions and visited-state management.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

#### Workflow Tracking (workflow-tracking)
- Core objective: this is primarily a Simulation And State problem (L4 hard, score 10/15; legacy 3/4, 75 points) with tags [data-management, lockheed-martin, logic, resource-packet] and secondary signals in [Data Management And Aggregation, Strings And Text Processing, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 11 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement State Machine Simulation using Array List, State Variables; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~39 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Incorrect state transition order causing subtle coordinate/state bugs.
- Edge-case checklist: Direction/state update order (turn vs move) correctness.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).
