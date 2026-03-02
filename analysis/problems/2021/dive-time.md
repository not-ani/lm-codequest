# 2021 - Dive Time (dive-time)

- Problem ID: 176
- Legacy difficulty: 4
- Modeled difficulty: L5 brutal (score 13/15, raw 13, P3/D3/A1/S3/E3)
- Points: 100
- Extraction: pdftotext (quality 94.6)

- Core objective: this is primarily a Data Management And Aggregation problem (L5 brutal, score 13/15; legacy 4/4, 100 points) with tags [data-management, lockheed-martin] and secondary signals in [Algebra And Arithmetic, Dates And Time, Simulation And State].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 29 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Record Aggregation using Array List, Hash Map; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Negative numbers/sign handling; Tie-breaking rules; Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: Since performing these decompression stops accurately can mean the difference between life and | the table that show a depth equal to or greater than that depth. Then, they must calculate their | must find any entries in the table that pertain to the next time greater than or equal to their bottom | 38 minutes, so they must use the schedule for the first time greater than or equal to that amount; in
