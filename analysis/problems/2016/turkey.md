# 2016 - Turkey (turkey)

- Problem ID: 123
- Legacy difficulty: 3
- Modeled difficulty: L3 tricky (score 9/15, raw 9, P3/D0/A1/S3/E2)
- Points: 55
- Extraction: ocr_tesseract (quality 95)

- Core objective: this is primarily a Sports And Game Logic problem (L3 tricky, score 9/15; legacy 3/4, 55 points) with tags [sports] and secondary signals in [Strings And Text Processing, Algebra And Arithmetic, Cryptography And Encoding].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 13 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Zero-value handling; Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: the remaining pins are discarded, and a fresh Set of pins is set up to start the next frame. The only
