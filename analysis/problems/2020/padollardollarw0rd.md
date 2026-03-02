# 2020 - Pa$$w0rd (padollardollarw0rd)

- Problem ID: 94
- Legacy difficulty: 3
- Modeled difficulty: L1 quick-win (score 1/15, raw 1, P1/D0/A0/S0/E0)
- Points: 30
- Extraction: pdftotext (quality 84.22)

- Core objective: this is primarily a Strings And Text Processing problem (L1 quick-win, score 1/15; legacy 3/4, 30 points) with tags [strings] and secondary signals in [Arrays And Indexing, Algebra And Arithmetic, Sorting And Ordering].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 8 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~31 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: 1. Passwords must contain at least 8 characters. | 2. Passwords must contain at least one character from at least three of the following groups:
