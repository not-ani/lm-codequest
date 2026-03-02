# 2025 - Number War (number-war)

- Problem ID: 365
- Legacy difficulty: 2
- Modeled difficulty: L2 standard (score 5/15, raw 5, P2/D1/A1/S1/E0)
- Points: 15
- Extraction: ocr_tesseract (quality 92.11)

- Core objective: this is primarily a Simulation And State problem (L2 standard, score 5/15; legacy 2/4, 15 points) with tags [logic, resource-packet, sorting] and secondary signals in [Sorting And Ordering, Algebra And Arithmetic, Arrays And Indexing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 11 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Binary Bit Logic, Sorting Ordering using Array List, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Wrong tie-break ordering relative to problem statement rules.
- Edge-case checklist: Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: Multiple test cases indicate linear-per-case runtime expectations.
