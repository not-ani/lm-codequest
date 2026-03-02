# 2022 - Trust, But Verify (trust-but-verify)

- Problem ID: 250
- Legacy difficulty: 4
- Modeled difficulty: L4 hard (score 12/15, raw 12, P3/D1/A3/S3/E2)
- Points: 80
- Extraction: pdftotext (quality 94.36)

- Core objective: this is primarily a Cryptography And Encoding problem (L4 hard, score 12/15; legacy 4/4, 80 points) with tags [cryptography, lockheed-martin] and secondary signals in [Strings And Text Processing, Algebra And Arithmetic, Arrays And Indexing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 12 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Binary Bit Logic, Date Time Arithmetic, Encoding Decoding, Number Theory, Record Aggregation using Array List, Hash Map; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Zero-value handling; Tie-breaking rules; Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: • A line containing a string of text to be hashed, up to 2000 characters long. This line may contain
