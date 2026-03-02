# 2021 - The Last Place You Look (the-last-place-you-look)

- Problem ID: 189
- Legacy difficulty: 4
- Modeled difficulty: L4 hard (score 10/15, raw 10, P3/D1/A1/S3/E2)
- Points: 140
- Extraction: pdftotext (quality 94.28)

- Core objective: this is primarily a Cryptography And Encoding problem (L4 hard, score 10/15; legacy 4/4, 140 points) with tags [resource-packet] and secondary signals in [Geometry And Trigonometry, Simulation And State, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 21 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Grid Simulation, Sorting Ordering using Array List, Sorted Array, State Variables; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Incorrect state transition order causing subtle coordinate/state bugs.
- Edge-case checklist: Direction/state update order (turn vs move) correctness; Cross-boundary transitions (day/month/year rollover); Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: actuality, a receiver needs signals from at least four different satellites to pinpoint its own location.
