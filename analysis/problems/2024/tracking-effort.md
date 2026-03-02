# 2024 - Tracking Effort (tracking-effort)

- Problem ID: 344
- Legacy difficulty: 3
- Modeled difficulty: L4 hard (score 12/15, raw 12, P3/D3/A1/S3/E2)
- Points: 65
- Extraction: pdftotext (quality 92.8)

- Core objective: this is primarily a Dates And Time problem (L4 hard, score 12/15; legacy 3/4, 65 points) with tags [data-management, dates-times, lockheed-martin] and secondary signals in [Data Management And Aggregation, Algebra And Arithmetic, Strings And Text Processing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 33 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Record Aggregation using Array List, Hash Map; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Zero-value handling; Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: task throughout the day, by finding the difference between the start time of one task and the start time
