# 2021 - Caesar With a Shift (caesar-with-a-shift)

- Problem ID: 171
- Legacy difficulty: 3
- Modeled difficulty: L3 tricky (score 7/15, raw 7, P3/D1/A1/S1/E1)
- Points: 45
- Extraction: pdftotext (quality 89.94)

- Core objective: this is primarily a Cryptography And Encoding problem (L3 tricky, score 7/15; legacy 3/4, 45 points) with tags [cryptography] and secondary signals in [Strings And Text Processing, Simulation And State, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 20 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Binary Bit Logic, Encoding Decoding using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Wrap-around behavior.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: directions. Letters can be shifted between 1 and 25 positions, either left (backwards) or right | The shifts and directions will be presented as sets of numbers; the shifts between 1 and 25 inclusive, | • A list of at least two positive integers between 1 and 25 inclusive, separated by spaces, | • A list of at least two integers, each either 0 or 1 and separated by spaces, representing the
