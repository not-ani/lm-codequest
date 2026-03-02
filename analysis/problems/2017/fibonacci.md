# 2017 - Fibonacci (fibonacci)

- Problem ID: 46
- Legacy difficulty: 2
- Modeled difficulty: L3 tricky (score 9/15, raw 9, P3/D2/A2/S2/E0)
- Points: 55
- Extraction: ocr_tesseract (quality 79.22)

- Core objective: this is primarily a Recursion And Backtracking problem (L3 tricky, score 9/15; legacy 2/4, 55 points) with tags [recursion] and secondary signals in [Simulation And State, Algebra And Arithmetic, Arrays And Indexing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 12 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Recursion Backtracking using Array List, Recursion Stack; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Use pruning/memoization where possible; naive recursion can blow up quickly. Estimated solve window is ~22 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Infinite loops or repeated work due to missing visited/stop guards.
- Edge-case checklist: Termination conditions and visited-state management.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: determine the value. The number will be less than or equal to 90. | format <POSITION> = <VALUE>.
