# 2018 - Piecewise Encrypter (piecewise-encrypter)

- Problem ID: 99
- Legacy difficulty: 3
- Modeled difficulty: L2 standard (score 4/15, raw 4, P1/D1/A1/S0/E1)
- Points: 65
- Extraction: ocr_tesseract (quality 85.33)

- Core objective: this is primarily a Cryptography And Encoding problem (L2 standard, score 4/15; legacy 3/4, 65 points) with tags [cryptography, logic] and secondary signals in [Simulation And State, Strings And Text Processing, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 6 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Encoding Decoding, Number Theory, Record Aggregation using Array List, Hash Map; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~31 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: x-5 if x<-2 | text. You will be given a set of alphabetic letters to x ss if me SK<6 | less than the value itself. Multiply it by 2. | rule is greater than 26, divide the number by 26 and use the remainder to determine which letter it
