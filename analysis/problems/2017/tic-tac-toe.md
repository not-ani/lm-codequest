# 2017 - Tic Tac Toe (tic-tac-toe)

- Problem ID: 119
- Legacy difficulty: 4
- Modeled difficulty: L4 hard (score 10/15, raw 10, P2/D2/A1/S2/E3)
- Points: 100
- Extraction: ocr_tesseract (quality 95)

- Core objective: this is primarily a Sports And Game Logic problem (L4 hard, score 10/15; legacy 4/4, 100 points) with tags [machine-learning, sports] and secondary signals in [Algebra And Arithmetic, Machine Learning And Classification, Simulation And State].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 11 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Sorting Ordering, State Machine Simulation using Array List, Sorted Array, State Variables; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~52 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Incorrect state transition order causing subtle coordinate/state bugs; Wrong tie-break ordering relative to problem statement rules.
- Edge-case checklist: Zero-value handling; Empty input or empty strings; Direction/state update order (turn vs move) correctness.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Multi-line structured output; preserve row/line boundaries exactly.
