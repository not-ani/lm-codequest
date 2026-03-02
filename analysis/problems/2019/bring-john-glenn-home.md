# 2019 - Bring John Glenn Home (bring-john-glenn-home)

- Problem ID: 192
- Legacy difficulty: 4
- Modeled difficulty: L3 tricky (score 9/15, raw 9, P3/D1/A1/S3/E1)
- Points: 210
- Extraction: pdftotext (quality 90.18)

- Core objective: this is primarily a Algebra And Arithmetic problem (L3 tricky, score 9/15; legacy 4/4, 210 points) with tags [algebra, cryptography] and secondary signals in [Cryptography And Encoding, Data Management And Aggregation, Geometry And Trigonometry].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 12 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Encoding Decoding, Grid Simulation, Record Aggregation using Array List, Hash Map, State Variables; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Incorrect state transition order causing subtle coordinate/state bugs.
- Edge-case checklist: Zero-value handling; Direction/state update order (turn vs move) correctness.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: Multiple test cases indicate linear-per-case runtime expectations.
