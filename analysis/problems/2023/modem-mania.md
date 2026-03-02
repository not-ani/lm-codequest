# 2023 - Modem Mania (modem-mania)

- Problem ID: 315
- Legacy difficulty: 3
- Modeled difficulty: L4 hard (score 12/15, raw 12, P3/D3/A1/S3/E2)
- Points: 60
- Extraction: ocr_tesseract (quality 95)

- Core objective: this is primarily a Sorting And Ordering problem (L4 hard, score 12/15; legacy 3/4, 60 points) with tags [data-management, lockheed-martin, resource-packet, sorting] and secondary signals in [Data Management And Aggregation, Dates And Time, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 17 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Sorting Ordering using Array List, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Wrong tie-break ordering relative to problem statement rules.
- Edge-case checklist: Tie-breaking rules; Cross-boundary transitions (day/month/year rollover); Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: o |Pv4 addresses consist of four integers, between 0 and 255 inclusive, separated by
