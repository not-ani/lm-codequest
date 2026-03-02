# 2021 - Race to the Finish (race-to-the-finish)

- Problem ID: 185
- Legacy difficulty: 4
- Modeled difficulty: L4 hard (score 11/15, raw 11, P3/D2/A2/S3/E1)
- Points: 130
- Extraction: pdftotext (quality 87.67)

- Core objective: this is primarily a Recursion And Backtracking problem (L4 hard, score 11/15; legacy 4/4, 130 points) with tags [mazes] and secondary signals in [Simulation And State, Strings And Text Processing, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 41 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Graph Search, Grid Simulation using Array List, Graph Adjacency List, Queue Or Stack, State Variables; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(V+E) traversal per test case, with linear memory in graph size. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Incorrect state transition order causing subtle coordinate/state bugs.
- Edge-case checklist: Direction/state update order (turn vs move) correctness; Termination conditions and visited-state management.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: Multiple test cases indicate linear-per-case runtime expectations.
