# 2024 - Helicopter Rescue (helicopter-rescue)

- Problem ID: 353
- Legacy difficulty: 4
- Modeled difficulty: L3 tricky (score 9/15, raw 9, P3/D1/A1/S3/E1)
- Points: 85
- Extraction: pdftotext (quality 91.69)

- Core objective: this is primarily a Sorting And Ordering problem (L3 tricky, score 9/15; legacy 4/4, 85 points) with tags [lockheed-martin, logic, machine-learning, resource-packet] and secondary signals in [Simulation And State, Machine Learning And Classification, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 15 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Grid Simulation, Sorting Ordering using Array List, Sorted Array, State Variables; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Incorrect state transition order causing subtle coordinate/state bugs.
- Edge-case checklist: Tie-breaking rules; Direction/state update order (turn vs move) correctness; Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: the height and width of the map. Both values will be between 1 and 100, inclusive. | o A positive integer less than 30,000, representing the elevation of the cell
