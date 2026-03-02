# 2025 - Color Coding (color-coding)

- Problem ID: 364
- Legacy difficulty: 2
- Modeled difficulty: L1 quick-win (score 2/15, raw 2, P2/D0/A0/S0/E0)
- Points: 5
- Extraction: ocr_tesseract (quality 80)

- Core objective: this is primarily a Strings And Text Processing problem (L1 quick-win, score 2/15; legacy 2/4, 5 points) with tags [resource-packet, strings] and secondary signals in [Cryptography And Encoding, Simulation And State, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 9 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: You and your coworker have developed secret signals to communicate between each other so others | string contains at most one of those colors). If red is found, return "red"; if blue is found, return
