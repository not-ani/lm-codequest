# 2025 - Coloring the Planet (coloring-the-planet)

- Problem ID: 375
- Legacy difficulty: 3
- Modeled difficulty: L3 tricky (score 8/15, raw 8, P3/D1/A1/S2/E1)
- Points: 50
- Extraction: ocr_tesseract (quality 95)

- Core objective: this is primarily a Algebra And Arithmetic problem (L3 tricky, score 8/15; legacy 3/4, 50 points) with tags [algebra] and secondary signals in [Simulation And State, Sorting And Ordering, Arrays And Indexing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 30 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Sorting Ordering using Array List, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Wrong tie-break ordering relative to problem statement rules.
- Edge-case checklist: Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: Your program must read in a Sea surface temperature and use a linear interpolation between the | A linear interpolation can be used to estimate a value in between two known points (our control points | o Adecimal number between 0 and 1 inclusive representing the position of the control | o An integer between 0 and 255 inclusive representing the red value of that control point | o An integer between 0 and 255 inclusive representing the green value of that control point | o An integer between 0 and 255 inclusive representing the blue value of that control point | e Aline including an integer, between L and H inclusive, representing the temperature in kelvin
