# 2023 - Are We On Budget? (are-we-on-budget)

- Problem ID: 307
- Legacy difficulty: 3
- Modeled difficulty: L2 standard (score 6/15, raw 6, P3/D1/A1/S1/E0)
- Points: 35
- Extraction: ocr_tesseract (quality 90.83)

- Core objective: this is primarily a Algebra And Arithmetic problem (L2 standard, score 6/15; legacy 3/4, 35 points) with tags [lockheed-martin, money] and secondary signals in [Dates And Time, Arrays And Indexing, Sorting And Ordering].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 18 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Record Aggregation using Array List, Hash Map; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Zero-value handling.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: One of the metrics that Lockheed Martin tracks is "Cost Variance," the difference between the
