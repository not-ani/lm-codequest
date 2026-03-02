# 2022 - Counting-out Rhyme (counting-out-rhyme)

- Problem ID: 242
- Legacy difficulty: 3
- Modeled difficulty: L1 quick-win (score 1/15, raw 1, P1/D0/A0/S0/E0)
- Points: 45
- Extraction: pdftotext (quality 85.9)

- Core objective: this is primarily a Simulation And State problem (L1 quick-win, score 1/15; legacy 3/4, 45 points) with tags [logic] and secondary signals in [Strings And Text Processing, Algebra And Arithmetic, Sorting And Ordering].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 9 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~31 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: • N, the number of people in the group. Each person is identified by a unique number between 1
