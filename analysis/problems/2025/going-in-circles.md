# 2025 - Going in Circles (going-in-circles)

- Problem ID: 377
- Legacy difficulty: 3
- Modeled difficulty: L3 tricky (score 9/15, raw 9, P3/D1/A1/S2/E2)
- Points: 55
- Extraction: ocr_tesseract (quality 95)

- Core objective: this is primarily a Data Management And Aggregation problem (L3 tricky, score 9/15; legacy 3/4, 55 points) with tags [arrays, data-management, lockheed-martin] and secondary signals in [Arrays And Indexing, Simulation And State, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 30 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Record Aggregation using Array List, Hash Map; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Negative numbers/sign handling; Empty input or empty strings; Wrap-around behavior.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: print the character located at the midpoint between the current read position and the last
