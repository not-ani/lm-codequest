# 2017 - Scrambled Equations (scrambled-equations)

- Problem ID: 106
- Legacy difficulty: 4
- Modeled difficulty: L2 standard (score 4/15, raw 4, P3/D0/A0/S1/E0)
- Points: 90
- Extraction: ocr_tesseract (quality 77.5)

- Core objective: this is primarily a Algebra And Arithmetic problem (L2 standard, score 4/15; legacy 4/4, 90 points) with tags [algebra, logic, machine-learning] and secondary signals in [Simulation And State, Machine Learning And Classification, Sorting And Ordering].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 11 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~52 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: Multiple test cases indicate linear-per-case runtime expectations.
