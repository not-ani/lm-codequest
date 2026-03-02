# 2019 - Brick House (brick-house)

- Problem ID: 15
- Legacy difficulty: 2
- Modeled difficulty: L2 standard (score 6/15, raw 6, P1/D0/A1/S2/E2)
- Points: 10
- Extraction: pdftotext (quality 79.04)

- Core objective: this is primarily a Simulation And State problem (L2 standard, score 6/15; legacy 2/4, 10 points) with tags [logic] and secondary signals in [Strings And Text Processing, Algebra And Arithmetic, Cryptography And Encoding].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 10 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Negative numbers/sign handling; Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: Multiple test cases indicate linear-per-case runtime expectations.
