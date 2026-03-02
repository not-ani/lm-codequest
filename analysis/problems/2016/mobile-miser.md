# 2016 - Mobile Miser (mobile-miser)

- Problem ID: 85
- Legacy difficulty: 2
- Modeled difficulty: L2 standard (score 4/15, raw 4, P3/D0/A0/S0/E1)
- Points: 10
- Extraction: ocr_tesseract (quality 85.72)

- Core objective: this is primarily a Algebra And Arithmetic problem (L2 standard, score 4/15; legacy 2/4, 10 points) with tags [money] and secondary signals in [Strings And Text Processing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 8 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Direct Implementation using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~15 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Zero-value handling; Tie-breaking rules.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: Problem 29: Mobile Miser E>
