# 2018 - Positive-Negative (positive-negative)

- Problem ID: 100
- Legacy difficulty: 2
- Modeled difficulty: L1 quick-win (score 1/15, raw 1, P1/D0/A0/S0/E0)
- Points: 25
- Extraction: ocr_tesseract (quality 71.89)

- Core objective: this is primarily a Simulation And State problem (L1 quick-win, score 1/15; legacy 2/4, 25 points) with tags [logic] and secondary signals in [Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 8 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Negative numbers/sign handling.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Multi-line structured output; preserve row/line boundaries exactly.
- Constraint signals: Johnny has a fascination with numbers, however Johnny is unable to tell the difference between | Write a program to help Johnny differentiate between positive and negative numbers.
