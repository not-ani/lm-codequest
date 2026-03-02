# 2015 - Word Worm (word-worm)

- Problem ID: 132
- Legacy difficulty: 3
- Modeled difficulty: L3 tricky (score 9/15, raw 9, P3/D2/A2/S2/E0)
- Points: 40
- Extraction: ocr_tesseract (quality 82.33)

- Core objective: this is primarily a Strings And Text Processing problem (L3 tricky, score 9/15; legacy 3/4, 40 points) with tags [arrays, strings] and secondary signals in [Arrays And Indexing, Simulation And State, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 24 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Graph Search using Array List, Graph Adjacency List, Queue Or Stack; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(V+E) traversal per test case, with linear memory in graph size. Estimated solve window is ~39 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Infinite loops or repeated work due to missing visited/stop guards.
- Edge-case checklist: Termination conditions and visited-state management.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Multi-line structured output; preserve row/line boundaries exactly.
