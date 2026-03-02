# 2019 - Let's Ship (lets-ship)

- Problem ID: 71
- Legacy difficulty: 4
- Modeled difficulty: L4 hard (score 10/15, raw 10, P3/D1/A1/S3/E2)
- Points: 270
- Extraction: pdftotext (quality 94.36)

- Core objective: this is primarily a Algebra And Arithmetic problem (L4 hard, score 10/15; legacy 4/4, 270 points) with tags [data-management, money] and secondary signals in [Data Management And Aggregation, Dates And Time, Sorting And Ordering].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 35 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Record Aggregation using Array List, Hash Map; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Zero-value handling; Tie-breaking rules; Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: the company offering the route, the cities the route serves, the distance between those cities, and | carriers between cities. You may assume there is no time or cost penalty for switching carriers. | o A positive decimal number, representing the distance between the two cities in miles.
