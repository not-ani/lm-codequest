# 2020 - Factorial (factorial)

- Problem ID: 44
- Legacy difficulty: 2
- Modeled difficulty: L2 standard (score 5/15, raw 5, P1/D2/A2/S0/E0)
- Points: 15
- Extraction: ocr_tesseract (quality 73.17)

- Core objective: this is primarily a Recursion And Backtracking problem (L2 standard, score 5/15; legacy 2/4, 15 points) with tags [recursion] and secondary signals in [Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 6 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Recursion Backtracking using Array List, Recursion Stack; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Use pruning/memoization where possible; naive recursion can blow up quickly. Estimated solve window is ~18 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Infinite loops or repeated work due to missing visited/stop guards.
- Edge-case checklist: Termination conditions and visited-state management.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: and all positive integers less than it. For example, 3! is equal to 1*2*3 =6. a
