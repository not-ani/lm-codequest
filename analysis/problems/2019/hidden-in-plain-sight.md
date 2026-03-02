# 2019 - Hidden In Plain Sight (hidden-in-plain-sight)

- Problem ID: 58
- Legacy difficulty: 3
- Modeled difficulty: L4 hard (score 10/15, raw 10, P1/D2/A2/S2/E3)
- Points: 130
- Extraction: ocr_tesseract (quality 89.94)

- Core objective: this is primarily a Strings And Text Processing problem (L4 hard, score 10/15; legacy 3/4, 130 points) with tags [resource-packet] and secondary signals in [Dates And Time, Cryptography And Encoding, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample appears compact and token-dense. Parsing difficulty is low with 2 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Graph Search using Array List, Graph Adjacency List, Queue Or Stack; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(V+E) traversal per test case, with linear memory in graph size. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Boundary rollover bugs for date/time arithmetic; Infinite loops or repeated work due to missing visited/stop guards.
- Edge-case checklist: Zero-value handling; Negative numbers/sign handling; Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: Multiple test cases indicate linear-per-case runtime expectations.
