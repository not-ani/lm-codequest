# 2019 - Caesar Cipher (caesar-cipher)

- Problem ID: 16
- Legacy difficulty: 3
- Modeled difficulty: L2 standard (score 5/15, raw 5, P3/D0/A1/S1/E0)
- Points: 90
- Extraction: pdftotext (quality 88.9)

- Core objective: this is primarily a Cryptography And Encoding problem (L2 standard, score 5/15; legacy 3/4, 90 points) with tags [cryptography] and secondary signals in [Strings And Text Processing, Algebra And Arithmetic, Sorting And Ordering].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 14 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Encoding Decoding using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Tie-breaking rules.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: Multiple test cases indicate linear-per-case runtime expectations.
