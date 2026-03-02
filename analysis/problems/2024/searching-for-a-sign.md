# 2024 - Searching for a Sign (searching-for-a-sign)

- Problem ID: 345
- Legacy difficulty: 3
- Modeled difficulty: L3 tricky (score 9/15, raw 9, P3/D0/A1/S3/E2)
- Points: 50
- Extraction: pdftotext (quality 94.76)

- Core objective: this is primarily a Strings And Text Processing problem (L3 tricky, score 9/15; legacy 3/4, 50 points) with tags [lockheed-martin, strings] and secondary signals in [Algebra And Arithmetic, Sorting And Ordering, Cryptography And Encoding].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 15 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Case sensitivity and normalization; Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: up to three words before the keyword and up to five words after the keyword, all within the same | • R lines containing the reference text to be searched against. Lines may contain up to 80
