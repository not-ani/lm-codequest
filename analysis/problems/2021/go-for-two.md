# 2021 - Go For Two (go-for-two)

- Problem ID: 179
- Legacy difficulty: 2
- Modeled difficulty: L1 quick-win (score 3/15, raw 3, P1/D1/A1/S0/E0)
- Points: 5
- Extraction: pdftotext (quality 89.61)

- Core objective: this is primarily a Sports And Game Logic problem (L1 quick-win, score 3/15; legacy 2/4, 5 points) with tags [lockheed-martin, sports] and secondary signals in [Algebra And Arithmetic, Data Management And Aggregation, Cryptography And Encoding].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 8 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Record Aggregation using Array List, Hash Map; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Negative numbers/sign handling.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: point by kicking the ball between the goal posts at the end of the field, or an extra two points by
