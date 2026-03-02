# 2021 - Around the Town (around-the-town)

- Problem ID: 167
- Legacy difficulty: 4
- Modeled difficulty: L3 tricky (score 9/15, raw 9, P3/D1/A1/S3/E1)
- Points: 80
- Extraction: pdftotext (quality 94.76)

- Core objective: this is primarily a Sorting And Ordering problem (L3 tricky, score 9/15; legacy 4/4, 80 points) with tags [lockheed-martin, machine-learning] and secondary signals in [Machine Learning And Classification, Simulation And State, Geometry And Trigonometry].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 21 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Grid Simulation, Sorting Ordering using Array List, Sorted Array, State Variables; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Incorrect state transition order causing subtle coordinate/state bugs.
- Edge-case checklist: Zero-value handling; Direction/state update order (turn vs move) correctness; Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: The following formula for determining the straight-line distance between two points will be helpful as
