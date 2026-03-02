# 2022 - The Good Ship Input (the-good-ship-input)

- Problem ID: 234
- Legacy difficulty: 2
- Modeled difficulty: L4 hard (score 12/15, raw 12, P3/D3/A1/S3/E2)
- Points: 10
- Extraction: pdftotext (quality 92.65)

- Core objective: this is primarily a Arrays And Indexing problem (L4 hard, score 12/15; legacy 2/4, 10 points) with tags [arrays, lockheed-martin, resource-packet] and secondary signals in [Data Management And Aggregation, Sorting And Ordering, Dates And Time].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 21 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Sorting Ordering using Array List, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~19 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Wrong tie-break ordering relative to problem statement rules.
- Edge-case checklist: Duplicate entries or repeated values; Cross-boundary transitions (day/month/year rollover); Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: interfaces are being used and sent throughout the layers of logistics application. They can link up to | computer. Y will be less than or equal to X.
