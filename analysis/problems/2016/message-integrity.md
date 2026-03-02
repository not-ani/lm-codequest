# 2016 - Message Integrity (message-integrity)

- Problem ID: 81
- Legacy difficulty: 3
- Modeled difficulty: L3 tricky (score 7/15, raw 7, P2/D3/A1/S0/E1)
- Points: 25
- Extraction: ocr_tesseract (quality 95)

- Core objective: this is primarily a Cryptography And Encoding problem (L3 tricky, score 7/15; legacy 3/4, 25 points) with tags [binary, cryptography] and secondary signals in [Algebra And Arithmetic, Simulation And State, Sorting And Ordering].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 9 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Binary Bit Logic, Encoding Decoding using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~31 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Zero-value handling.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: }1 08 1 1 | | <- P3 | | 1 011 | | <- PB | | 1 @ afi | <- P3 | | 1 of]1 1 | <- P3 | | 1|/e 1 1a <- PB | |}e@ ® @ @ @ @© @© @|8@ @ 1| <- Remainder | }12 @ 1 1 | | <- PB | | 1 @® 1 41 | | <- PB
