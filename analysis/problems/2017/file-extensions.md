# 2017 - File Extensions (file-extensions)

- Problem ID: 47
- Legacy difficulty: 2
- Modeled difficulty: L1 quick-win (score 3/15, raw 3, P2/D0/A0/S1/E0)
- Points: 10
- Extraction: ocr_tesseract (quality 76.94)

- Core objective: this is primarily a Strings And Text Processing problem (L1 quick-win, score 3/15; legacy 2/4, 10 points) with tags [data-management, strings] and secondary signals in [Data Management And Aggregation, Simulation And State, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 10 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Multi-line structured output; preserve row/line boundaries exactly.
- Constraint signals: of times the extension was found. A single space should be between the extension and the count. The
