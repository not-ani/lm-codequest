# 2015 - Aerospace Intruders (aerospace-intruders)

- Problem ID: 4
- Legacy difficulty: 3
- Modeled difficulty: L3 tricky (score 9/15, raw 9, P3/D1/A1/S3/E1)
- Points: 25
- Extraction: ocr_tesseract (quality 87)

- Core objective: this is primarily a Sorting And Ordering problem (L3 tricky, score 9/15; legacy 3/4, 25 points) with tags [lockheed-martin, sorting] and secondary signals in [Algebra And Arithmetic, Geometry And Trigonometry, Sports And Game Logic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 29 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Grid Simulation, Sorting Ordering using Array List, Sorted Array, State Variables; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Incorrect state transition order causing subtle coordinate/state bugs.
- Edge-case checklist: Negative numbers/sign handling; Direction/state update order (turn vs move) correctness; Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Multi-line structured output; preserve row/line boundaries exactly.
- Constraint signals: <ShipName>_<Class>:<X>,<Y> | Destroyed Ship: <SHIPNAME> xLoc: <x>
