# 2025 - Voynich Manuscript (voynich-manuscript)

- Problem ID: 384
- Legacy difficulty: 4
- Modeled difficulty: L3 tricky (score 7/15, raw 7, P3/D1/A1/S1/E1)
- Points: 110
- Extraction: ocr_tesseract (quality 95)

- Core objective: this is primarily a Algebra And Arithmetic problem (L3 tricky, score 7/15; legacy 4/4, 110 points) with tags [algebra, cryptography, machine-learning, resource-packet] and secondary signals in [Cryptography And Encoding, Machine Learning And Classification, Strings And Text Processing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 16 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Encoding Decoding, Frequency Counting, Sorting Ordering using Array List, Hash Map, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Wrong tie-break ordering relative to problem statement rules.
- Edge-case checklist: Zero-value handling; Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: Multiple test cases indicate linear-per-case runtime expectations.
