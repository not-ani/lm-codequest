# 2022 - Null Cipher (null-cipher)

- Problem ID: 232
- Legacy difficulty: 2
- Modeled difficulty: L1 quick-win (score 3/15, raw 3, P1/D0/A1/S1/E0)
- Points: 5
- Extraction: pdftotext (quality 85.72)

- Core objective: this is primarily a Cryptography And Encoding problem (L1 quick-win, score 3/15; legacy 2/4, 5 points) with tags [cryptography, lockheed-martin, resource-packet] and secondary signals in [Strings And Text Processing, Algebra And Arithmetic, Simulation And State].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 7 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Encoding Decoding using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: Multiple test cases indicate linear-per-case runtime expectations.
