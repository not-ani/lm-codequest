# 2021 - Reschedule It (reschedule-it)

- Problem ID: 186
- Legacy difficulty: 4
- Modeled difficulty: L4 hard (score 10/15, raw 10, P3/D3/A1/S3/E0)
- Points: 135
- Extraction: pdftotext (quality 94.6)

- Core objective: this is primarily a Dates And Time problem (L4 hard, score 10/15; legacy 4/4, 135 points) with tags [dates-times] and secondary signals in [Algebra And Arithmetic, Sorting And Ordering, Cryptography And Encoding].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 34 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: • Once an aircraft comes off the production line, it cannot be sold until at least the next day. This
