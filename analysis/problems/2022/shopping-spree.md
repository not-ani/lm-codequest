# 2022 - Shopping Spree (shopping-spree)

- Problem ID: 252
- Legacy difficulty: 4
- Modeled difficulty: L3 tricky (score 8/15, raw 8, P3/D1/A1/S2/E1)
- Points: 90
- Extraction: pdftotext (quality 94.52)

- Core objective: this is primarily a Data Management And Aggregation problem (L3 tricky, score 8/15; legacy 4/4, 90 points) with tags [data-management, lockheed-martin, resource-packet] and secondary signals in [Simulation And State, Strings And Text Processing, Algebra And Arithmetic].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 43 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Record Aggregation using Array List, Hash Map; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: and remove those items from the inventory. If any items went out of stock between being added to a | o ADD <ITEM> <QTY> - Used to add items to the cart. <ITEM> will be the name of the item | as it appears in the inventory report, and <QTY> will be replaced with a positive integer | o REMOVE <ITEM> <QTY> - Used to remove items from the cart. <ITEM> will be the name | of the item as it appears in the inventory report, and <QTY> will be replaced with a | o In both cases, replace <QTY> with the number of items added, <ITEM> with the name of | o Removed <QTY> <ITEM> | o If the command is Customer <ID> does not
