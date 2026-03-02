# 2025 - Workflow Tracking (workflow-tracking)

- Problem ID: 378
- Legacy difficulty: 3
- Modeled difficulty: L4 hard (score 10/15, raw 10, P3/D2/A1/S3/E1)
- Points: 75
- Extraction: ocr_tesseract (quality 95)

- Core objective: this is primarily a Simulation And State problem (L4 hard, score 10/15; legacy 3/4, 75 points) with tags [data-management, lockheed-martin, logic, resource-packet] and secondary signals in [Data Management And Aggregation, Strings And Text Processing, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 11 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement State Machine Simulation using Array List, State Variables; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~39 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Incorrect state transition order causing subtle coordinate/state bugs.
- Edge-case checklist: Direction/state update order (turn vs move) correctness.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: need to create a program that implements > Reject s-save(_[FnalRevew) 4 | e If the command was not the first issued for the request, a 'greater-than' sign [>] | 1 New>Draft>Preliminary Review>Waiting Preliminary>Preliminary Review>Final | Review>Rejected>Customer Notified | 2 New>Invalid Command>Draft>Preliminary Review>Final Review>Approved>Customer | 3 Invalid Command>New>Draft>Preliminary Review>Rejected>Customer Notified>Invalid | 4 New>Draft>Preliminary Review>Final Review>Waiting Final>Final | Review>Approved>Customer Notified
