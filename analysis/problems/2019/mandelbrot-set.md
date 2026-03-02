# 2019 - Mandelbrot Set (mandelbrot-set)

- Problem ID: 76
- Legacy difficulty: 3
- Modeled difficulty: L2 standard (score 6/15, raw 6, P2/D2/A2/S0/E0)
- Points: 140
- Extraction: pdftotext (quality 95)

- Core objective: this is primarily a Algebra And Arithmetic problem (L2 standard, score 6/15; legacy 3/4, 140 points) with tags [algebra, recursion] and secondary signals in [Recursion And Backtracking, Simulation And State, Data Management And Aggregation].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 9 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Record Aggregation, Recursion Backtracking using Array List, Hash Map, Recursion Stack; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Use pruning/memoization where possible; naive recursion can blow up quickly. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Infinite loops or repeated work due to missing visited/stop guards.
- Edge-case checklist: Termination conditions and visited-state management.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: of iterations (𝑛) we can perform before the absolute value of 𝑍 (|𝑍𝑛 |) becomes greater than a specified | So at 𝑛 = 4, we see that the value of |𝑍| > 100. This means that for this value of 𝑐, the function has
