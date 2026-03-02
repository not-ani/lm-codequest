# 2015 - Is It Hot In Here (is-it-hot-in-here)

- Problem ID: 67
- Legacy difficulty: 2
- Modeled difficulty: L2 standard (score 4/15, raw 4, P3/D0/A0/S1/E0)
- Points: 5
- Extraction: ocr_tesseract (quality 85.28)

- Core objective: this is primarily a Algebra And Arithmetic problem (L2 standard, score 4/15; legacy 2/4, 5 points) with tags [algebra] and secondary signals in [Dates And Time].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 16 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~19 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Zero-value handling.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Multi-line structured output; preserve row/line boundaries exactly.
- Constraint signals: <OriginalNumber> <OriginalScale> = <ConvertedNumber> <NewScale>
