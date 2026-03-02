# 2022 - Tricky Timecards (tricky-timecards)

- Problem ID: 236
- Legacy difficulty: 2
- Modeled difficulty: L4 hard (score 10/15, raw 10, P3/D1/A1/S3/E2)
- Points: 20
- Extraction: pdftotext (quality 83.74)

- Core objective: this is primarily a Dates And Time problem (L4 hard, score 10/15; legacy 2/4, 20 points) with tags [dates-times, lockheed-martin] and secondary signals in [Algebra And Arithmetic, Strings And Text Processing, Simulation And State].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 11 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Number Theory using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~19 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Tie-breaking rules; Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: and at least one space. All employee names will be unique. | o If the employee worked between 1 (inclusive) and 2 (exclusive) hours, print the word
