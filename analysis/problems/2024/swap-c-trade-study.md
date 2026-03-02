# 2024 - SWAP-C Trade Study (swap-c-trade-study)

- Problem ID: 335
- Legacy difficulty: 2
- Modeled difficulty: L2 standard (score 6/15, raw 6, P3/D1/A1/S1/E0)
- Points: 25
- Extraction: pdftotext (quality 91.11)

- Core objective: this is primarily a Sorting And Ordering problem (L2 standard, score 6/15; legacy 2/4, 25 points) with tags [sorting] and secondary signals in [Algebra And Arithmetic, Sports And Game Logic, Cryptography And Encoding].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 25 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Sorting Ordering using Array List, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~19 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Wrong tie-break ordering relative to problem statement rules.
- Edge-case checklist: Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: only worth replacing the original design if the replacement component scores at least 20% better than | the current component. If no potential replacement is at least 20% better, we should continue using | the current component. Be sure to round values to at least three decimal places before making this
