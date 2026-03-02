# 2019 - Sudoku (sudoku)

- Problem ID: 115
- Legacy difficulty: 4
- Modeled difficulty: L3 tricky (score 8/15, raw 8, P3/D0/A1/S3/E1)
- Points: 290
- Extraction: pdftotext (quality 95)

- Core objective: this is primarily a Arrays And Indexing problem (L3 tricky, score 8/15; legacy 4/4, 290 points) with tags [arrays, logic] and secondary signals in [Simulation And State, Strings And Text Processing, Sports And Game Logic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 24 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Grid Simulation using Array List, State Variables; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Keep runtime linear in the number of commands/events; model state transitions explicitly. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes; Incorrect state transition order causing subtle coordinate/state bugs.
- Edge-case checklist: Tie-breaking rules; Direction/state update order (turn vs move) correctness.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: medium, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: that can solve a Sudoku puzzle in less than polynominal time (without having loops nested at least two | solve a Sudoku puzzle, you must fill in all the blank squares with a number between 1 and 9 inclusive,
