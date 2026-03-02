# 2017 - Sort Numbers (sort-numbers)

- Problem ID: 111
- Legacy difficulty: 2
- Modeled difficulty: L2 standard (score 4/15, raw 4, P2/D1/A1/S0/E0)
- Points: 45
- Extraction: ocr_tesseract (quality 72.22)

- Core objective: this is primarily a Sorting And Ordering problem (L2 standard, score 4/15; legacy 2/4, 45 points) with tags [sorting] and secondary signals in [Algebra And Arithmetic, Arrays And Indexing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 7 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Sorting Ordering using Array List, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~19 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Wrong tie-break ordering relative to problem statement rules.
- Edge-case checklist: Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Multi-line structured output; preserve row/line boundaries exactly.
