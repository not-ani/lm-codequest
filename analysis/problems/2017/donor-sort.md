# 2017 - Donor Sort (donor-sort)

- Problem ID: 38
- Legacy difficulty: 2
- Modeled difficulty: L3 tricky (score 8/15, raw 8, P2/D1/A1/S2/E2)
- Points: 5
- Extraction: ocr_tesseract (quality 81.72)

- Core objective: this is primarily a Sorting And Ordering problem (L3 tricky, score 8/15; legacy 2/4, 5 points) with tags [data-management, sorting] and secondary signals in [Data Management And Aggregation, Dates And Time, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 11 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Sorting Ordering using Array List, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Wrong tie-break ordering relative to problem statement rules; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Cross-boundary transitions (day/month/year rollover); Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Multi-line structured output; preserve row/line boundaries exactly.
