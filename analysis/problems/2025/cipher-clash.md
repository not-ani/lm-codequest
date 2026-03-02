# 2025 - Cipher Clash (cipher-clash)

- Problem ID: 374
- Legacy difficulty: 3
- Modeled difficulty: L4 hard (score 10/15, raw 10, P3/D1/A1/S3/E2)
- Points: 45
- Extraction: ocr_tesseract (quality 92.89)

- Core objective: this is primarily a Strings And Text Processing problem (L4 hard, score 10/15; legacy 3/4, 45 points) with tags [arrays, lockheed-martin, resource-packet, strings] and secondary signals in [Arrays And Indexing, Cryptography And Encoding, Simulation And State].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 19 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Encoding Decoding, Frequency Counting using Array List, Hash Map; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Wrap-around behavior; Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: In a Lockheed Martin satellite mission, secure communication between ground control and the | techniques. Your mission is to help verify if the communication between ground control and the
