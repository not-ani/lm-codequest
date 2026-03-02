# 2025 - Reciprocal Repetition (reciprocal-repetition)

- Problem ID: 379
- Legacy difficulty: 3
- Modeled difficulty: L1 quick-win (score 3/15, raw 3, P1/D1/A1/S0/E0)
- Points: 40
- Extraction: ocr_tesseract (quality 84.06)

- Core objective: this is primarily a Algebra And Arithmetic problem (L1 quick-win, score 3/15; legacy 3/4, 40 points) with tags [algebra] and secondary signals in [Cryptography And Encoding].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 9 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Binary Bit Logic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~31 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Zero-value handling.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: positive integer between 2 and 100 inclusive.
