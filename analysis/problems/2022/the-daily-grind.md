# 2022 - The Daily Grind (the-daily-grind)

- Problem ID: 255
- Legacy difficulty: 4
- Modeled difficulty: L3 tricky (score 7/15, raw 7, P2/D1/A1/S1/E2)
- Points: 110
- Extraction: pdftotext (quality 94.44)

- Core objective: this is primarily a Dates And Time problem (L3 tricky, score 7/15; legacy 4/4, 110 points) with tags [dates-times, lockheed-martin] and secondary signals in [Algebra And Arithmetic, Sorting And Ordering, Cryptography And Encoding].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 7 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Binary Bit Logic, Date Time Arithmetic, Sorting Ordering using Array List, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~52 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Wrong tie-break ordering relative to problem statement rules; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Cross-boundary transitions (day/month/year rollover); Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: Multiple test cases indicate linear-per-case runtime expectations.
