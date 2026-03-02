# 2024 - Breaking the Unbreakable (breaking-the-unbreakable)

- Problem ID: 348
- Legacy difficulty: 4
- Modeled difficulty: L4 hard (score 10/15, raw 10, P3/D1/A2/S3/E1)
- Points: 80
- Extraction: pdftotext (quality 94.84)

- Core objective: this is primarily a Cryptography And Encoding problem (L4 hard, score 10/15; legacy 4/4, 80 points) with tags [cryptography, resource-packet] and secondary signals in [Strings And Text Processing, Simulation And State, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 28 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Encoding Decoding, Frequency Counting, Number Theory using Array List, Hash Map; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: up the same way each time. By identifying the distance between the start points of these repeated | Our common factors between these gaps are then 1, 2, 3, 4, and 6; we can discount 1 and 2 as possible | groups of repeated letters, each of at least three letters or more. Identify the lengths of the smallest | gaps between each set of groups, and find the factors of those lengths. The most common factor
