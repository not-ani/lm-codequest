# 2023 - Ellipses... (ellipses)

- Problem ID: 305
- Legacy difficulty: 2
- Modeled difficulty: L4 hard (score 11/15, raw 11, P3/D2/A2/S3/E1)
- Points: 30
- Extraction: ocr_tesseract (quality 87.33)

- Core objective: this is primarily a Algebra And Arithmetic problem (L4 hard, score 11/15; legacy 2/4, 30 points) with tags [algebra, lockheed-martin] and secondary signals in [Geometry And Trigonometry, Simulation And State, Dates And Time].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 21 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Graph Search using Array List, Graph Adjacency List, Queue Or Stack; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(V+E) traversal per test case, with linear memory in graph size. Estimated solve window is ~22 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Cross-boundary transitions (day/month/year rollover); Termination conditions and visited-state management.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: defined by two points, called foci. For each point on the ellipse, the sum of the distances between that
