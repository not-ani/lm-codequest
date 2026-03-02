# 2023 - Pennies Add Up (pennies-add-up)

- Problem ID: 300
- Legacy difficulty: 2
- Modeled difficulty: L3 tricky (score 9/15, raw 9, P3/D0/A1/S3/E2)
- Points: 25
- Extraction: ocr_tesseract (quality 86.89)

- Core objective: this is primarily a Strings And Text Processing problem (L3 tricky, score 9/15; legacy 2/4, 25 points) with tags [arrays, strings] and secondary signals in [Arrays And Indexing, Algebra And Arithmetic, Sorting And Ordering].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 18 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~19 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Wrap-around behavior; Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: in the alphabet will be worth one cent more, up to a maximum of 26 cents. The letter after the one | o The value of the letter A, in cents. This value will be between 1 and 26, inclusive.
