# 2021 - Complex Code (complex-code)

- Problem ID: 173
- Legacy difficulty: 3
- Modeled difficulty: L4 hard (score 10/15, raw 10, P3/D0/A1/S3/E3)
- Points: 55
- Extraction: pdftotext (quality 94.76)

- Core objective: this is primarily a Strings And Text Processing problem (L4 hard, score 10/15; legacy 3/4, 55 points) with tags [lockheed-martin, resource-packet, strings] and secondary signals in [Sports And Game Logic, Simulation And State, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 45 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Negative numbers/sign handling; Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: If num > 2 | If num > 3 | If num > 4 | less, a second if num is 3, a third if num is 4, and a fourth if num is greater than 4. | comparison. Comparisons will be made between a variable (containing only lowercase | letters) and an integer number, and may use one of the operators >, <, >=, <=, ==, or !=. | • If both of the above metrics were equal to or less than their limits (C and N, respectively), print
