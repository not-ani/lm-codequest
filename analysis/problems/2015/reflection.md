# 2015 - Reflection (reflection)

- Problem ID: 102
- Legacy difficulty: 3
- Modeled difficulty: L3 tricky (score 8/15, raw 8, P3/D1/A1/S2/E1)
- Points: 30
- Extraction: ocr_tesseract (quality 95)

- Core objective: this is primarily a Strings And Text Processing problem (L3 tricky, score 8/15; legacy 3/4, 30 points) with tags [strings] and secondary signals in [Algebra And Arithmetic, Sorting And Ordering, Dates And Time].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 48 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Sorting Ordering using Array List, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Wrong tie-break ordering relative to problem statement rules.
- Edge-case checklist: Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Multi-line structured output; preserve row/line boundaries exactly.
- Constraint signals: _>-. _ oS | >-.\.-'_ UO -/ | >-' "=< | > >» | w <tl<e >
