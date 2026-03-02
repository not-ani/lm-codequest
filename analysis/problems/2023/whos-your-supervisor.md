# 2023 - Who's Your Supervisor? (whos-your-supervisor)

- Problem ID: 310
- Legacy difficulty: 3
- Modeled difficulty: L3 tricky (score 7/15, raw 7, P3/D1/A1/S1/E1)
- Points: 75
- Extraction: ocr_tesseract (quality 93.67)

- Core objective: this is primarily a Sorting And Ordering problem (L3 tricky, score 7/15; legacy 3/4, 75 points) with tags [data-management, lockheed-martin, resource-packet, sorting] and secondary signals in [Data Management And Aggregation, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 24 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Record Aggregation, Sorting Ordering using Array List, Hash Map, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Wrong tie-break ordering relative to problem statement rules.
- Edge-case checklist: Zero-value handling; Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: manager in the company, all the way up to the CEO. Each direct report has a single manager, but each
