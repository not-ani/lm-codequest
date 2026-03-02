# 2024 - Seeing Red and Black (seeing-red-and-black)

- Problem ID: 356
- Legacy difficulty: 4
- Modeled difficulty: L4 hard (score 12/15, raw 12, P3/D3/A2/S2/E2)
- Points: 100
- Extraction: pdftotext (quality 94.2)

- Core objective: this is primarily a Simulation And State problem (L4 hard, score 12/15; legacy 4/4, 100 points) with tags [data-management, lockheed-martin, resource-packet] and secondary signals in [Data Management And Aggregation, Strings And Text Processing, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 29 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Binary Bit Logic, Graph Search using Array List, Graph Adjacency List, Queue Or Stack; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(V+E) traversal per test case, with linear memory in graph size. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Infinite loops or repeated work due to missing visited/stop guards.
- Edge-case checklist: Duplicate entries or repeated values; Termination conditions and visited-state management.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: each contain up to two child nodes: one left, and one right. Given any parent node, the left child and its | descendants contain only values less than that of the parent; the right child and its descendants | contain values greater than the parent. As a result, locating any node within the tree is a simple | • X lines, each containing a command string as described below, and a positive integer less than
