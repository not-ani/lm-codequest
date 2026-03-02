# 2019 - Bird Watching (bird-watching)

- Problem ID: 13
- Legacy difficulty: 4
- Modeled difficulty: L4 hard (score 12/15, raw 12, P3/D2/A2/S3/E2)
- Points: 200
- Extraction: ocr_tesseract (quality 95)

- Core objective: this is primarily a Machine Learning And Classification problem (L4 hard, score 12/15; legacy 4/4, 200 points) with tags [machine-learning, resource-packet] and secondary signals in [Geometry And Trigonometry, Algebra And Arithmetic, Strings And Text Processing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 41 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Graph Search, Sorting Ordering using Array List, Graph Adjacency List, Queue Or Stack, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(V+E) traversal per test case, with linear memory in graph size. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Wrong tie-break ordering relative to problem statement rules.
- Edge-case checklist: Tie-breaking rules; Stable tie handling in sorted output; Termination conditions and visited-state management.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: and shows you there is an apparent correlation between certain measurements and a bird's family: | algorithm works by calculating the "distance" between an unknown datum point and each known data | In this problem, your algorithm should calculate the distance between the given unknown data point | The formula for calculating distance between N-dimensional points is as follows:
