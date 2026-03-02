# 2017 - Under Pressure (under-pressure)

- Problem ID: 125
- Legacy difficulty: 4
- Modeled difficulty: L3 tricky (score 8/15, raw 8, P3/D0/A1/S3/E1)
- Points: 100
- Extraction: ocr_tesseract (quality 92.44)

- Core objective: this is primarily a Strings And Text Processing problem (L3 tricky, score 8/15; legacy 4/4, 100 points) with tags [machine-learning] and secondary signals in [Machine Learning And Classification, Algebra And Arithmetic, Geometry And Trigonometry].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 12 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Multi-line structured output; preserve row/line boundaries exactly.
- Constraint signals: situated at its base [tank 2 is connected to tanks 1 and 3, and so on]. There is a valve between each | between the tanks, then the levels will eventually equalize. | at 4, 4,3, and 3. The fuel levels will equalize if we open the valves between tanks #2 and #3 and | between #4 and #1, as suggested by the following diagram: | characters long, containing at least 1 Letter. | e The second line starts with the number of basins N where 3 < N < 200, a space, and then N
