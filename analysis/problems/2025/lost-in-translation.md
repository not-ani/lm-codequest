# 2025 - Lost in Translation (lost-in-translation)

- Problem ID: 367
- Legacy difficulty: 2
- Modeled difficulty: L1 quick-win (score 2/15, raw 2, P1/D0/A1/S0/E0)
- Points: 10
- Extraction: ocr_tesseract (quality 87.11)

- Core objective: this is primarily a Strings And Text Processing problem (L1 quick-win, score 2/15; legacy 2/4, 10 points) with tags [cryptography, strings] and secondary signals in [Cryptography And Encoding, Simulation And State, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 7 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Encoding Decoding using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: Multiple test cases indicate linear-per-case runtime expectations.
