# 2020 - Mars Vacation (mars-vacation)

- Problem ID: 78
- Legacy difficulty: 3
- Modeled difficulty: L2 standard (score 4/15, raw 4, P3/D0/A0/S1/E0)
- Points: 45
- Extraction: pdftotext (quality 81.4)

- Core objective: this is primarily a Geometry And Trigonometry problem (L2 standard, score 4/15; legacy 3/4, 45 points) with tags [trigonometry] and secondary signals in [Simulation And State, Algebra And Arithmetic, Cryptography And Encoding].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 12 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: conjunction occurs whenever the angle between a line from Earth to Mars and a line from Earth to the | Sun is less than two degrees. | communication between Earth and Mars or the .
