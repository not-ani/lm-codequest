# 2016 - Who's the Valedictorian? (whos-the-valedictorian)

- Problem ID: 130
- Legacy difficulty: 2
- Modeled difficulty: L4 hard (score 10/15, raw 10, P3/D2/A1/S3/E1)
- Points: 25
- Extraction: ocr_tesseract (quality 89.33)

- Core objective: this is primarily a Sorting And Ordering problem (L4 hard, score 10/15; legacy 2/4, 25 points) with tags [sorting] and secondary signals in [Algebra And Arithmetic, Data Management And Aggregation, Dates And Time].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 29 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Grid Simulation, Record Aggregation, Sorting Ordering using Array List, Hash Map, Sorted Array, State Variables; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~19 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Incorrect state transition order causing subtle coordinate/state bugs.
- Edge-case checklist: Direction/state update order (turn vs move) correctness; Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: Multiple test cases indicate linear-per-case runtime expectations.
