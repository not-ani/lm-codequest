# 2018 - Collatz Conjecture (collatz-conjecture)

- Problem ID: 26
- Legacy difficulty: 2
- Modeled difficulty: L3 tricky (score 9/15, raw 9, P3/D2/A2/S2/E0)
- Points: 50
- Extraction: ocr_tesseract (quality 84)

- Core objective: this is primarily a Recursion And Backtracking problem (L3 tricky, score 9/15; legacy 2/4, 50 points) with tags [recursion] and secondary signals in [Algebra And Arithmetic, Dates And Time, Arrays And Indexing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 12 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Recursion Backtracking using Array List, Recursion Stack; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Use pruning/memoization where possible; naive recursion can blow up quickly. Estimated solve window is ~22 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Infinite loops or repeated work due to missing visited/stop guards.
- Edge-case checklist: Termination conditions and visited-state management.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Multi-line structured output; preserve row/line boundaries exactly.
- Constraint signals: e Asingle positive integer N, which will be greater than or equal to 2, and less than or equal to | e <Start Number>:<Sequence Length>
