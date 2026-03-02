# 2023 - Lost in the Mail (lost-in-the-mail)

- Problem ID: 317
- Legacy difficulty: 4
- Modeled difficulty: L3 tricky (score 7/15, raw 7, P3/D1/A2/S1/E0)
- Points: 100
- Extraction: ocr_tesseract (quality 95)

- Core objective: this is primarily a Cryptography And Encoding problem (L3 tricky, score 7/15; legacy 4/4, 100 points) with tags [binary, data-management, lockheed-martin] and secondary signals in [Data Management And Aggregation, Strings And Text Processing, Sorting And Ordering].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 15 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Binary Bit Logic, Encoding Decoding, Record Aggregation, Sorting Ordering using Array List, Hash Map, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Wrong tie-break ordering relative to problem statement rules.
- Edge-case checklist: Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: FTextRepresentatin [tT =i AY >
