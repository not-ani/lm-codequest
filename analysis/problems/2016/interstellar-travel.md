# 2016 - Interstellar Travel (interstellar-travel)

- Problem ID: 66
- Legacy difficulty: 4
- Modeled difficulty: L4 hard (score 12/15, raw 12, P3/D2/A3/S3/E1)
- Points: 75
- Extraction: ocr_tesseract (quality 95)

- Core objective: this is primarily a Recursion And Backtracking problem (L4 hard, score 12/15; legacy 4/4, 75 points) with tags [mazes] and secondary signals in [Simulation And State, Algebra And Arithmetic, Dates And Time].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 32 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Graph Search, Grid Simulation, Record Aggregation using Array List, Graph Adjacency List, Hash Map, Queue Or Stack, State Variables; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(V+E) traversal per test case, with linear memory in graph size. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Incorrect state transition order causing subtle coordinate/state bugs.
- Edge-case checklist: Direction/state update order (turn vs move) correctness; Cross-boundary transitions (day/month/year rollover); Termination conditions and visited-state management.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: high, confidence: 0.99).

- Output profile: Multi-line structured output; preserve row/line boundaries exactly.
