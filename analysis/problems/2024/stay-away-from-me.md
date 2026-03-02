# 2024 - Stay Away From Me (stay-away-from-me)

- Problem ID: 351
- Legacy difficulty: 4
- Modeled difficulty: L3 tricky (score 8/15, raw 8, P3/D2/A2/S0/E1)
- Points: 75
- Extraction: pdftotext (quality 94.84)

- Core objective: this is primarily a Algebra And Arithmetic problem (L3 tricky, score 8/15; legacy 4/4, 75 points) with tags [algebra] and secondary signals in [Cryptography And Encoding, Geometry And Trigonometry].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 9 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Binary Bit Logic, Graph Search using Array List, Graph Adjacency List, Queue Or Stack; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(V+E) traversal per test case, with linear memory in graph size. Estimated solve window is ~52 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Infinite loops or repeated work due to missing visited/stop guards.
- Edge-case checklist: Zero-value handling; Termination conditions and visited-state management.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: Multiple test cases indicate linear-per-case runtime expectations.
