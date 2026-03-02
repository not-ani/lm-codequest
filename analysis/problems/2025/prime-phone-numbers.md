# 2025 - Prime Phone Numbers (prime-phone-numbers)

- Problem ID: 372
- Legacy difficulty: 2
- Modeled difficulty: L1 quick-win (score 3/15, raw 3, P1/D1/A1/S0/E0)
- Points: 20
- Extraction: ocr_tesseract (quality 79.56)

- Core objective: this is primarily a Strings And Text Processing problem (L1 quick-win, score 3/15; legacy 2/4, 20 points) with tags [resource-packet] and secondary signals in [Algebra And Arithmetic, Arrays And Indexing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 8 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Number Theory using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Tie-breaking rules.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: Multiple test cases indicate linear-per-case runtime expectations.
