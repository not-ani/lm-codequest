# 2023 - Round It Out (round-it-out)

- Problem ID: 313
- Legacy difficulty: 3
- Modeled difficulty: L2 standard (score 6/15, raw 6, P3/D1/A1/S1/E0)
- Points: 65
- Extraction: ocr_tesseract (quality 95)

- Core objective: this is primarily a Algebra And Arithmetic problem (L2 standard, score 6/15; legacy 3/4, 65 points) with tags [algebra, resource-packet] and secondary signals in [Strings And Text Processing, Cryptography And Encoding, Arrays And Indexing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 21 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Number Theory using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Zero-value handling.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: denominations less than one hundredth of its main unit. If a number is excessively precise, we need to | 0.2 rounds down to 0; 0.8 rounds up to 1. However, 0.5 is the midpoint between 0 and 1; with the "half | to pay attention to more precise values; 0.500000000001 rounds up to 1.
