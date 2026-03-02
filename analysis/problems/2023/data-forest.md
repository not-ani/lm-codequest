# 2023 - Data Forest (data-forest)

- Problem ID: 312
- Legacy difficulty: 3
- Modeled difficulty: L4 hard (score 10/15, raw 10, P2/D3/A3/S0/E2)
- Points: 45
- Extraction: ocr_tesseract (quality 95)

- Core objective: this is primarily a Strings And Text Processing problem (L4 hard, score 10/15; legacy 3/4, 45 points) with tags [data-management, recursion, sorting, strings] and secondary signals in [Sorting And Ordering, Recursion And Backtracking, Data Management And Aggregation].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 8 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Binary Bit Logic, Graph Search, Recursion Backtracking, Sorting Ordering using Array List, Graph Adjacency List, Queue Or Stack, Recursion Stack, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(V+E) traversal per test case, with linear memory in graph size. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Wrong tie-break ordering relative to problem statement rules; Infinite loops or repeated work due to missing visited/stop guards.
- Edge-case checklist: Stable tie handling in sorted output; Termination conditions and visited-state management.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: have up to two child nodes: a left child and a right child. The left child {and its descendants) must have | values less than the parent node's value; the right child (and its descendants} have values greater than | you find them. The tree on the left is much shorter; it will only take two comparisons at most to locate | Spaces should be printed at the beginning of each line and between each number, in multiples of | three, to ensure that each parent node is positioned directly between both of its children. | containing a list of unique integers with values between 0 and 999 inclusive, separated by spaces. The | number of integers in each line will equal 2% — 1 for an undisclosed integer value of N between 1 and
