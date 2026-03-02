# 2022 - Calling All Firefighters (calling-all-firefighters)

- Problem ID: 253
- Legacy difficulty: 4
- Modeled difficulty: L3 tricky (score 7/15, raw 7, P3/D0/A0/S2/E2)
- Points: 100
- Extraction: pdftotext (quality 94.68)

- Core objective: this is primarily a Algebra And Arithmetic problem (L3 tricky, score 7/15; legacy 4/4, 100 points) with tags [lockheed-martin] and secondary signals in [Strings And Text Processing, Simulation And State, Sorting And Ordering].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 32 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Zero-value handling; Tie-breaking rules.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: mountains or other features that block a direct line of sight between a signal tower and a | the signal from the tower will be at least partially blocked, which will interfere with communications | • H lines, each containing up to W characters, representing a cross section of a topographical | • If at least one command post is in a viable location, print the list of the numbers representing
