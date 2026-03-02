# 2020 - Autocorrect (autocorrect)

- Problem ID: 10
- Legacy difficulty: 2
- Modeled difficulty: L3 tricky (score 7/15, raw 7, P3/D1/A1/S1/E1)
- Points: 25
- Extraction: pdftotext (quality 82.43)

- Core objective: this is primarily a Strings And Text Processing problem (L3 tricky, score 7/15; legacy 2/4, 25 points) with tags [lockheed-martin, strings] and secondary signals in [Algebra And Arithmetic, Data Management And Aggregation, Sorting And Ordering].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 21 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Frequency Counting, Sorting Ordering using Array List, Hash Map, Sorted Array; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny. Estimated solve window is ~19 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Wrong tie-break ordering relative to problem statement rules.
- Edge-case checklist: Tie-breaking rules; Stable tie handling in sorted output.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: measuring the Hamming distance between what you typed and a word in the dictionary. | The Hamming distance between two strings of text is the number of character substitutions that need
