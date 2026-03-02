# 2024 - Spectral Identification (spectral-identification)

- Problem ID: 355
- Legacy difficulty: 4
- Modeled difficulty: L2 standard (score 4/15, raw 4, P2/D1/A1/S0/E0)
- Points: 70
- Extraction: pdftotext (quality 95)

- Core objective: this is primarily a Machine Learning And Classification problem (L2 standard, score 4/15; legacy 4/4, 70 points) with tags [lockheed-martin, logic, machine-learning] and secondary signals in [Simulation And State, Data Management And Aggregation, Sorting And Ordering].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 8 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Record Aggregation, Sorting Ordering using Array List, Hash Map, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~52 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Wrong tie-break ordering relative to problem statement rules.
- Edge-case checklist: Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: However, the tool can always distinguish between multiple wavelengths of light
