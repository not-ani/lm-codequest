# 2015 - RPN (rpn)

- Problem ID: 105
- Legacy difficulty: 4
- Modeled difficulty: L3 tricky (score 8/15, raw 8, P3/D0/A1/S3/E1)
- Points: 55
- Extraction: ocr_tesseract (quality 93.94)

- Core objective: this is primarily a Strings And Text Processing problem (L3 tricky, score 8/15; legacy 4/4, 55 points) with tags [logic, strings] and secondary signals in [Algebra And Arithmetic, Simulation And State, Data Management And Aggregation].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 26 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Multi-line structured output; preserve row/line boundaries exactly.
- Constraint signals: o A+B-C*D-->AB+CD*- | e Operators are used from left to right. Note the difference between these two lines because we | o A*B+C-->AB*C+ | o A+B*C-->ABC*+
