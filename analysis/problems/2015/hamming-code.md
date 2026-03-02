# 2015 - Hamming Code (hamming-code)

- Problem ID: 55
- Legacy difficulty: 4
- Modeled difficulty: L3 tricky (score 9/15, raw 9, P3/D1/A2/S3/E0)
- Points: 50
- Extraction: ocr_tesseract (quality 95)

- Core objective: this is primarily a Cryptography And Encoding problem (L3 tricky, score 9/15; legacy 4/4, 50 points) with tags [binary] and secondary signals in [Algebra And Arithmetic, Simulation And State, Data Management And Aggregation].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 12 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Binary Bit Logic, Date Time Arithmetic, Encoding Decoding, Record Aggregation using Array List, Hash Map; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Multi-line structured output; preserve row/line boundaries exactly.
