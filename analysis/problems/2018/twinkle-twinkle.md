# 2018 - Twinkle Twinkle (twinkle-twinkle)

- Problem ID: 124
- Legacy difficulty: 3
- Modeled difficulty: L2 standard (score 5/15, raw 5, P3/D0/A0/S1/E1)
- Points: 85
- Extraction: ocr_tesseract (quality 95)

- Core objective: this is primarily a Geometry And Trigonometry problem (L2 standard, score 5/15; legacy 3/4, 85 points) with tags [trigonometry] and secondary signals in [Algebra And Arithmetic, Arrays And Indexing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 14 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Zero-value handling.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: The program already has the capability to draw line segments between points so all you need to do is | points, and five in between the points. You can draw a circle through all the vertices on the star's | points and another smaller circle through all the vertices between the points. The center point of both | circles is the same as the center point of the star. The angles between the star's vertices relative to | the center are the all the same and add up to 360 degrees or 2n radians. You can take advantage of | angle between the point and the point on the circumference of the circle at zero degrees. For a point | star's points and r, is the radius of the circle that goes through the vertices between the star's | each vertex in the star with a comma in between the x- and y-coordinates and a space between each
