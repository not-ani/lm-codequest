# 2023 - Time Is in Your Hands (time-is-in-your-hands)

- Problem ID: 320
- Legacy difficulty: 4
- Modeled difficulty: L3 tricky (score 9/15, raw 9, P3/D1/A1/S3/E1)
- Points: 130
- Extraction: ocr_tesseract (quality 95)

- Core objective: this is primarily a Dates And Time problem (L3 tricky, score 9/15; legacy 4/4, 130 points) with tags [dates-times, lockheed-martin, resource-packet] and secondary signals in [Algebra And Arithmetic, Data Management And Aggregation, Strings And Text Processing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 13 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic, Grid Simulation, Record Aggregation using Array List, Hash Map, State Variables; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Incorrect state transition order causing subtle coordinate/state bugs.
- Edge-case checklist: Direction/state update order (turn vs move) correctness; Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: building up to a fully functional application. For your first sprint, your goal is to determine the local | Converting between time zones Is done by combining the offsets of both time zones and adding that | e Aline containing the phrase "<Organizer>'s Meeting:", replacing <Organizer> with the last
