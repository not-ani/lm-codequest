# 2019 - Diode Dance (diode-dance)

- Problem ID: 34
- Legacy difficulty: 4
- Modeled difficulty: L4 hard (score 12/15, raw 12, P3/D2/A2/S3/E2)
- Points: 230
- Extraction: pdftotext (quality 94.52)

- Core objective: this is primarily a Arrays And Indexing problem (L4 hard, score 12/15; legacy 4/4, 230 points) with tags [arrays] and secondary signals in [Simulation And State, Dates And Time, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 32 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Graph Search using Array List, Graph Adjacency List, Queue Or Stack; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(V+E) traversal per test case, with linear memory in graph size. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Negative numbers/sign handling; Cross-boundary transitions (day/month/year rollover); Termination conditions and visited-state management.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: Multiple test cases indicate linear-per-case runtime expectations.
