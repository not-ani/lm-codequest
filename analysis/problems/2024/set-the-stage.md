# 2024 - Set the Stage (set-the-stage)

- Problem ID: 346
- Legacy difficulty: 3
- Modeled difficulty: L3 tricky (score 7/15, raw 7, P3/D1/A1/S1/E1)
- Points: 55
- Extraction: pdftotext (quality 94.52)

- Core objective: this is primarily a Simulation And State problem (L3 tricky, score 7/15; legacy 3/4, 55 points) with tags [arrays, logic] and secondary signals in [Arrays And Indexing, Algebra And Arithmetic, Data Management And Aggregation].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 28 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Record Aggregation using Array List, Hash Map; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Zero-value handling; Negative numbers/sign handling.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: first be used to fill in height increments of less than a meter, since meter-high frames cannot replace | • Y lines, each containing up to X non-negative numbers separated by commas, representing the
