# 2019 - Image Compression (image-compression)

- Problem ID: 65
- Legacy difficulty: 2
- Modeled difficulty: L2 standard (score 6/15, raw 6, P3/D1/A1/S1/E0)
- Points: 60
- Extraction: pdftotext (quality 91.17)

- Core objective: this is primarily a Algebra And Arithmetic problem (L2 standard, score 6/15; legacy 2/4, 60 points) with tags [algebra] and secondary signals in [Sorting And Ordering, Cryptography And Encoding, Arrays And Indexing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 19 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Frequency Counting using Array List, Hash Map; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~19 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: brightness values and converts them to an integer value between 0 and 255 inclusive. Your program
