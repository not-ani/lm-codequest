# 2021 - Checkmate (checkmate)

- Problem ID: 172
- Legacy difficulty: 4
- Modeled difficulty: L3 tricky (score 7/15, raw 7, P3/D0/A1/S3/E0)
- Points: 90
- Extraction: pdftotext (quality 94.28)

- Core objective: this is primarily a Sports And Game Logic problem (L3 tricky, score 7/15; legacy 4/4, 90 points) with tags [resource-packet, sports] and secondary signals in [Simulation And State, Strings And Text Processing, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 32 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: • Moving a piece between the king and the threatening piece, blocking the attack (note that since
