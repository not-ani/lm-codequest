# 2020 - Not So Self-Driving (not-so-self-driving)

- Problem ID: 93
- Legacy difficulty: 1
- Modeled difficulty: L3 tricky (score 7/15, raw 7, P3/D0/A1/S3/E0)
- Points: 5
- Extraction: pdftotext (quality 85.32)

- Core objective: this is primarily a Simulation And State problem (L3 tricky, score 7/15; legacy 1/4, 5 points) with tags [logic] and secondary signals in [Dates And Time, Cryptography And Encoding, Geometry And Trigonometry].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 15 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~12 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: • A decimal value V, between 0 and 200 inclusive, | • A decimal value X, between 1 and 400 inclusive,
