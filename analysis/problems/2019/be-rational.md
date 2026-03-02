# 2019 - Be Rational (be-rational)

- Problem ID: 12
- Legacy difficulty: 4
- Modeled difficulty: L2 standard (score 5/15, raw 5, P2/D1/A1/S1/E0)
- Points: 180
- Extraction: pdftotext (quality 95)

- Core objective: this is primarily a Algebra And Arithmetic problem (L2 standard, score 5/15; legacy 4/4, 180 points) with tags [resource-packet] and secondary signals in [Cryptography And Encoding, Geometry And Trigonometry, Arrays And Indexing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 10 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Binary Bit Logic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~52 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Tie-breaking rules.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: Multiple test cases indicate linear-per-case runtime expectations.
