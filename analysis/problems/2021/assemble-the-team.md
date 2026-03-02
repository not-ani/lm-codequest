# 2021 - Assemble the Team (assemble-the-team)

- Problem ID: 169
- Legacy difficulty: 3
- Modeled difficulty: L2 standard (score 6/15, raw 6, P2/D1/A1/S1/E1)
- Points: 40
- Extraction: pdftotext (quality 88.81)

- Core objective: this is primarily a Sorting And Ordering problem (L2 standard, score 6/15; legacy 3/4, 40 points) with tags [sorting] and secondary signals in [Strings And Text Processing, Algebra And Arithmetic, Data Management And Aggregation].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 10 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Record Aggregation, Sorting Ordering using Array List, Hash Map, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Wrong tie-break ordering relative to problem statement rules.
- Edge-case checklist: Tie-breaking rules; Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: records you have access to associate those letters with a numeric score between 1 and 100, inclusive. | need to ensure that the maximum difference in personality scores between any two members of your | team is no greater than 10. At the same time, you need to select as many team members as possible
