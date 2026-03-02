# 2025 - Test Coverage (test-coverage)

- Problem ID: 373
- Legacy difficulty: 3
- Modeled difficulty: L3 tricky (score 9/15, raw 9, P3/D3/A1/S1/E1)
- Points: 65
- Extraction: ocr_tesseract (quality 95)

- Core objective: this is primarily a Data Management And Aggregation problem (L3 tricky, score 9/15; legacy 3/4, 65 points) with tags [data-management, lockheed-martin] and secondary signals in [Sorting And Ordering, Simulation And State, Arrays And Indexing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 24 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Record Aggregation, Sorting Ordering using Array List, Hash Map, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Wrong tie-break ordering relative to problem statement rules.
- Edge-case checklist: Zero-value handling; Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: procedure for the subsystem and ensure that every requirement is covered by at least one test
