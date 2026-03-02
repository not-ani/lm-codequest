# 2017 - Who Sells More Newspapers? (who-sells-more-newspapers)

- Problem ID: 129
- Legacy difficulty: 2
- Modeled difficulty: L2 standard (score 4/15, raw 4, P2/D0/A1/S1/E0)
- Points: 25
- Extraction: ocr_tesseract (quality 79.78)

- Core objective: this is primarily a Simulation And State problem (L2 standard, score 4/15; legacy 2/4, 25 points) with tags [logic] and secondary signals in [Algebra And Arithmetic, Dates And Time].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 8 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Date Time Arithmetic using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Boundary rollover bugs for date/time arithmetic.
- Edge-case checklist: Cross-boundary transitions (day/month/year rollover).
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Multi-line structured output; preserve row/line boundaries exactly.
