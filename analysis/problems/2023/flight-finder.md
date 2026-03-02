# 2023 - Flight Finder (flight-finder)

- Problem ID: 321
- Legacy difficulty: 4
- Modeled difficulty: L3 tricky (score 9/15, raw 9, P3/D0/A1/S3/E2)
- Points: 100
- Extraction: ocr_tesseract (quality 95)

- Core objective: this is primarily a Dates And Time problem (L3 tricky, score 9/15; legacy 4/4, 100 points) with tags [lockheed-martin, machine-learning] and secondary signals in [Machine Learning And Classification, Algebra And Arithmetic, Sorting And Ordering].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 41 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Grid Simulation using Array List, State Variables; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Incorrect state transition order causing subtle coordinate/state bugs.
- Edge-case checklist: Zero-value handling; Direction/state update order (turn vs move) correctness; Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: e When a connection is required, the layover time [time between arrival of the first flight and | departure of the second) must be at least 60 minutes. Overnight layovers [connections involving
