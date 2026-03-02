# 2017 - A Virtual Issue (a-virtual-issue)

- Problem ID: 1
- Legacy difficulty: 3
- Modeled difficulty: L5 brutal (score 13/15, raw 13, P3/D2/A2/S3/E3)
- Points: 85
- Extraction: ocr_tesseract (quality 95)

- Core objective: this is primarily a Algebra And Arithmetic problem (L5 brutal, score 13/15; legacy 3/4, 85 points) with tags [machine-learning] and secondary signals in [Machine Learning And Classification, Dates And Time].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 12 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Graph Search using Array List, Graph Adjacency List, Queue Or Stack; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(V+E) traversal per test case, with linear memory in graph size. Estimated solve window is ~39 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Tie-breaking rules; Cross-boundary transitions (day/month/year rollover); Termination conditions and visited-state management.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Multi-line structured output; preserve row/line boundaries exactly.
- Constraint signals: Since your VR program would like to have at least 90 frames per second, the target time per frame is: | 1. If the last frame was critical (greater than the high threshold], reduce the quality level by 2. | 2. Otherwise, if the last frarne was greater than the extrapolate threshold, calculate the linear | of those two values is greater than the high threshold, reduce the quality level by 2. | 3. Otherwise, if all three of the previous frames have values less than the low threshold, increase | o Aninteger ranging between 1 and 10 representing the current quality level.
