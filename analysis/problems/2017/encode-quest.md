# 2017 - Encode Quest (encode-quest)

- Problem ID: 40
- Legacy difficulty: 3
- Modeled difficulty: L2 standard (score 5/15, raw 5, P2/D0/A1/S2/E0)
- Points: 75
- Extraction: ocr_tesseract (quality 91.94)

- Core objective: this is primarily a Cryptography And Encoding problem (L2 standard, score 5/15; legacy 3/4, 75 points) with tags [cryptography] and secondary signals in [Strings And Text Processing, Dates And Time, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 9 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Encoding Decoding using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Multi-line structured output; preserve row/line boundaries exactly.
