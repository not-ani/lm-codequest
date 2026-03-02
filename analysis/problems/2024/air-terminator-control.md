# 2024 - Air Terminator Control (air-terminator-control)

- Problem ID: 354
- Legacy difficulty: 4
- Modeled difficulty: L3 tricky (score 8/15, raw 8, P3/D0/A1/S3/E1)
- Points: 75
- Extraction: pdftotext (quality 94.52)

- Core objective: this is primarily a Dates And Time problem (L3 tricky, score 8/15; legacy 4/4, 75 points) with tags [dates-times, lockheed-martin, machine-learning] and secondary signals in [Machine Learning And Classification, Data Management And Aggregation, Strings And Text Processing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 52 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: o At least 12 data points: LOW | o At least 24 data points: MEDIUM | o At least 36 data points: HIGH | o At least 4 continuous data points: LOW | o At least 8 continuous data points: MEDIUM | o At least 12 continuous data points: HIGH | o Entered on at least 4 separate occasions: MEDIUM | o Entered on at least 8 separate occasions: HIGH
