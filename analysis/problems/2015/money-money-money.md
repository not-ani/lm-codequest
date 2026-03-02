# 2015 - Money, Money, Money (money-money-money)

- Problem ID: 86
- Legacy difficulty: 2
- Modeled difficulty: L4 hard (score 10/15, raw 10, P3/D2/A2/S2/E1)
- Points: 20
- Extraction: ocr_tesseract (quality 86.22)

- Core objective: this is primarily a Sorting And Ordering problem (L4 hard, score 10/15; legacy 2/4, 20 points) with tags [sorting] and secondary signals in [Algebra And Arithmetic, Strings And Text Processing, Data Management And Aggregation].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 19 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Graph Search, Sorting Ordering using Array List, Graph Adjacency List, Queue Or Stack, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(V+E) traversal per test case, with linear memory in graph size. Estimated solve window is ~22 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Wrong tie-break ordering relative to problem statement rules.
- Edge-case checklist: Stable tie handling in sorted output; Termination conditions and visited-state management.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Multi-line structured output; preserve row/line boundaries exactly.
- Constraint signals: <PER_CAPITA_INCOME> <YEAR>
