# 2025 - Mainframe Word Length (mainframe-word-length)

- Problem ID: 370
- Legacy difficulty: 2
- Modeled difficulty: L3 tricky (score 8/15, raw 8, P3/D1/A1/S1/E2)
- Points: 35
- Extraction: ocr_tesseract (quality 93.94)

- Core objective: this is primarily a Cryptography And Encoding problem (L3 tricky, score 8/15; legacy 2/4, 35 points) with tags [binary] and secondary signals in [Dates And Time, Strings And Text Processing, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 15 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Binary Bit Logic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~19 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Negative numbers/sign handling; Tie-breaking rules.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: e Aline containing a positive integer between 4 and 44 inclusive, representing the number of bits | e A line containing between two and ten [inclusive] non-negative integers, separated by spaces | e The word "TRUE" if every provided input value is less than or equal to the maximum unsigned | integer value, or the word "FALSE" if at least one input value is greater than the maximum
