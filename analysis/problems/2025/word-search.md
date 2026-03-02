# 2025 - Word Search (word-search)

- Problem ID: 387
- Legacy difficulty: 4
- Modeled difficulty: L4 hard (score 12/15, raw 12, P3/D3/A2/S3/E1)
- Points: 130
- Extraction: ocr_tesseract (quality 95)

- Core objective: this is primarily a Strings And Text Processing problem (L4 hard, score 12/15; legacy 4/4, 130 points) with tags [mazes, sports, strings] and secondary signals in [Recursion And Backtracking, Sports And Game Logic, Simulation And State].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 20 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Graph Search, Grid Simulation using Array List, Graph Adjacency List, Queue Or Stack, State Variables; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(V+E) traversal per test case, with linear memory in graph size. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Incorrect state transition order causing subtle coordinate/state bugs.
- Edge-case checklist: Duplicate entries or repeated values; Direction/state update order (turn vs move) correctness; Termination conditions and visited-state management.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: between words, as is done here with the shared E, S, and T between QUEST and THESE. | e N lines, each containing a word in uppercase letters at least five letters long.
