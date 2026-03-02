# 2017 - Is There an Echo In Here? (is-there-an-echo-in-here)

- Problem ID: 68
- Legacy difficulty: 2
- Modeled difficulty: L1 quick-win (score 1/15, raw 1, P1/D0/A0/S0/E0)
- Points: 15
- Extraction: ocr_tesseract (quality 74.39)

- Core objective: this is primarily a Strings And Text Processing problem (L1 quick-win, score 1/15; legacy 2/4, 15 points) with tags [strings] and secondary signals in [Algebra And Arithmetic, Cryptography And Encoding, Dates And Time].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 6 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Multi-line structured output; preserve row/line boundaries exactly.
