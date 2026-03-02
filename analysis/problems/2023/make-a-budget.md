# 2023 - Make a Budget (make-a-budget)

- Problem ID: 301
- Legacy difficulty: 2
- Modeled difficulty: L3 tricky (score 7/15, raw 7, P3/D1/A1/S2/E0)
- Points: 20
- Extraction: ocr_tesseract (quality 94.39)

- Core objective: this is primarily a Algebra And Arithmetic problem (L3 tricky, score 7/15; legacy 2/4, 20 points) with tags [data-management, money] and secondary signals in [Data Management And Aggregation, Strings And Text Processing, Simulation And State].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 35 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Record Aggregation using Array List, Hash Map; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~19 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Negative numbers/sign handling.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: Multiple test cases indicate linear-per-case runtime expectations.
