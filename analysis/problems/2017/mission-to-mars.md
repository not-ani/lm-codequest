# 2017 - Mission to Mars (mission-to-mars)

- Problem ID: 84
- Legacy difficulty: 3
- Modeled difficulty: L3 tricky (score 7/15, raw 7, P3/D0/A1/S3/E0)
- Points: 80
- Extraction: ocr_tesseract (quality 90.17)

- Core objective: this is primarily a Dates And Time problem (L3 tricky, score 7/15; legacy 3/4, 80 points) with tags [algebra, dates-times] and secondary signals in [Algebra And Arithmetic, Strings And Text Processing, Geometry And Trigonometry].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 13 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Multi-line structured output; preserve row/line boundaries exactly.
- Constraint signals: distance between the two planets Is constantly changing as they travel around the sun. In theory, the | o The first number will be the distance between Mars and Earth, measured in millions of | Time to Mars: <DAYS> days, < HOURS> hours, <MINUTES> minutes, <SECONDS> seconds.
