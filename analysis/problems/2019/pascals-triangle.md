# 2019 - Pascal's Triangle (pascals-triangle)

- Problem ID: 96
- Legacy difficulty: 3
- Modeled difficulty: L1 quick-win (score 2/15, raw 2, P1/D0/A0/S0/E1)
- Points: 80
- Extraction: pdftotext (quality 86.22)

- Core objective: this is primarily a Algebra And Arithmetic problem (L1 quick-win, score 2/15; legacy 3/4, 80 points) with tags [resource-packet] and secondary signals in [Geometry And Trigonometry, Cryptography And Encoding, Arrays And Indexing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 7 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~31 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Negative numbers/sign handling; Tie-breaking rules.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: numbers to add together. Row 2 is the first row to contain a number greater than 1, with the numbers | single non-negative integer less than or equal to 60, representing the index number of a row in
