# 2017 - Compounding the Problem (compounding-the-problem)

- Problem ID: 29
- Legacy difficulty: 3
- Modeled difficulty: L2 standard (score 5/15, raw 5, P3/D0/A0/S2/E0)
- Points: 70
- Extraction: ocr_tesseract (quality 94.78)

- Core objective: this is primarily a Algebra And Arithmetic problem (L2 standard, score 5/15; legacy 3/4, 70 points) with tags [money] and secondary signals in [Dates And Time, Arrays And Indexing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 74 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: cycle in the following format: <Day Number>,<Purchases>,<Payments>.
