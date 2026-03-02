# 2022 - Find the Missing Sensor (find-the-missing-sensor)

- Problem ID: 237
- Legacy difficulty: 2
- Modeled difficulty: L2 standard (score 4/15, raw 4, P1/D1/A1/S1/E0)
- Points: 25
- Extraction: pdftotext (quality 80.45)

- Core objective: this is primarily a Sorting And Ordering problem (L2 standard, score 4/15; legacy 2/4, 25 points) with tags [lockheed-martin, resource-packet, sorting] and secondary signals in [Algebra And Arithmetic, Data Management And Aggregation, Arrays And Indexing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 11 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Sorting Ordering using Array List, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Wrong tie-break ordering relative to problem statement rules.
- Edge-case checklist: Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: sensors the engineer expected to find (N). One of the numbers between 1 and N will be missing and
