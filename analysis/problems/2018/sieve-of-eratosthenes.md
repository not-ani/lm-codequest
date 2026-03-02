# 2018 - Sieve of Eratosthenes (sieve-of-eratosthenes)

- Problem ID: 108
- Legacy difficulty: 3
- Modeled difficulty: L2 standard (score 6/15, raw 6, P2/D1/A1/S1/E1)
- Points: 70
- Extraction: ocr_tesseract (quality 95)

- Core objective: this is primarily a Arrays And Indexing problem (L2 standard, score 6/15; legacy 3/4, 70 points) with tags [arrays] and secondary signals in [Algebra And Arithmetic, Cryptography And Encoding, Dates And Time].
- Input model: Multi-case input with leading test-count T. Sample suggests multi-line records with repeated structure. Parsing difficulty is low with 11 non-empty sample-input lines and multiple-testcase=true.
- Recommended approach: implement Number Theory using Array List; isolate parsing, core logic, and formatting into separate steps so debugging stays local.
- Complexity target: Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean. Estimated solve window is ~31 minutes under contest pressure.
- Primary failure modes: Forgetting to reset per-case state between test cases.
- Edge-case checklist: Minimum/maximum input sizes and off-by-one boundaries.
- Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: low, confidence: 0.99).

- Output profile: Multi-line structured output; preserve row/line boundaries exactly.
- Constraint signals: numbers up to a specified limit. This algorithm is known as the Sieve of Eratosthenes. | For example, let's say that we were working with the numbers up to and including 10. Our original | Continuing on, we find that 5 and 7 are both primes. The final set of primes between 1 and 10 is {2, 3, | e A positive integer N denoting the limit for the sieve inclusive}. N will be greater than or equal | to 2, and will be less than or equal to 45,000. | Prime <P> Composite Set Size: <Size>
