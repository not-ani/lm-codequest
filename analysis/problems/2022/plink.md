# 2022 - Plink (plink)

- Problem ID: 251
- Legacy difficulty: 4
- Modeled difficulty: L4 hard (score 11/15, raw 11, P3/D2/A2/S2/E2)
- Points: 85
- Extraction: pdftotext (quality 94.12)

- Core objective: this is primarily a Recursion And Backtracking problem (L4 hard, score 11/15; legacy 4/4, 85 points) with tags [machine-learning, mazes, resource-packet] and secondary signals in [Machine Learning And Classification, Algebra And Arithmetic, Sports And Game Logic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 16 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Graph Search, Record Aggregation using Array List, Graph Adjacency List, Hash Map, Queue Or Stack; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(V+E) traversal per test case, with linear memory in graph size. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Infinite loops or repeated work due to missing visited/stop guards.
- Edge-case checklist: Tie-breaking rules; Termination conditions and visited-state management.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: 4> | 3 <6 | 9 <1 2 | 5 8> 10 7 | <4 4> | <3 6 3 6> | <9 1 2 9 1 2> | <5 8 10 7 5 8 10 7>
