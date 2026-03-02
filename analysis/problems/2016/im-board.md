# 2016 - I'm Board (im-board)

- Problem ID: 64
- Legacy difficulty: 2
- Modeled difficulty: L1 quick-win (score 2/15, raw 2, P2/D0/A0/S0/E0)
- Points: 5
- Extraction: ocr_tesseract (quality 76.39)

- Core objective: this is primarily a Arrays And Indexing problem (L1 quick-win, score 2/15; legacy 2/4, 5 points) with tags [arrays] and secondary signals in [Strings And Text Processing, Algebra And Arithmetic, Sports And Game Logic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 6 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: For each test case, your program should output the NxN board. Put spaces between each character,
