# 2022 - Past Is Prologue (past-is-prologue)

- Problem ID: 240
- Legacy difficulty: 3
- Modeled difficulty: L3 tricky (score 8/15, raw 8, P3/D1/A1/S3/E0)
- Points: 35
- Extraction: pdftotext (quality 87.64)

- Core objective: this is primarily a Data Management And Aggregation problem (L3 tricky, score 8/15; legacy 3/4, 35 points) with tags [data-management] and secondary signals in [Strings And Text Processing, Algebra And Arithmetic, Sorting And Ordering].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is high with 17 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Frequency Counting, Number Theory, Record Aggregation using Array List, Hash Map; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~39 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: Multiple test cases indicate linear-per-case runtime expectations.
