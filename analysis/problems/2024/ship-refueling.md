# 2024 - Ship Refueling (ship-refueling)

- Problem ID: 352
- Legacy difficulty: 4
- Modeled difficulty: L5 brutal (score 14/15, raw 14, P3/D2/A3/S3/E3)
- Points: 100
- Extraction: ocr_tesseract (quality 95)

- Core objective: this is primarily a Sorting And Ordering problem (L5 brutal, score 14/15; legacy 4/4, 100 points) with tags [data-management, recursion, sorting] and secondary signals in [Data Management And Aggregation, Recursion And Backtracking, Dates And Time].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 30 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Grid Simulation, Recursion Backtracking, Sorting Ordering using Array List, Recursion Stack, Sorted Array, State Variables; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Incorrect state transition order causing subtle coordinate/state bugs.
- Edge-case checklist: Direction/state update order (turn vs move) correctness; Cross-boundary transitions (day/month/year rollover); Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: high, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: itself adrift and in a great deal of trouble, f rea a ee Gye J >
