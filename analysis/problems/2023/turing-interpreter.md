# 2023 - Turing Interpreter (turing-interpreter)

- Problem ID: 314
- Legacy difficulty: 3
- Modeled difficulty: L4 hard (score 11/15, raw 11, P3/D1/A1/S3/E3)
- Points: 75
- Extraction: ocr_tesseract (quality 95)

- Core objective: this is primarily a Simulation And State problem (L4 hard, score 11/15; legacy 3/4, 75 points) with tags [logic, machine-learning] and secondary signals in [Machine Learning And Classification, Dates And Time, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 27 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Record Aggregation using Array List, Hash Map; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Zero-value handling; Negative numbers/sign handling; Wrap-around behavior.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: machine. The tape may contain any odd number of symbols greater than 1.
