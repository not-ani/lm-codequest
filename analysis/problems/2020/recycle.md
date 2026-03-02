# 2020 - Recycle! (recycle)

- Problem ID: 199
- Legacy difficulty: 2
- Modeled difficulty: L2 standard (score 5/15, raw 5, P2/D0/A0/S1/E2)
- Points: 10
- Extraction: pdftotext (quality 83.22)

- Core objective: this is primarily a Algebra And Arithmetic problem (L2 standard, score 5/15; legacy 2/4, 10 points) with tags [money] and secondary signals in [Simulation And State, Sorting And Ordering, Cryptography And Encoding].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 11 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Zero-value handling; Negative numbers/sign handling; Empty input or empty strings.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: Multiple test cases indicate linear-per-case runtime expectations.
