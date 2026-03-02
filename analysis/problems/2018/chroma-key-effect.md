# 2018 - Chroma Key Effect (chroma-key-effect)

- Problem ID: 24
- Legacy difficulty: 3
- Modeled difficulty: L1 quick-win (score 2/15, raw 2, P2/D0/A0/S0/E0)
- Points: 60
- Extraction: ocr_tesseract (quality 95)

- Core objective: this is primarily a Algebra And Arithmetic problem (L1 quick-win, score 2/15; legacy 3/4, 60 points) with tags [algebra] and secondary signals in [Geometry And Trigonometry, Simulation And State, Cryptography And Encoding].
- Input model: Multi-case input with leading test-count T. Parsing difficulty is low with 4 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~31 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: between two points in this RGB space is less than or equal to the tolerance, than the colors are | Hint - The formula for the distance between two points will be helpful here!
