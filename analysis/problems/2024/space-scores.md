# 2024 - Space Scores (space-scores)

- Problem ID: 334
- Legacy difficulty: 2
- Modeled difficulty: L2 standard (score 5/15, raw 5, P3/D1/A1/S0/E0)
- Points: 25
- Extraction: pdftotext (quality 78.64)

- Core objective: this is primarily a Sports And Game Logic problem (L2 standard, score 5/15; legacy 2/4, 25 points) with tags [sports] and secondary signals in [Strings And Text Processing, Algebra And Arithmetic, Sorting And Ordering].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 9 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Frequency Counting using Array List, Hash Map; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~19 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Zero-value handling.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: Multiple test cases indicate linear-per-case runtime expectations.
