# 2025 - Batch It Up (batch-it-up)

- Problem ID: 382
- Legacy difficulty: 4
- Modeled difficulty: L3 tricky (score 8/15, raw 8, P3/D1/A1/S1/E2)
- Points: 75
- Extraction: ocr_tesseract (quality 95)

- Core objective: this is primarily a Data Management And Aggregation problem (L3 tricky, score 8/15; legacy 4/4, 75 points) with tags [data-management, lockheed-martin, resource-packet, strings] and secondary signals in [Strings And Text Processing, Cryptography And Encoding, Arrays And Indexing].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is medium with 28 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Binary Bit Logic, Record Aggregation using Array List, Hash Map; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Prefer one-pass O(n) aggregation with hash maps and stable output formatting. Estimated solve window is ~56 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases; Input parsing drift due to mixed delimiters or variable line shapes.
- Edge-case checklist: Empty input or empty strings; Tie-breaking rules.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Per-test-case output, usually one line per case in strict order.
- Constraint signals: <part name="Name" number="PartNum" serial="SerialNum" /> | <part number="PartNum" name="Name">SerialNum</part> | <part> | <name>Name</name> | <serial>SerialNum</serial> | <number>PartNum</number> | </part> | e Aline containing the opening parent <parts> tag, representing the start of an XML file
