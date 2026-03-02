# 2015 - Leap Year (leap-year)

- Problem ID: 70
- Legacy difficulty: 2
- Modeled difficulty: L3 tricky (score 9/15, raw 9, P3/D1/A1/S3/E1)
- Points: 10
- Extraction: ocr_tesseract (quality 85.11)

- Core objective: this is primarily a Dates And Time problem (L3 tricky, score 9/15; legacy 2/4, 10 points) with tags [dates-times] and secondary signals in [Algebra And Arithmetic, Cryptography And Encoding].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 13 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Number Theory using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~19 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Leap-year or calendar boundaries; Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: to correct the difference between the calendars. | telling the difference between common years and leap years:
