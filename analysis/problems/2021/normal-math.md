# 2021 - Normal Math (normal-math)

- Problem ID: 182
- Legacy difficulty: 3
- Modeled difficulty: L2 standard (score 4/15, raw 4, P3/D0/A0/S1/E0)
- Points: 75
- Extraction: pdftotext (quality 94.62)

- Core objective: this is primarily a Algebra And Arithmetic problem (L2 standard, score 4/15; legacy 3/4, 75 points) with tags [resource-packet] and secondary signals in [Simulation And State, Data Management And Aggregation, Sorting And Ordering].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 23 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Zero-value handling.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: at least help you
