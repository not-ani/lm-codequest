# 2015 - Soundex Encoding (soundex-encoding)

- Problem ID: 112
- Legacy difficulty: 3
- Modeled difficulty: L2 standard (score 5/15, raw 5, P3/D0/A0/S1/E1)
- Points: 35
- Extraction: ocr_tesseract (quality 88.44)

- Core objective: this is primarily a Strings And Text Processing problem (L2 standard, score 5/15; legacy 3/4, 35 points) with tags [strings] and secondary signals in [Algebra And Arithmetic, Arrays And Indexing, Simulation And State].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 20 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~35 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Zero-value handling.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Concise output lines with exact token formatting and spacing requirements.
- Constraint signals: e lf there are less than three numbers, add zeroes until there are three. If there are more than | Ashcroft --> Asroft --> Asrft --> A2613 --> A261 | Pfister --> Pister --> Pstr --> P236 | Williams --> Wiliams --> Wlms --> W452
