# 2022 - Synaptic Server (synaptic-server)

- Problem ID: 247
- Legacy difficulty: 4
- Modeled difficulty: L2 standard (score 5/15, raw 5, P3/D0/A0/S1/E1)
- Points: 70
- Extraction: pdftotext (quality 93.72)

- Core objective: this is primarily a Algebra And Arithmetic problem (L2 standard, score 5/15; legacy 4/4, 70 points) with tags [lockheed-martin, machine-learning, resource-packet] and secondary signals in [Machine Learning And Classification, Simulation And State, Strings And Text Processing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 17 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: between layers. | numbers between 0.0 and 1.0 inclusive; each number in the list represents the grayscale value of a | • A line containing a positive integer greater than or equal to 3, L, representing the number of | • A line containing 64 decimal numbers between 0.0 and 1.0 inclusive and separated by spaces,
