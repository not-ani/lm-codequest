# 2015 - Carrier Landing (carrier-landing)

- Problem ID: 18
- Legacy difficulty: 3
- Modeled difficulty: L2 standard (score 5/15, raw 5, P3/D0/A0/S1/E1)
- Points: 25
- Extraction: ocr_tesseract (quality 85.44)

- Core objective: this is primarily a Algebra And Arithmetic problem (L2 standard, score 5/15; legacy 3/4, 25 points) with tags [algebra] and secondary signals in [Sorting And Ordering, Cryptography And Encoding, Geometry And Trigonometry].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 25 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Multi-line structured output; preserve row/line boundaries exactly.
- Constraint signals: the slope of approach is between -.8 and -1.6 [inclusive], the aircraft is clear to land - otherwise it is | waved off. Because you are landing on a carrier, you must consider both the slope between the plane | and the front of the landing zone as well as the slope between the plane and the end of the landing | <Aircraft Name>, Clear To Land! | <Aircraft Name>, Abort Landing!
