# 2018 - Apollo 13 (apollo-13)

- Problem ID: 7
- Legacy difficulty: 3
- Modeled difficulty: L2 standard (score 4/15, raw 4, P2/D0/A0/S0/E2)
- Points: 55
- Extraction: ocr_tesseract (quality 95)

- Core objective: this is primarily a Algebra And Arithmetic problem (L2 standard, score 4/15; legacy 3/4, 55 points) with tags [algebra] and secondary signals in [Simulation And State, Dates And Time, Strings And Text Processing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 8 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~31 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Zero-value handling; Negative numbers/sign handling.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: the oxygen tanks on the spacecraft carrying three | ¢ > ae ae Nee ; | One of the calculations the crew had to make was intended to determine the gimbal angles between | gimbal angles on the x, y, and z axes [respectively]. These values will be between 0.0 and | gimbal angles on the x, y, and z axes [respectively]. These values should be between 000.00 and
