# 2018 - Dominating Disney (dominating-disney)

- Problem ID: 37
- Legacy difficulty: 4
- Modeled difficulty: L2 standard (score 6/15, raw 6, P1/D2/A2/S0/E1)
- Points: 100
- Extraction: ocr_tesseract (quality 84.89)

- Core objective: this is primarily a Recursion And Backtracking problem (L2 standard, score 6/15; legacy 4/4, 100 points) with tags [mazes] and secondary signals in [Strings And Text Processing, Algebra And Arithmetic, Sorting And Ordering].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 9 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Graph Search using Array List, Graph Adjacency List, Queue Or Stack; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(V+E) traversal per test case, with linear memory in graph size. Estimated solve window is ~52 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Infinite loops or repeated work due to missing visited/stop guards.
- Edge-case checklist: Termination conditions and visited-state management.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: Your family is going to Disney World in Orlando, FL during the busiest time of the year, so it's up to you | the amount of time it takes to walk each path. If there is ever a tie between two or more paths, choose | the path that starts with the smallest Path #. For example, if Path #1 > Path #2 > Path #4 > Path #6 | takes the same amount of time as Path #7 > Path #6 > Path #4 > Path #2, you should choose the first | with Path #1's time and ending with Path #7's. All path times will be greater than 0. | attractions. If the fastest path is through Path #1 > Path #2 > Path #3 > Path #5 > Path #6, then you
