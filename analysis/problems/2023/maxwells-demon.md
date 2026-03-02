# 2023 - Maxwell's Demon (maxwells-demon)

- Problem ID: 318
- Legacy difficulty: 4
- Modeled difficulty: L4 hard (score 10/15, raw 10, P3/D0/A1/S3/E3)
- Points: 110
- Extraction: ocr_tesseract (quality 95)

- Core objective: this is primarily a Algebra And Arithmetic problem (L4 hard, score 10/15; legacy 4/4, 110 points) with tags [algebra] and secondary signals in [Simulation And State, Strings And Text Processing, Dates And Time].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 23 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Negative numbers/sign handling; Tie-breaking rules; Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: entity who controls a "door" between two chambers containing gases of different temperatures, | Imagine placing a piston between the two chambers; the hotter gas has more energy and will push the | selectively admits molecules between the chambers to reverse the situation. The gas on the | meters. All collisions between particles will be completely elastic; this means that when two particles | p = momentum ee) Vor = (=) Vpo + (——"<_) Vao | Again, using these equations, model the interactions between all particles in the container until the | o Adecimal number between 0.0 and 1.0 inclusive representing the particle's initial | exclusive] is greater than that on the right side of the door (from 0.5 meters exclusive to 1.0 meters
