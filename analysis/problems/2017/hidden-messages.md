# 2017 - Hidden Messages (hidden-messages)

- Problem ID: 59
- Legacy difficulty: 2
- Modeled difficulty: L2 standard (score 5/15, raw 5, P3/D0/A1/S1/E0)
- Points: 40
- Extraction: ocr_tesseract (quality 80.44)

- Core objective: this is primarily a Cryptography And Encoding problem (L2 standard, score 5/15; legacy 2/4, 40 points) with tags [cryptography] and secondary signals in [Strings And Text Processing, Algebra And Arithmetic, Simulation And State].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 15 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Encoding Decoding using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~19 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Multi-line structured output; preserve row/line boundaries exactly.
- Constraint signals: e There will be no numbers less than 1 or greater than 26.
