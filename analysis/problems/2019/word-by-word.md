# 2019 - Word by Word (word-by-word)

- Problem ID: 131
- Legacy difficulty: 4
- Modeled difficulty: L4 hard (score 10/15, raw 10, P3/D2/A2/S2/E1)
- Points: 300
- Extraction: pdftotext (quality 94.04)

- Core objective: this is primarily a Cryptography And Encoding problem (L4 hard, score 10/15; legacy 4/4, 300 points) with tags [cryptography, data-management] and secondary signals in [Data Management And Aggregation, Algebra And Arithmetic, Strings And Text Processing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 13 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Encoding Decoding, Graph Search, Sorting Ordering using Array List, Graph Adjacency List, Queue Or Stack, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(V+E) traversal per test case, with linear memory in graph size. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Wrong tie-break ordering relative to problem statement rules.
- Edge-case checklist: Stable tie handling in sorted output; Termination conditions and visited-state management.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: o The range is the difference between the longest word length and the shortest
