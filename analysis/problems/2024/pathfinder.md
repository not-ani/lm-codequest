# 2024 - Pathfinder (pathfinder)

- Problem ID: 349
- Legacy difficulty: 4
- Modeled difficulty: L4 hard (score 10/15, raw 10, P3/D2/A3/S2/E0)
- Points: 130
- Extraction: pdftotext (quality 87.34)

- Core objective: this is primarily a Recursion And Backtracking problem (L4 hard, score 10/15; legacy 4/4, 130 points) with tags [lockheed-martin, mazes] and secondary signals in [Simulation And State, Cryptography And Encoding, Strings And Text Processing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 12 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Binary Bit Logic, Graph Search, Recursion Backtracking using Array List, Graph Adjacency List, Queue Or Stack, Recursion Stack; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(V+E) traversal per test case, with linear memory in graph size. Estimated solve window is ~61 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Infinite loops or repeated work due to missing visited/stop guards.
- Edge-case checklist: Termination conditions and visited-state management.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: and there will always be at least one valid path). Paths may not backtrack or cross over each other (in
