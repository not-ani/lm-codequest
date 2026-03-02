# 2023 - Counting Cards (counting-cards)

- Problem ID: 306
- Legacy difficulty: 3
- Modeled difficulty: L2 standard (score 6/15, raw 6, P3/D1/A1/S1/E0)
- Points: 40
- Extraction: ocr_tesseract (quality 95)

- Core objective: this is primarily a Sports And Game Logic problem (L2 standard, score 6/15; legacy 3/4, 40 points) with tags [sports] and secondary signals in [Strings And Text Processing, Algebra And Arithmetic, Sorting And Ordering].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 17 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Sorting Ordering using Array List, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Wrong tie-break ordering relative to problem statement rules.
- Edge-case checklist: Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: names of at least two cards, separated by spaces. Card names contain three parts:
