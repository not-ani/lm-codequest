# 2021 - Confusing Conversions (confusing-conversions)

- Problem ID: 174
- Legacy difficulty: 3
- Modeled difficulty: L1 quick-win (score 3/15, raw 3, P1/D0/A1/S1/E0)
- Points: 25
- Extraction: pdftotext (quality 86.09)

- Core objective: this is primarily a Strings And Text Processing problem (L1 quick-win, score 3/15; legacy 3/4, 25 points) with tags [lockheed-martin, strings] and secondary signals in [Dates And Time, Simulation And State, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 9 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~31 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: Multiple test cases indicate linear-per-case runtime expectations.
