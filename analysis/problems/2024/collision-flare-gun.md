# 2024 - Collision Flare Gun (collision-flare-gun)

- Problem ID: 338
- Legacy difficulty: 2
- Modeled difficulty: L4 hard (score 10/15, raw 10, P3/D1/A1/S3/E2)
- Points: 5
- Extraction: pdftotext (quality 85.4)

- Core objective: this is primarily a Algebra And Arithmetic problem (L4 hard, score 10/15; legacy 2/4, 5 points) with tags [algebra, lockheed-martin] and secondary signals in [Simulation And State, Cryptography And Encoding, Dates And Time].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 13 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Binary Bit Logic, Date Time Arithmetic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~19 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Zero-value handling; Tie-breaking rules; Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: Multiple test cases indicate linear-per-case runtime expectations.
