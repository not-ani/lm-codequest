# 2025 - Piece by Piece (piece-by-piece)

- Problem ID: 385
- Legacy difficulty: 4
- Modeled difficulty: L4 hard (score 10/15, raw 10, P3/D2/A2/S3/E0)
- Points: 100
- Extraction: ocr_tesseract (quality 95)

- Core objective: this is primarily a Data Management And Aggregation problem (L4 hard, score 10/15; legacy 4/4, 100 points) with tags [data-management, lockheed-martin] and secondary signals in [Strings And Text Processing, Arrays And Indexing, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 39 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Binary Bit Logic, Graph Search, Record Aggregation using Array List, Graph Adjacency List, Hash Map, Queue Or Stack; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(V+E) traversal per test case, with linear memory in graph size. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Infinite loops or repeated work due to missing visited/stop guards.
- Edge-case checklist: Termination conditions and visited-state management.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: orientations; using the image above as an example, edge 36, shared between chunks A and B, may | greater than or equal to 2.
