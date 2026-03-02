# 2020 - Fibbing Fibonacci, Byteman! (fibbing-fibonacci-byteman)

- Problem ID: 45
- Legacy difficulty: 2
- Modeled difficulty: L2 standard (score 6/15, raw 6, P1/D2/A2/S0/E1)
- Points: 20
- Extraction: pdftotext (quality 82.17)

- Core objective: this is primarily a Recursion And Backtracking problem (L2 standard, score 6/15; legacy 2/4, 20 points) with tags [lockheed-martin, recursion] and secondary signals in [Algebra And Arithmetic, Cryptography And Encoding, Dates And Time].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 8 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Recursion Backtracking using Array List, Recursion Stack; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Use pruning/memoization where possible; naive recursion can blow up quickly. Estimated solve window is ~18 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Infinite loops or repeated work due to missing visited/stop guards.
- Edge-case checklist: Negative numbers/sign handling; Termination conditions and visited-state management.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: associated with completing the task on time; the increasingly large gaps between Fibonacci numbers
