# 2024 - Which is Larger (which-is-larger)

- Problem ID: 342
- Legacy difficulty: 3
- Modeled difficulty: L2 standard (score 5/15, raw 5, P2/D1/A1/S0/E1)
- Points: 40
- Extraction: pdftotext (quality 73.39)

- Core objective: this is primarily a Sorting And Ordering problem (L2 standard, score 5/15; legacy 3/4, 40 points) with tags [sorting, strings] and secondary signals in [Strings And Text Processing, Algebra And Arithmetic, Arrays And Indexing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 9 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Sorting Ordering using Array List, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~31 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Wrong tie-break ordering relative to problem statement rules.
- Edge-case checklist: Negative numbers/sign handling; Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: list of at least two non-negative integers, separated by spaces.
