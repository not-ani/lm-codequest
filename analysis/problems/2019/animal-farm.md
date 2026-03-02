# 2019 - Animal Farm (animal-farm)

- Problem ID: 6
- Legacy difficulty: 2
- Modeled difficulty: L2 standard (score 4/15, raw 4, P1/D0/A1/S2/E0)
- Points: 5
- Extraction: pdftotext (quality 74.7)

- Core objective: this is primarily a Algebra And Arithmetic problem (L2 standard, score 4/15; legacy 2/4, 5 points) with tags [algebra] and secondary signals in [Cryptography And Encoding, Data Management And Aggregation, Dates And Time].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 10 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: must calculate the number of legs shared between the three types of
