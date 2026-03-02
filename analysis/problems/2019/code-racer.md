# 2019 - Code Racer (code-racer)

- Problem ID: 25
- Legacy difficulty: 4
- Modeled difficulty: L4 hard (score 11/15, raw 11, P3/D2/A2/S3/E1)
- Points: 220
- Extraction: pdftotext (quality 93.96)

- Core objective: this is primarily a Sports And Game Logic problem (L4 hard, score 11/15; legacy 4/4, 220 points) with tags [sports] and secondary signals in [Simulation And State, Strings And Text Processing, Dates And Time].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 34 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Graph Search using Array List, Graph Adjacency List, Queue Or Stack; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(V+E) traversal per test case, with linear memory in graph size. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Cross-boundary transitions (day/month/year rollover); Termination conditions and visited-state management.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: most column. This value will be between 1 and W inclusive. | the second, etc. This value will be between 1 and L inclusive. | these lines. 1 represents the left-most column. This value will be between 1 and W
