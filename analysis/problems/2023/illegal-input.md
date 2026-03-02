# 2023 - Illegal Input (illegal-input)

- Problem ID: 303
- Legacy difficulty: 2
- Modeled difficulty: L2 standard (score 5/15, raw 5, P2/D1/A1/S0/E1)
- Points: 5
- Extraction: ocr_tesseract (quality 88.83)

- Core objective: this is primarily a Strings And Text Processing problem (L2 standard, score 5/15; legacy 2/4, 5 points) with tags [lockheed-martin, resource-packet, strings] and secondary signals in [Simulation And State, Algebra And Arithmetic, Data Management And Aggregation].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 8 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Record Aggregation using Array List, Hash Map; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: common attack vectors, listed below. For each of these vectors, the phrase <ANY> represents any text | e's <ANY> -- | e ${<ANY>} | e $(<ANY>) | e <script (case-insensitive)
