# 2021 - Labyrinth (labyrinth)

- Problem ID: 180
- Legacy difficulty: 4
- Modeled difficulty: L3 tricky (score 9/15, raw 9, P3/D2/A2/S2/E0)
- Points: 100
- Extraction: pdftotext (quality 94.84)

- Core objective: this is primarily a Recursion And Backtracking problem (L3 tricky, score 9/15; legacy 4/4, 100 points) with tags [mazes] and secondary signals in [Simulation And State, Algebra And Arithmetic, Strings And Text Processing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 25 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Graph Search using Array List, Graph Adjacency List, Queue Or Stack; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(V+E) traversal per test case, with linear memory in graph size. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Infinite loops or repeated work due to missing visited/stop guards.
- Edge-case checklist: Termination conditions and visited-state management.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: The Minotaur will always seek to reduce the straight-line distance between him and Theseus. | between himself and Theseus. | If the only moves available to the Minotaur would increase the distance between himself and Theseus,
