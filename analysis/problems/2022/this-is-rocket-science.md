# 2022 - This Is Rocket Science (this-is-rocket-science)

- Problem ID: 249
- Legacy difficulty: 4
- Modeled difficulty: L4 hard (score 11/15, raw 11, P3/D1/A1/S3/E3)
- Points: 75
- Extraction: pdftotext (quality 94.84)

- Core objective: this is primarily a Algebra And Arithmetic problem (L4 hard, score 11/15; legacy 4/4, 75 points) with tags [algebra, lockheed-martin] and secondary signals in [Simulation And State, Sorting And Ordering, Geometry And Trigonometry].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 23 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Grid Simulation, Sorting Ordering using Array List, Sorted Array, State Variables; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Incorrect state transition order causing subtle coordinate/state bugs.
- Edge-case checklist: Zero-value handling; Negative numbers/sign handling; Direction/state update order (turn vs move) correctness.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: Manoeuvering Vehicle - or SL-OMV - can hold up to 6 CubeSats at a time and launch them at the | allow it to move as though on a two-dimensional grid. On each mission, the vehicle will have up to six | o A positive integer less than or equal to 6, S, representing the number of CubeSats on
