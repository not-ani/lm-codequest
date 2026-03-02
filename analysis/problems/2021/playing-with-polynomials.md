# 2021 - Playing with Polynomials (playing-with-polynomials)

- Problem ID: 184
- Legacy difficulty: 3
- Modeled difficulty: L3 tricky (score 8/15, raw 8, P3/D0/A1/S2/E2)
- Points: 30
- Extraction: pdftotext (quality 94.84)

- Core objective: this is primarily a Algebra And Arithmetic problem (L3 tricky, score 8/15; legacy 3/4, 30 points) with tags [algebra] and secondary signals in [Sorting And Ordering, Cryptography And Encoding, Dates And Time].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 11 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~31 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Zero-value handling; Negative numbers/sign handling; Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: representing polynomial expressions. Each line will contain between 2 and 9 (inclusive) integers | be printed if the exponent is less than or equal to 1. The letter x should not be printed if the
