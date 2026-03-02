# 2022 - DNA Storage (dna-storage)

- Problem ID: 239
- Legacy difficulty: 3
- Modeled difficulty: L2 standard (score 4/15, raw 4, P2/D1/A1/S0/E0)
- Points: 30
- Extraction: pdftotext (quality 95)

- Core objective: this is primarily a Strings And Text Processing problem (L2 standard, score 4/15; legacy 3/4, 30 points) with tags [lockheed-martin, resource-packet, strings] and secondary signals in [Cryptography And Encoding, Arrays And Indexing, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 7 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Binary Bit Logic, Number Theory, Record Aggregation using Array List, Hash Map; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~31 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: 0111100 60 < 1011100 92 \ 1111100 124 | | 0111110 62 > 1011110 94 ^ 1111110 126 ~
