# 2023 - Detecting Multipaction (detecting-multipaction)

- Problem ID: 302
- Legacy difficulty: 2
- Modeled difficulty: L2 standard (score 6/15, raw 6, P3/D1/A1/S1/E0)
- Points: 15
- Extraction: ocr_tesseract (quality 95)

- Core objective: this is primarily a Arrays And Indexing problem (L2 standard, score 6/15; legacy 2/4, 15 points) with tags [arrays, lockheed-martin, logic] and secondary signals in [Simulation And State, Algebra And Arithmetic, Strings And Text Processing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 14 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Frequency Counting using Array List, Hash Map; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~19 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: phase null and third harmonic channels, between 60% and 85% of their maximum power output. Your | show a power reading between .6 and .85 of their maximum outputs [inclusive], that indicates an event | line will consist of a list of decimal values between 0 and 1 exclusive, separated by spaces. Both lines
