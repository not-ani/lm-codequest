# 2019 - Stalling Out (stalling-out)

- Problem ID: 114
- Legacy difficulty: 2
- Modeled difficulty: L1 quick-win (score 3/15, raw 3, P1/D0/A0/S1/E1)
- Points: 40
- Extraction: pdftotext (quality 87.27)

- Core objective: this is primarily a Simulation And State problem (L1 quick-win, score 3/15; legacy 2/4, 40 points) with tags [logic] and secondary signals in [Algebra And Arithmetic, Data Management And Aggregation, Cryptography And Encoding].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 10 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: • If the average angle of attack reported by the sensors is at least 2.0° | • If the average angle of attack reported by the sensors is less than 2.0° higher than the | trusted. If, at any point, the difference between the two sensor readings exceeds 5.0°, the system | • If the difference between the sensor readings is greater than 5.0° | • Otherwise, if the average sensor reading is at least 2.0° greater than the critical angle of attack,
