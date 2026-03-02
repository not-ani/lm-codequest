# 2019 - LMCoin (lmcoin)

- Problem ID: 73
- Legacy difficulty: 3
- Modeled difficulty: L3 tricky (score 8/15, raw 8, P3/D1/A1/S3/E0)
- Points: 135
- Extraction: pdftotext (quality 94.52)

- Core objective: this is primarily a Dates And Time problem (L3 tricky, score 8/15; legacy 3/4, 135 points) with tags [resource-packet] and secondary signals in [Algebra And Arithmetic, Cryptography And Encoding, Arrays And Indexing].
- Input model: Multi-case input with leading test-count T. Core fields are space-separated tokens. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 18 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Record Aggregation using Array List, Hash Map; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: company to act as a mediator between the buyer and seller. This avoids having to give the bank or
