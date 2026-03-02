# 2023 - ADFGVX (adfgvx)

- Problem ID: 319
- Legacy difficulty: 4
- Modeled difficulty: L4 hard (score 11/15, raw 11, P3/D3/A1/S3/E1)
- Points: 90
- Extraction: ocr_tesseract (quality 95)

- Core objective: this is primarily a Cryptography And Encoding problem (L4 hard, score 11/15; legacy 4/4, 90 points) with tags [cryptography] and secondary signals in [Strings And Text Processing, Simulation And State, Data Management And Aggregation].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 35 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Encoding Decoding, Record Aggregation using Array List, Hash Map; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Duplicate entries or repeated values; Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: the ability to communicate wirelessly through the use of radio waves. Up to that point, all | —>
