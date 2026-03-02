# 2019 - Free Up Disk Space (free-up-disk-space)

- Problem ID: 51
- Legacy difficulty: 4
- Modeled difficulty: L4 hard (score 11/15, raw 11, P3/D1/A1/S3/E3)
- Points: 250
- Extraction: ocr_tesseract (quality 95)

- Core objective: this is primarily a Dates And Time problem (L4 hard, score 11/15; legacy 4/4, 250 points) with tags [data-management, dates-times, sorting] and secondary signals in [Sorting And Ordering, Data Management And Aggregation, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 27 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Sorting Ordering using Array List, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Wrong tie-break ordering relative to problem statement rules.
- Edge-case checklist: Zero-value handling; Leap-year or calendar boundaries; Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: accounts for at least 25% of your hard drive's capacity. | files. Continue listing files until the total size of the listed files is equal to or greater than 25% of C.
