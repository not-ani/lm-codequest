# 2018 - Are Eucliding Me? (are-eucliding-me)

- Problem ID: 8
- Legacy difficulty: 3
- Modeled difficulty: L2 standard (score 6/15, raw 6, P2/D2/A2/S0/E0)
- Points: 75
- Extraction: ocr_tesseract (quality 86.06)

- Core objective: this is primarily a Algebra And Arithmetic problem (L2 standard, score 6/15; legacy 3/4, 75 points) with tags [recursion] and secondary signals in [Recursion And Backtracking, Data Management And Aggregation, Dates And Time].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 7 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Number Theory, Record Aggregation, Recursion Backtracking using Array List, Hash Map, Recursion Stack; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Use pruning/memoization where possible; naive recursion can blow up quickly. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Infinite loops or repeated work due to missing visited/stop guards.
- Edge-case checklist: Termination conditions and visited-state management.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Multi-line structured output; preserve row/line boundaries exactly.
- Constraint signals: 2. Subtract to obtain the difference between the two. | e Two integers separated by a single comma. Both numbers will be greater than or equal to 2, | and less than or equal to 1,000,000.
