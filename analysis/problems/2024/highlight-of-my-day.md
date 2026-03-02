# 2024 - Highlight of My Day (highlight-of-my-day)

- Problem ID: 347
- Legacy difficulty: 4
- Modeled difficulty: L3 tricky (score 8/15, raw 8, P3/D0/A1/S3/E1)
- Points: 90
- Extraction: pdftotext (quality 94.44)

- Core objective: this is primarily a Algebra And Arithmetic problem (L3 tricky, score 8/15; legacy 4/4, 90 points) with tags [algebra, arrays, lockheed-martin] and secondary signals in [Arrays And Indexing, Dates And Time, Sorting And Ordering].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 38 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: highlighting. Each element of this array contains three integer values, between 0 and 255 inclusive, | • If the pixel is part of the background but is adjacent - including diagonally - to at least one | (R,G,B) format, where R, G, and B are each integers between 0 and 255 inclusive. | in (R,G,B) format, where R, G, and B are each integers between 0 and 255 inclusive. | where R, G, and B are each integers between 0 and 255 inclusive.
