# Book Outline: Mastering Code Quest Problem Solving

## 0) Compressed Context for New Readers

### What is Code Quest?

Code Quest is a timed programming competition built around short, self-contained problems. Competitors read text-based problem statements, parse structured input, and print exact output. Problems usually reward three skills at once:

1. Correctly understanding and parsing the input format
2. Designing an efficient algorithm or simulation
3. Producing exact, strictly formatted output under time pressure

### Why this textbook exists

This textbook is designed from a full historical analysis of Code Quest problems from 2015 through 2025 (276 total). The analysis found repeatable patterns across years:

- Frequent topic clusters: arithmetic, strings, simulation, sorting, and aggregation
- Increasing parsing pressure in recent years
- Higher implementation complexity in modern sets compared with early years
- Recurring failure modes: off-by-one errors, state reset bugs, and output formatting mistakes

The book turns those findings into a complete learning path, from beginner fundamentals to advanced contest execution.

### Intended audience

- Students new to competitive programming
- Teachers and coaches building structured training plans
- Intermediate coders who can program but struggle in timed contests

### Learning promise

By the end, readers should be able to:

- Solve common Code Quest-style problems reliably
- Build robust parsers and test harnesses quickly
- Choose algorithms based on time constraints and input shape
- Debug under pressure with systematic checklists
- Execute a contest strategy across mixed-difficulty sets

---

## 1) Book Design and Pedagogy

### Core instructional model

- Concept first: explain the pattern and when it appears
- Worked examples: show complete reasoning and implementation
- Deliberate drills: short sets focused on one failure mode
- Contest simulation: mixed sets with timing and triage

### Chapter structure template (used throughout)

Each chapter includes:

1. Why this chapter matters in Code Quest
2. Key concepts and mental models
3. 2-4 worked examples
4. Common pitfalls and debug checklist
5. Progressive exercises (easy, medium, hard)
6. Reflection prompts and coaching notes

---

## 2) Full Textbook Outline

## Part I - Orientation and Core Foundations

### Chapter 1: What Competitive Programming Actually Tests

- The contest lifecycle: read, parse, solve, verify, submit
- Difference between classroom coding and contest coding
- Precision requirements for input/output
- Anatomy of a typical Code Quest problem statement

### Chapter 2: Problem Reading and Translation Skills

- Turning prose into constraints and invariants
- Identifying hidden assumptions and corner cases
- Building a quick "problem map" before coding
- Red flags that predict parsing-heavy tasks

### Chapter 3: Complexity and Performance Basics

- Time and space complexity in practical terms
- Input-size heuristics for algorithm selection
- One-pass vs multi-pass tradeoffs
- Fast-enough engineering for contest settings

### Chapter 4: Input and Output Engineering Fundamentals

- Multi-case input patterns and state reset discipline
- Tokenization, line-based parsing, and mixed-format handling
- Output templates and strict formatting control
- Validation helpers for parser correctness

## Part II - High-Frequency Problem Families

### Chapter 5: Arithmetic and Number Manipulation

- Integer math, modular behavior, and rounding traps
- Numeric transformations and expression evaluation
- Overflow awareness and precision boundaries
- Typical arithmetic contest motifs

### Chapter 6: Strings and Text Processing

- Character scanning and token transformation patterns
- Normalization, substitution, and encoding rules
- Pattern matching without overengineering
- Robust handling of whitespace and punctuation edge cases

### Chapter 7: Sorting, Ordering, and Ranking

- Custom comparators and tie-breaking policies
- Stable vs unstable sorts in output-sensitive tasks
- Multi-key ordering pipelines
- Rank computation and grouped reporting

### Chapter 8: Data Aggregation and Record Processing

- Hash-map counting and grouped statistics
- Rolling aggregates and summary tables
- Deduplication and canonicalization
- Aggregation correctness under multi-case input

### Chapter 9: Date and Time Reasoning

- Calendar arithmetic and rollover logic
- Interval calculations and schedule validation
- Leap-year and boundary condition checklists
- Debugging date/time off-by-one failures

### Chapter 10: Simulation and Stateful Systems

- Modeling transitions and event order
- State machines for process-driven problems
- Deterministic replay for debugging
- Performance-safe simulation loops

## Part III - Secondary but Essential Patterns

### Chapter 11: Arrays, Indexing, and Windowed Logic

- Index discipline and bounds-safe design
- Prefix/suffix techniques for quick queries
- Sliding windows and local optimization
- Common indexing bugs under pressure

### Chapter 12: Recursion, Search, and Backtracking

- Recursive decomposition patterns
- Pruning strategies for manageable search
- Backtracking state hygiene
- Iterative alternatives when recursion is risky

### Chapter 13: Graph and Grid Traversal Basics

- BFS/DFS for reachability and path checks
- Grid navigation patterns and neighbor systems
- Visited-state design and cycle prevention
- Contest-friendly graph modeling shortcuts

### Chapter 14: Encoding, Decoding, and Transformation Systems

- Rule-table driven transformations
- Symbol mapping and reversible operations
- Error detection checks and sanity guards
- Testing encode/decode consistency

### Chapter 15: Geometry and Spatial Reasoning (Lightweight)

- Coordinate systems and geometric primitives
- Distance, intersection, and alignment checks
- Precision and comparison safeguards
- Geometry problems as parsing plus formulas

### Chapter 25: Machine Learning and Classification for Contests

- Classification-style prompts and dataset feature extraction
- Decision rules, thresholding, and scoring functions
- Model-behavior simulation in deterministic contest formats
- Evaluation metrics and edge-case handling for classification outputs

## Part IV - Contest Reliability Engineering

### Chapter 16: Parsing Under Adversity

- Designing resilient parsers for noisy formats
- Incremental parse verification strategy
- Fallback parsing techniques
- Case-by-case parser diagnostics

### Chapter 17: Debugging Systems for Timed Environments

- Bug taxonomy from historical competition data
- Minimal reproducible examples during contest time
- Assertion strategy and guardrails
- Last-minute submission verification checklist

### Chapter 18: Testing Strategy and Custom Test Design

- Boundary suites, adversarial suites, and random fuzzing
- Metamorphic test ideas for transformation problems
- Golden-file style output checks
- Building reusable local test harnesses

### Chapter 19: Refactoring for Clarity Without Losing Speed

- Separating parser, solver, and formatter modules
- Naming, structure, and quick readability
- Safe micro-optimizations that preserve correctness
- Reuse templates and snippet libraries

## Part V - Contest Strategy and Team Preparation

### Chapter 20: Solo Contest Triage and Time Allocation

- First-pass vs second-pass solve strategy
- Choosing between "known pattern" and "high-risk" tasks
- Abandon/revisit criteria under time pressure
- Managing cognitive load across long sessions

### Chapter 21: Team Workflows and Role Specialization

- Parallelization strategies for team contests
- Hand-off protocols and shared debugging
- Communication formats that reduce mistakes
- Debrief methods for measurable improvement

### Chapter 22: Building a Season-Long Training Program

- Skill diagnostics and baseline evaluation
- Weekly and monthly progression plans
- Practice ladders by difficulty and topic mix
- Measuring readiness with mock contests

## Part VI - Capstone and Applied Mastery

### Chapter 23: Historical Set Walkthroughs by Era

- Foundation era (2015-2018): direct implementation and concentrated topics
- Transition era (2019-2022): higher variance and strategy pressure
- Modern era (2023-2025): persistent parsing pressure and denser implementation
- Comparative postmortems across eras

### Chapter 24: Full Capstone Simulations and Review

- Three complete mock contests with rubrics
- Timed reflection and error classification
- Personalized improvement loops
- Final readiness checklist

---

## 3) Front Matter and Back Matter

### Front matter

- Preface: why Code Quest is a strong learning model
- How to use this textbook (student, coach, classroom tracks)
- Language-agnostic coding standards for examples

### Back matter

- Appendix A: reference parser templates
- Appendix B: output formatting and checklist cards
- Appendix C: complexity quick-reference tables
- Appendix D: glossary of contest terms
- Appendix E: answer sketches for selected exercises

---

## 4) Suggested Page Budget (for a full textbook)

- Part I: 70-90 pages
- Part II: 180-220 pages
- Part III: 120-150 pages
- Part IV: 100-130 pages
- Part V: 60-80 pages
- Part VI: 60-90 pages
- Appendices: 40-60 pages

Estimated total: 660-860 pages.

---

## 5) Optional Companion Assets

- Instructor slide deck per chapter
- Auto-graded exercise bank
- Printable debug and triage checklists
- Problem-tag index mapped to chapter coverage
- Digital workbook for contest journaling

---

## 6) Chapter-by-Chapter Exercise Banks (direct practice)

Format per exercise: `Year | Difficulty | Points | Est. Solve | Primary Topic | slug`.

Complete coverage note: this section gives curated starter exercises for each chapter; the full "every problem accounted" mapping is in `analysis/codequest-complete-chapter-problem-map.md`.

### Chapter 1: What Competitive Programming Actually Tests

- **Foundation (D2)**: Monogram - `2015 | 2 | 10 | 19m | strings-and-text-processing | monogram`.
  Description: personalize graduation gifts by extracting and formatting initials correctly. Practice target: full read-parse-format-submit loop discipline.
- **Build (D3)**: Carrier Landing - `2015 | 3 | 20 | 35m | algebra-and-arithmetic | carrier-landing`.
  Description: compute safe fighter-jet landing guidance values from structured mission inputs. Practice target: convert narrative constraints into equations fast.
- **Challenge (D4)**: RPN - `2015 | 4 | 30 | 56m | strings-and-text-processing | rpn`.
  Description: evaluate postfix expressions using strict token order and operator behavior. Practice target: contest-grade correctness under dense logic.

### Chapter 2: Problem Reading and Translation Skills

- **Foundation (D2)**: The Good Ship Input - `2022 | 2 | 10 | 19m | arrays-and-indexing | the-good-ship-input`.
  Description: process maintenance application data with mixed record fields. Practice target: translate verbose input specs into parser rules.
- **Build (D3)**: Fill in the Blanks - `2023 | 3 | 20 | 35m | strings-and-text-processing | fill-in-the-blanks`.
  Description: reconstruct templated corporate text with missing components. Practice target: identify implicit constraints hidden in prose.
- **Challenge (D4)**: Did We Calculate Correctly - `2025 | 4 | 30 | 56m | algebra-and-arithmetic | did-we-calculate-correctly`.
  Description: verify whether mathematically derived results follow required business logic. Practice target: isolate assumptions before coding.

### Chapter 3: Complexity and Performance Basics

- **Foundation (D2)**: Fibonacci - `2017 | 2 | 10 | 22m | recursion-and-backtracking | fibonacci`.
  Description: generate sequence values under repeated test cases. Practice target: compare naive recursion vs iterative efficiency.
- **Build (D3)**: Sieve of Eratosthenes - `2018 | 3 | 20 | 31m | arrays-and-indexing | sieve-of-eratosthenes`.
  Description: find primes efficiently across ranges. Practice target: apply O(n log log n) preprocessing thinking.
- **Challenge (D4)**: Word Search - `2025 | 4 | 30 | 56m | strings-and-text-processing | word-search`.
  Description: search puzzle grids for target words in multiple directions. Practice target: complexity-aware traversal and pruning.

### Chapter 4: Input and Output Engineering Fundamentals

- **Foundation (D2)**: Illegal Input - `2023 | 2 | 10 | 15m | strings-and-text-processing | illegal-input`.
  Description: validate user-entered data against allowed format rules. Practice target: precise validation and exact output wording.
- **Build (D3)**: Modem Mania - `2023 | 3 | 20 | 35m | sorting-and-ordering | modem-mania`.
  Description: rank ISP options based on structured service attributes. Practice target: robust parsing plus stable multi-key output.
- **Challenge (D4)**: Trust, But Verify - `2022 | 4 | 30 | 56m | cryptography-and-encoding | trust-but-verify`.
  Description: validate incoming data authenticity and integrity constraints. Practice target: parser + checker separation for reliability.

### Chapter 5: Arithmetic and Number Manipulation

- **Foundation (D2)**: Change for the World - `2016 | 2 | 10 | 15m | algebra-and-arithmetic | change-for-the-world`.
  Description: break monetary values into coin-based representations. Practice target: greedy-style arithmetic correctness.
- **Build (D3)**: Normal Math - `2021 | 3 | 20 | 35m | algebra-and-arithmetic | normal-math`.
  Description: compute matrix Frobenius norms for graphics workflows. Practice target: accurate formulas with numerical discipline.
- **Challenge (D4)**: Be Rational - `2019 | 4 | 30 | 52m | algebra-and-arithmetic | be-rational`.
  Description: work with rational approximations and precision-sensitive numeric behavior. Practice target: avoid rounding and edge-case errors.

### Chapter 6: Strings and Text Processing

- **Foundation (D2)**: Autocorrect - `2020 | 2 | 10 | 19m | strings-and-text-processing | autocorrect`.
  Description: correct likely keyboard-adjacent typos in user text. Practice target: character-level mapping and replacement hygiene.
- **Build (D3)**: ZIPPER text - `2018 | 3 | 20 | 35m | strings-and-text-processing | zipper-text`.
  Description: transform text using deterministic zipper-style recombination rules. Practice target: indexing and string assembly control.
- **Challenge (D4)**: Build-A-Title - `2025 | 4 | 30 | 56m | strings-and-text-processing | build-a-title`.
  Description: construct valid titles from constrained token pools and rules. Practice target: advanced string constraints under time pressure.

### Chapter 7: Sorting, Ordering, and Ranking

- **Foundation (D2)**: Sort Numbers - `2017 | 2 | 10 | 19m | sorting-and-ordering | sort-numbers`.
  Description: sort integer lists as a baseline ordering task. Practice target: comparator correctness and clean I/O.
- **Build (D3)**: Keeping Inventory - `2022 | 3 | 20 | 35m | sorting-and-ordering | keeping-inventory`.
  Description: organize maintenance inventory records for operational decisions. Practice target: sort plus grouped output summaries.
- **Challenge (D4)**: Get Out The Vote - `2022 | 4 | 30 | 56m | sorting-and-ordering | get-out-the-vote`.
  Description: process election data and produce ranking-sensitive outputs. Practice target: tie-break policy implementation.

### Chapter 8: Data Aggregation and Record Processing

- **Foundation (D2)**: Grains of Sand - `2015 | 2 | 10 | 15m | data-management-and-aggregation | grains-of-sand`.
  Description: aggregate very large count values from team inputs. Practice target: sum/merge logic and overflow awareness.
- **Build (D3)**: Peoplebook - `2018 | 3 | 20 | 35m | data-management-and-aggregation | peoplebook`.
  Description: track and query large contact-style datasets. Practice target: hash-map aggregation and lookup patterns.
- **Challenge (D4)**: Batch It Up - `2025 | 4 | 30 | 56m | data-management-and-aggregation | batch-it-up`.
  Description: combine records from external systems into stable batches. Practice target: multi-stage aggregation pipelines.

### Chapter 9: Date and Time Reasoning

- **Foundation (D2)**: Leap Year - `2015 | 2 | 10 | 19m | dates-and-time | leap-year`.
  Description: determine leap-year validity from calendar rules. Practice target: branching correctness on boundary rules.
- **Build (D3)**: Time Troubles - `2023 | 3 | 20 | 35m | dates-and-time | time-troubles`.
  Description: resolve practical scheduling computations with time fields. Practice target: unit conversion and rollover control.
- **Challenge (D4)**: CDRL Delivery Date - `2025 | 4 | 30 | 56m | dates-and-time | cdrl-delivery-date`.
  Description: compute due dates from contractual offsets and constraints. Practice target: robust calendar arithmetic.

### Chapter 10: Simulation and Stateful Systems

- **Foundation (D2)**: Rock, Paper, Scissors - `2018 | 2 | 10 | 19m | simulation-and-state | rock-paper-scissors`.
  Description: simulate deterministic game outcomes from paired moves. Practice target: state transition basics.
- **Build (D3)**: Turing Interpreter - `2023 | 3 | 20 | 35m | simulation-and-state | turing-interpreter`.
  Description: execute machine-like instruction behavior over tape/state. Practice target: explicit state model design.
- **Challenge (D4)**: Take Me Out to the State Machine - `2022 | 4 | 30 | 56m | sports-and-game-logic | take-me-out-to-the-state-machine`.
  Description: simulate baseball game state transitions from event streams. Practice target: event ordering and mutable state safety.

### Chapter 11: Arrays, Indexing, and Windowed Logic

- **Foundation (D2)**: I'm Board - `2016 | 2 | 10 | 15m | arrays-and-indexing | im-board`.
  Description: operate over board-like index structures and coordinates. Practice target: bounds checks and index hygiene.
- **Build (D3)**: Matrix Math - `2019 | 3 | 20 | 35m | arrays-and-indexing | matrix-math`.
  Description: apply matrix operations used in graphics transformations. Practice target: 2D indexing correctness.
- **Challenge (D4)**: Just One Thing - `2025 | 4 | 30 | 56m | arrays-and-indexing | just-one-thing`.
  Description: analyze XPM image grids to detect object counts. Practice target: dense grid parsing plus connected-region logic.

### Chapter 12: Recursion, Search, and Backtracking

- **Foundation (D2)**: Collatz Conjecture - `2018 | 2 | 10 | 22m | recursion-and-backtracking | collatz-conjecture`.
  Description: iterate recursive numeric transitions to termination. Practice target: recursion-to-iteration conversion.
- **Build (D3)**: Pascal's Triangle - `2019 | 3 | 20 | 31m | algebra-and-arithmetic | pascals-triangle`.
  Description: generate combinatorial structures row by row. Practice target: dynamic buildup and dependency reasoning.
- **Challenge (D4)**: Tower of Hanoi - `2016 | 4 | 30 | 52m | recursion-and-backtracking | tower-of-hanoi`.
  Description: produce legal recursive move sequences for constrained pegs. Practice target: recursion trace correctness.

### Chapter 13: Graph and Grid Traversal Basics

- **Foundation (D2)**: Discovering Planets - `2022 | 2 | 10 | 19m | simulation-and-state | discovering-planets`.
  Description: evaluate discovered planets using structured feature signals. Practice target: map-like traversal of decision states.
- **Build (D3)**: Bishop's Move - `2018 | 3 | 20 | 35m | sports-and-game-logic | bishops-move`.
  Description: determine chess bishop reachability and move validity. Practice target: graph interpretation of board movement.
- **Challenge (D4)**: Labyrinth - `2021 | 4 | 30 | 56m | recursion-and-backtracking | labyrinth`.
  Description: navigate maze maps to decide path existence/route behavior. Practice target: BFS/DFS and visited-state rigor.

### Chapter 14: Encoding, Decoding, and Transformation Systems

- **Foundation (D2)**: Deep Space Messages - `2025 | 2 | 10 | 15m | cryptography-and-encoding | deep-space-messages`.
  Description: decode short satellite communication messages by rule. Practice target: symbol map implementation.
- **Build (D3)**: Codebreaker - `2021 | 3 | 20 | 35m | cryptography-and-encoding | codebreaker`.
  Description: solve substitution-cipher transformations over alphabetic text. Practice target: reversible mapping consistency.
- **Challenge (D4)**: Playfair Cipher - `2021 | 4 | 30 | 56m | cryptography-and-encoding | playfair-cipher`.
  Description: implement full Playfair table generation and pair-based encryption behavior. Practice target: high-detail rule execution.

### Chapter 15: Geometry and Spatial Reasoning

- **Foundation (D2)**: What Triangle Is This? - `2016 | 2 | 10 | 15m | simulation-and-state | what-triangle-is-this`.
  Description: classify triangles based on side relationships and validity rules. Practice target: geometric condition branching.
- **Build (D3)**: Augmenting Reality - `2022 | 3 | 20 | 35m | geometry-and-trigonometry | augmenting-reality`.
  Description: identify installation-fit geometry in augmented-reality workflows. Practice target: coordinate and distance calculations.
- **Challenge (D4)**: Pathfinder - `2024 | 4 | 30 | 61m | recursion-and-backtracking | pathfinder`.
  Description: route autonomous systems through constrained spatial layouts. Practice target: spatial modeling plus complex traversal.

### Chapter 25: Machine Learning and Classification for Contests

- **Foundation (D3)**: Conway's Game of Life - `2019 | 3 | 20 | 35m | machine-learning-and-classification | conways-game-of-life`.
  Description: simulate rule-driven evolution over a grid of states. Practice target: deterministic classification/state update logic.
- **Build (D4)**: Bird Watching - `2019 | 4 | 30 | 56m | machine-learning-and-classification | bird-watching`.
  Description: classify observations from feature patterns in historical examples. Practice target: feature scoring and decision boundaries.
- **Challenge (D4)**: Spectral Identification - `2024 | 4 | 30 | 52m | machine-learning-and-classification | spectral-identification`.
  Description: identify material composition from spectral signatures. Practice target: robust classification with noisy signal input.

### Chapter 16: Parsing Under Adversity

- **Foundation (D2)**: Tricky Timecards - `2022 | 2 | 10 | 19m | dates-and-time | tricky-timecards`.
  Description: process workplace time records with format-sensitive details. Practice target: resilient token/date parsing.
- **Build (D3)**: Past Is Prologue - `2022 | 3 | 20 | 39m | data-management-and-aggregation | past-is-prologue`.
  Description: aggregate historical training records with uneven structure. Practice target: high parsing-difficulty handling.
- **Challenge (D4)**: Highlight of My Day - `2024 | 4 | 30 | 56m | algebra-and-arithmetic | highlight-of-my-day`.
  Description: compute shader-related metrics from technical input descriptions. Practice target: parser isolation + validation harness.

### Chapter 17: Debugging Systems for Timed Environments

- **Foundation (D2)**: Number War - `2025 | 2 | 10 | 15m | simulation-and-state | number-war`.
  Description: simulate classroom place-value game rounds and outcomes. Practice target: quick bug reproduction on simple state logic.
- **Build (D3)**: Workflow Tracking - `2025 | 3 | 20 | 39m | simulation-and-state | workflow-tracking`.
  Description: track software workflow transitions across many states/events. Practice target: state reset and transition debug methods.
- **Challenge (D4)**: Ship Refueling - `2024 | 4 | 30 | 56m | sorting-and-ordering | ship-refueling`.
  Description: optimize refueling logistics with multiple constraints. Practice target: debug checklist for high-risk logic branches.

### Chapter 18: Testing Strategy and Custom Test Design

- **Foundation (D2)**: Safety Perimeters - `2024 | 2 | 10 | 19m | algebra-and-arithmetic | safety-perimeters`.
  Description: compute safe manufacturing boundaries from geometric constraints. Practice target: boundary-value test suite design.
- **Build (D3)**: Counting Cards - `2023 | 3 | 20 | 35m | sports-and-game-logic | counting-cards`.
  Description: evaluate card outcomes and winners from ordered game input. Practice target: adversarial test generation.
- **Challenge (D4)**: Helicopter Rescue - `2024 | 4 | 30 | 56m | sorting-and-ordering | helicopter-rescue`.
  Description: prioritize rescue missions under ordering and resource pressure. Practice target: custom stress tests and tie-case tests.

### Chapter 19: Refactoring for Clarity Without Losing Speed

- **Foundation (D2)**: Make a Budget - `2023 | 2 | 10 | 19m | algebra-and-arithmetic | make-a-budget`.
  Description: compute spending feasibility across categorized expenses. Practice target: clean parser/solver split in small code.
- **Build (D3)**: Assemble the Team - `2021 | 3 | 20 | 35m | sorting-and-ordering | assemble-the-team`.
  Description: build ranked teams from personnel records and constraints. Practice target: modular comparator and formatter helpers.
- **Challenge (D4)**: Around the Town - `2021 | 4 | 30 | 56m | sorting-and-ordering | around-the-town`.
  Description: optimize bus-stop arrangements from city-planning data. Practice target: refactor long logic into testable components.

### Chapter 20: Solo Contest Triage and Time Allocation

- **Foundation (D2)**: Addiply - `2017 | 2 | 10 | 15m | algebra-and-arithmetic | addiply`.
  Description: perform straightforward arithmetic transformations quickly. Practice target: fast first-pass solve behavior.
- **Build (D3)**: Going in Circles - `2025 | 3 | 20 | 35m | data-management-and-aggregation | going-in-circles`.
  Description: analyze streaming/buffer behavior for video delivery. Practice target: decide when medium tasks are worth investment.
- **Challenge (D4)**: Checkmate - `2021 | 4 | 30 | 56m | sports-and-game-logic | checkmate`.
  Description: determine checkmate state from full chessboard context. Practice target: triage hard tasks and park/revisit decisions.

### Chapter 21: Team Workflows and Role Specialization

- **Foundation (D2)**: Color Coding - `2025 | 2 | 10 | 15m | strings-and-text-processing | color-coding`.
  Description: decode teammate signaling rules from compact input. Practice target: lightweight handoff-ready solution style.
- **Build (D3)**: Tracking Effort - `2024 | 3 | 20 | 35m | dates-and-time | tracking-effort`.
  Description: summarize project effort from employee time logs. Practice target: split team work into parser, logic, and validation roles.
- **Challenge (D4)**: Seeing Red and Black - `2024 | 4 | 30 | 56m | simulation-and-state | seeing-red-and-black`.
  Description: maintain and query structured data behavior under updates. Practice target: parallel team debugging protocol.

### Chapter 22: Building a Season-Long Training Program

- **Foundation (D2)**: Find the Missing Sensor - `2022 | 2 | 10 | 15m | sorting-and-ordering | find-the-missing-sensor`.
  Description: identify absent components from expected-vs-actual lists. Practice target: baseline diagnostic for novice cohorts.
- **Build (D3)**: Who's Your Supervisor? - `2023 | 3 | 20 | 35m | sorting-and-ordering | whos-your-supervisor`.
  Description: resolve approval hierarchy paths in org structures. Practice target: intermediate progression in data modeling.
- **Challenge (D4)**: Time Is in Your Hands - `2023 | 4 | 30 | 56m | dates-and-time | time-is-in-your-hands`.
  Description: schedule globally distributed teams across time zones. Practice target: advanced milestone for season readiness.

### Chapter 23: Historical Set Walkthroughs by Era

- **Foundation Era (D2)**: Is It Hot In Here - `2015 | 2 | 10 | 19m | algebra-and-arithmetic | is-it-hot-in-here`.
  Description: convert weather-oriented values and thresholds cleanly. Practice target: show early-era direct implementation style.
- **Transition Era (D3)**: Mission to Mars - `2017 | 3 | 20 | 35m | dates-and-time | mission-to-mars`.
  Description: compute travel timing under changing orbital context. Practice target: compare mid-era narrative complexity.
- **Modern Dense Era (D4)**: Pathfinder - `2024 | 4 | 30 | 61m | recursion-and-backtracking | pathfinder`.
  Description: route autonomous systems through constrained spatial layouts. Practice target: demonstrate modern-era complexity and debugging depth.

### Chapter 24: Full Capstone Simulations and Review

- **Foundation (D2)**: Lost in Translation - `2025 | 2 | 10 | 15m | strings-and-text-processing | lost-in-translation`.
  Description: convert hexadecimal command strings for embedded systems. Practice target: quick clean solve for capstone warmup.
- **Build (D3)**: Cipher Clash - `2025 | 3 | 20 | 35m | strings-and-text-processing | cipher-clash`.
  Description: apply layered encoding methods used in secure communications. Practice target: mixed-rule reasoning under timing.
- **Challenge (D4)**: Voynich Manuscript - `2025 | 4 | 30 | 56m | algebra-and-arithmetic | voynich-manuscript`.
  Description: analyze enigmatic manuscript signals using constrained computation. Practice target: final end-to-end contest simulation.
