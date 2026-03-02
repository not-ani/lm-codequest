# 2016 - What Triangle Is This? (what-triangle-is-this)

- Problem ID: 127
- Legacy difficulty: 2
- Modeled difficulty: L1 quick-win (score 2/15, raw 2, P2/D0/A0/S0/E0)
- Points: 15
- Extraction: ocr_tesseract (quality 79.28)

- Core objective: this is primarily a Simulation And State problem (L1 quick-win, score 2/15; legacy 2/4, 15 points) with tags [logic] and secondary signals in [Algebra And Arithmetic, Geometry And Trigonometry, Strings And Text Processing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 8 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: The sum of the lengths of any two sides of a triangle is greater than the length of the third side.
