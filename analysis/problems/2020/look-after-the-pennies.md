# 2020 - Look After The Pennies (look-after-the-pennies)

- Problem ID: 75
- Legacy difficulty: 2
- Modeled difficulty: L2 standard (score 5/15, raw 5, P3/D0/A0/S1/E1)
- Points: 25
- Extraction: pdftotext (quality 81.73)

- Core objective: this is primarily a Algebra And Arithmetic problem (L2 standard, score 5/15; legacy 2/4, 25 points) with tags [money] and secondary signals in [Strings And Text Processing, Cryptography And Encoding, Arrays And Indexing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 17 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~19 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Zero-value handling; Tie-breaking rules.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: Multiple test cases indicate linear-per-case runtime expectations.
