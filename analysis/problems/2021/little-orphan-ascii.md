# 2021 - Little Orphan ASCII (little-orphan-ascii)

- Problem ID: 181
- Legacy difficulty: 3
- Modeled difficulty: L4 hard (score 12/15, raw 12, P3/D3/A1/S3/E2)
- Points: 75
- Extraction: pdftotext (quality 94.52)

- Core objective: this is primarily a Data Management And Aggregation problem (L4 hard, score 12/15; legacy 3/4, 75 points) with tags [data-management, lockheed-martin] and secondary signals in [Strings And Text Processing, Simulation And State, Sorting And Ordering].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 46 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Record Aggregation, Sorting Ordering using Array List, Hash Map, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Wrong tie-break ordering relative to problem statement rules.
- Edge-case checklist: Negative numbers/sign handling; Cross-boundary transitions (day/month/year rollover); Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: Maintaining these relationships between differe
