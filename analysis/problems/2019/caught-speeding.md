# 2019 - Caught Speeding (caught-speeding)

- Problem ID: 20
- Legacy difficulty: 2
- Modeled difficulty: L2 standard (score 4/15, raw 4, P2/D1/A1/S0/E0)
- Points: 15
- Extraction: pdftotext (quality 75.9)

- Core objective: this is primarily a Simulation And State problem (L2 standard, score 4/15; legacy 2/4, 15 points) with tags [logic] and secondary signals in [Cryptography And Encoding, Algebra And Arithmetic, Dates And Time].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 8 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Binary Bit Logic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: • If your speed is between 61 and 80 inclusive, you get a small ticket. | If today is your birthday, all of these numbers are increased by 5 (for example, you can drive up to 65
