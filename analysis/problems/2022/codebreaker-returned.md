# 2022 - Codebreaker Returned (codebreaker-returned)

- Problem ID: 246
- Legacy difficulty: 3
- Modeled difficulty: L2 standard (score 6/15, raw 6, P3/D1/A1/S1/E0)
- Points: 65
- Extraction: pdftotext (quality 94.44)

- Core objective: this is primarily a Cryptography And Encoding problem (L2 standard, score 6/15; legacy 3/4, 65 points) with tags [cryptography, lockheed-martin, resource-packet] and secondary signals in [Algebra And Arithmetic, Strings And Text Processing, Simulation And State].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 10 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Encoding Decoding, Frequency Counting using Array List, Hash Map; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~31 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Zero-value handling.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: • X lines, containing text to be analyzed. Lines may contain up to 2000 characters each, and can
