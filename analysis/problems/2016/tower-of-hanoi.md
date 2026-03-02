# 2016 - Tower of Hanoi (tower-of-hanoi)

- Problem ID: 122
- Legacy difficulty: 4
- Modeled difficulty: L3 tricky (score 8/15, raw 8, P2/D2/A2/S0/E2)
- Points: 65
- Extraction: ocr_tesseract (quality 85.89)

- Core objective: this is primarily a Recursion And Backtracking problem (L3 tricky, score 8/15; legacy 4/4, 65 points) with tags [recursion] and secondary signals in [Sorting And Ordering, Simulation And State, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 8 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Recursion Backtracking, Sorting Ordering using Array List, Recursion Stack, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~52 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Wrong tie-break ordering relative to problem statement rules; Infinite loops or repeated work due to missing visited/stop guards.
- Edge-case checklist: Stable tie handling in sorted output; Termination conditions and visited-state management.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Multi-line structured output; preserve row/line boundaries exactly.
- Constraint signals: e The next 2 lines should be the disk movementsin the form FromPeg->ToPeg. Since only the | A->B | A->C | B->C | C->B | B->A
