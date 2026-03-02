# 2019 - Have You Seen My Key (have-you-seen-my-key)

- Problem ID: 56
- Legacy difficulty: 3
- Modeled difficulty: L2 standard (score 6/15, raw 6, P3/D1/A1/S1/E0)
- Points: 110
- Extraction: pdftotext (quality 94.76)

- Core objective: this is primarily a Cryptography And Encoding problem (L2 standard, score 6/15; legacy 3/4, 110 points) with tags [binary, cryptography] and secondary signals in [Strings And Text Processing, Dates And Time, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 16 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Binary Bit Logic, Encoding Decoding, Record Aggregation using Array List, Hash Map; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: each encryption key is at least as long as the message itself, and once used, is never used again. | greater than the age of the universe, and while it would eventually give you the correct plaintext, it
