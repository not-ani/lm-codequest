# 2019 - Monty Hall (monty-hall)

- Problem ID: 88
- Legacy difficulty: 3
- Modeled difficulty: L2 standard (score 5/15, raw 5, P3/D0/A0/S1/E1)
- Points: 170
- Extraction: pdftotext (quality 94.6)

- Core objective: this is primarily a Algebra And Arithmetic problem (L2 standard, score 5/15; legacy 3/4, 170 points) with tags [resource-packet] and secondary signals in [Simulation And State, Sorting And Ordering, Cryptography And Encoding].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 12 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Zero-value handling; Tie-breaking rules.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: the 67% correct chance once shared between the two unselected doors to the single remaining door. | The game will start with a number of doors (greater than 3). As before, only one door actually contains
