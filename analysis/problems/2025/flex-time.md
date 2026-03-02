# 2025 - Flex Time (flex-time)

- Problem ID: 366
- Legacy difficulty: 2
- Modeled difficulty: L3 tricky (score 9/15, raw 9, P3/D0/A1/S3/E2)
- Points: 25
- Extraction: ocr_tesseract (quality 84.39)

- Core objective: this is primarily a Dates And Time problem (L3 tricky, score 9/15; legacy 2/4, 25 points) with tags [lockheed-martin] and secondary signals in [Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 19 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~19 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Negative numbers/sign handling; Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: worked more than 40 hours, print the difference as positive. If less than 40, print the difference as | (positive or negative) between the hours worked and the expected goal of 40 hours.
