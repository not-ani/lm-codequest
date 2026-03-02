# 2019 - Mayan Math (mayan-math)

- Problem ID: 80
- Legacy difficulty: 3
- Modeled difficulty: L2 standard (score 5/15, raw 5, P1/D1/A1/S0/E2)
- Points: 75
- Extraction: pdftotext (quality 95)

- Core objective: this is primarily a Algebra And Arithmetic problem (L2 standard, score 5/15; legacy 3/4, 75 points) with tags [algebra] and secondary signals in [Cryptography And Encoding, Sorting And Ordering, Dates And Time].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 7 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Binary Bit Logic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~31 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Zero-value handling; Negative numbers/sign handling.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: represents a value ten times greater than the digit before 5 6 7 8 9 | was drawn as two dots stacked on top of each other. For numbers less than 400, the upper number | between 400 and 7,999 (inclusive), three numbers would be stacked; the top most number multiplied | containing a non-negative integer less than 160,000.
