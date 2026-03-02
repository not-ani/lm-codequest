# 2021 - Countdown to Launch (countdown-to-launch)

- Problem ID: 175
- Legacy difficulty: 3
- Modeled difficulty: L3 tricky (score 9/15, raw 9, P3/D0/A1/S3/E2)
- Points: 60
- Extraction: pdftotext (quality 94.6)

- Core objective: this is primarily a Dates And Time problem (L3 tricky, score 9/15; legacy 3/4, 60 points) with tags [lockheed-martin, trigonometry] and secondary signals in [Geometry And Trigonometry, Arrays And Indexing, Simulation And State].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 26 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Grid Simulation using Array List, State Variables; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Incorrect state transition order causing subtle coordinate/state bugs.
- Edge-case checklist: Negative numbers/sign handling; Direction/state update order (turn vs move) correctness; Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: o An integer between 0 and 359 inclusive representing the expected wind direction at that
