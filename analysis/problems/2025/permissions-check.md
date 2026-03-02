# 2025 - Permissions Check (permissions-check)

- Problem ID: 380
- Legacy difficulty: 3
- Modeled difficulty: L3 tricky (score 7/15, raw 7, P3/D0/A1/S3/E0)
- Points: 60
- Extraction: ocr_tesseract (quality 95)

- Core objective: this is primarily a Strings And Text Processing problem (L3 tricky, score 7/15; legacy 3/4, 60 points) with tags [lockheed-martin, resource-packet, strings] and secondary signals in [Recursion And Backtracking, Simulation And State, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 30 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: Multiple test cases indicate linear-per-case runtime expectations.
