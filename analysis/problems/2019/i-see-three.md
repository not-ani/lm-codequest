# 2019 - I See Three (i-see-three)

- Problem ID: 63
- Legacy difficulty: 3
- Modeled difficulty: L2 standard (score 4/15, raw 4, P2/D1/A1/S0/E0)
- Points: 75
- Extraction: pdftotext (quality 74.5)

- Core objective: this is primarily a Sorting And Ordering problem (L2 standard, score 4/15; legacy 3/4, 75 points) with tags [sorting] and secondary signals in [Algebra And Arithmetic, Cryptography And Encoding, Arrays And Indexing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 8 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Sorting Ordering using Array List, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~31 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Wrong tie-break ordering relative to problem statement rules.
- Edge-case checklist: Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: Multiple test cases indicate linear-per-case runtime expectations.
