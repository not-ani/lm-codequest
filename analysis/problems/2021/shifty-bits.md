# 2021 - Shifty Bits (shifty-bits)

- Problem ID: 187
- Legacy difficulty: 4
- Modeled difficulty: L3 tricky (score 7/15, raw 7, P3/D1/A1/S1/E1)
- Points: 135
- Extraction: pdftotext (quality 94.76)

- Core objective: this is primarily a Cryptography And Encoding problem (L3 tricky, score 7/15; legacy 4/4, 135 points) with tags [binary, lockheed-martin] and secondary signals in [Strings And Text Processing, Arrays And Indexing, Simulation And State].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 21 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Binary Bit Logic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Zero-value handling; Negative numbers/sign handling.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: scientific notation (as shown below) if the absolute value is greater than 99999.99999 or less than
