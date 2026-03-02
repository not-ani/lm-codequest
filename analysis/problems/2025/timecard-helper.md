# 2025 - Timecard Helper (timecard-helper)

- Problem ID: 376
- Legacy difficulty: 3
- Modeled difficulty: L3 tricky (score 7/15, raw 7, P3/D0/A1/S3/E0)
- Points: 70
- Extraction: ocr_tesseract (quality 95)

- Core objective: this is primarily a Data Management And Aggregation problem (L3 tricky, score 7/15; legacy 3/4, 70 points) with tags [data-management, lockheed-martin, resource-packet] and secondary signals in [Dates And Time, Algebra And Arithmetic, Strings And Text Processing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 48 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: bounce back and forth between different efforts all day. | employee spent on each task. Sometimes, employees bounce back and forth between tasks, So you | will appear in this list at most one time.
