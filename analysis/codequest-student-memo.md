# Student Memo: Code Quest Strategy Guide (Data-Backed)

This memo is for students preparing for Code Quest. It explains what to solve first, why that order works, and how to divide work on one computer for 2-person and 3-person teams.

## What This Memo Uses

- Dataset: 264 problems from 2015-2025 (`analysis/problem-json/**`).
- Global deterministic report: `analysis/competition-insights.md`.
- Team strategy derivation: `analysis/stratagy.md`.
- Longitudinal visuals/metrics: `analysis/visuals/evolution-metrics.json`.
- This memo's derived metrics: `analysis/visuals/student-strategy-metrics.json`.
- Modeled points in DB: `v2-2022-anchor-2026-tail` (2022 exact anchors + extrapolated ranks for other problems).
- Modeled difficulty classes in DB: `v1-qualitative-pdase` (`L1`..`L5`) with deterministic P/D/A/S/E scoring and numeric fields in `problems`.
- Strategy scope filter: excludes 2019 (outlier) and uses the official 25-problem set for 2022.

## Legend (No Prior Context Needed)

- `L1`..`L5`: modeled class ladder (`quick-win`, `standard`, `tricky`, `hard`, `brutal`) from deterministic P/D/A/S/E scoring.
- `#1`, `#2`, ...: rank after proxy sorting (`class level -> higher D tie-break -> estimated minutes -> slug`).
- `Primary Range`: best contiguous ROI block for a year.
- `Secondary Range`: best non-overlapping follow-up block.
- `ROI`: points per minute (`points / estimated solve minutes`).
- `Front queue`: first wave to attack.
- `Back queue`: second wave to pivot into.
- `AC`: accepted. `WA`: wrong answer.

## Modeled Difficulty Rubric (L1-L5)

Every problem gets deterministic dimension scores `P + D + A + S + E` (each 0-3), then maps to a final class.

| Level | Label     | Final Score Range | What it usually means                                                      |
| ----- | --------- | ----------------: | -------------------------------------------------------------------------- |
| L1    | quick-win |               0-3 | Very direct implementation; low branch risk; low parsing friction.         |
| L2    | standard  |               4-6 | Typical contest problem; one main idea + clean implementation.             |
| L3    | tricky    |               7-9 | Non-trivial combo of parsing/state/logic; higher bug pressure.             |
| L4    | hard      |             10-12 | Multi-risk solve with tight correctness demands and careful engineering.   |
| L5    | brutal    |             13-15 | High-risk contest problem with compounding complexity under time pressure. |

| Dimension | Meaning                                                                   |
| --------- | ------------------------------------------------------------------------- |
| `P`       | Parsing/format/numeric traps (including BigInt/64-bit/precision hazards). |
| `D`       | Data-structure sophistication (`D` is the tie-break when scores tie).     |
| `A`       | Algorithmic leap required.                                                |
| `S`       | State/branch bug surface.                                                 |
| `E`       | Edge-case burden.                                                         |

Overrides are allowed (`delta` -2..+2 with reason). If competitor-perceived hardness is higher than heuristic, we can flag `competitorHardFlag=true`.

## High-Level Findings

- Coverage: 264 problems across 2015-2025.
- Strategy analytics in this memo exclude 2019 and restrict 2022 to the 25 official packet problems you provided.
- Average estimated solve time: 33.9 minutes/problem.
- Top topics: Algebra And Arithmetic (59), Strings And Text Processing (53), Cryptography And Encoding (28), Simulation And State (27), Sorting And Ordering (23), Dates And Time (17).
- Top patterns: Date Time Arithmetic (90), Direct Implementation (68), Sorting Ordering (48), Record Aggregation (47), Binary Bit Logic (28), Encoding Decoding (27).
- Extraction quality was stabilized by hybrid text extraction: ocr_tesseract=138, pdftotext=126.
- Point model used for strategy: 2022 exact packet points as anchors, 2026 tail extension (with Problem 11 guesstimated at 30), then monotonic extrapolation for longer years.
- Parsing difficulty mix: low=92, medium=171, high=1.
- Debug risk mix: low=161, medium=101, high=2.
- Average best-primary ROI across years: 1.811 pts/min.

## Visual Summary

![Volume and solve time](./visuals/yearly-volume-vs-time.png)

![Topic share heatmap](./visuals/topic-share-heatmap.png)

![Implementation difficulty mix](./visuals/implementation-difficulty-mix.png)

![Parsing vs debug pressure](./visuals/parsing-vs-debug-pressure.png)

![Primary vs secondary ROI](./visuals/student-primary-secondary-roi.png)

![First-10 vs optimal 150 min](./visuals/student-first10-vs-optimal-150.png)

![Optimal class split in 150 min](./visuals/student-optimal-split-150.png)

![Milestone targets for 2:30](./visuals/student-milestone-targets-150.png)

## Year-by-Year Highest-ROI Ranges (2015-2025, excluding 2019)

Ranges are rank ranges in class-order, not statement numbering.

| Year | Primary Range | Mix                           | Pts | Min |   ROI | Secondary Range | Secondary ROI |
| ---- | ------------- | ----------------------------- | --: | --: | ----: | --------------- | ------------: |
| 2015 | 11-14         | L3 tricky x3 + L4 hard x1     | 185 | 190 | 0.974 | 4-7             |         0.879 |
| 2016 | 11-14         | L3 tricky x1 + L4 hard x3     | 210 | 149 | 1.409 | 7-10            |         1.176 |
| 2017 | 11-15         | L2 standard x5                | 300 | 143 | 2.098 | 19-23           |         2.028 |
| 2018 | 20-23         | L3 tricky x4                  | 345 | 144 | 2.396 | 13-17           |         2.111 |
| 2020 | 7-11          | L2 standard x4 + L3 tricky x1 | 185 | 143 | 1.294 | 1-4             |         1.008 |
| 2021 | 20-23         | L3 tricky x1 + L4 hard x3     | 490 | 203 | 2.414 | 25-28           |         2.033 |
| 2022 | 20-23         | L4 hard x4                    | 335 | 187 | 1.791 | 13-17           |         1.766 |
| 2023 | 12-15         | L3 tricky x4                  | 330 | 166 | 1.988 | 22-25           |         1.775 |
| 2024 | 17-21         | L4 hard x5                    | 410 | 226 | 1.814 | 8-11            |         1.512 |
| 2025 | 19-22         | L3 tricky x1 + L4 hard x3     | 360 | 186 | 1.935 | 15-18           |         1.705 |

## Why Starting in the First 10 Usually Works (But Not Always)

- In 2021-2025, first-10 average ROI is 1.24 pts/min.
- In most years, first-10 leans L1/L2 and gives fast early points for clean starts.
- Exception pattern exists: some years reward earlier pivot into L3+ value blocks.
- Rule: start easy, but pivot if L1/L2 pace is slow or parsing-heavy.

## Recent-Year Strategy Table (2:30 Format)

| Year | Class Count                   | First 10 Mix                                    | First 10 ROI | First-10 Points @150m | Model-Optimal Split @150m                             |
| ---- | ----------------------------- | ----------------------------------------------- | -----------: | --------------------: | ----------------------------------------------------- |
| 2021 | L1=6, L2=4, L3=10, L4=8, L5=1 | L1 quick-win x6 + L2 standard x4                |        1.147 |                    85 | L2 standard x1 + L3 tricky x1 + L4 hard x1 -> 365 pts |
| 2022 | L1=4, L2=4, L3=10, L4=7, L5=0 | L1 quick-win x4 + L2 standard x4 + L3 tricky x2 |        1.254 |                   160 | L2 standard x1 + L3 tricky x1 + L4 hard x1 -> 305 pts |
| 2023 | L1=2, L2=8, L3=8, L4=7, L5=0  | L1 quick-win x2 + L2 standard x8                |        1.218 |                    95 | L3 tricky x2 + L4 hard x1 -> 315 pts                  |
| 2024 | L1=1, L2=7, L3=8, L4=8, L5=1  | L1 quick-win x1 + L2 standard x7 + L3 tricky x2 |        1.285 |                   165 | L2 standard x1 + L3 tricky x1 + L4 hard x2 -> 285 pts |
| 2025 | L1=5, L2=2, L3=12, L4=6, L5=0 | L1 quick-win x5 + L2 standard x2 + L3 tricky x3 |        1.298 |                   160 | L3 tricky x2 + L4 hard x1 -> 310 pts                  |

## Front Queue / Back Queue (Questions + Titles)

Use Front queue first, then Back queue once pace drops or front queue is exhausted.
If candidates are tied on score and minutes, use higher D (data-structure load) as tie-break; if still tied, pick the clearest statement for your team.

### 2021

- Front queue: #9 Normal Math
- Back queue: #20 Three's Company, #27 The Last Place You Look

### 2022

- Front queue: #6 Codebreaker Returned
- Back queue: #13 The Daily Grind, #22 Take Me Out to the State Machine

### 2023

- Front queue: #12 Who's Your Supervisor?, #14 Time Is in Your Hands
- Back queue: #25 Maxwell's Demon

### 2024

- Front queue: #8 The Proper Address
- Back queue: #14 Suit Up for Space, #17 Tracking Effort, #21 Pathfinder

### 2025

- Front queue: #15 Voynich Manuscript, #19 Timecard Helper
- Back queue: #21 Word Search

## Milestone Score Targets for 2:30

Use these as live checkpoint targets.

- Minute 60: 130.0 points average target.
- Minute 90: 180.0 points average target.
- Minute 120: 250.0 points average target.
- Minute 150: 316.0 points average target.

Pivot rules:

- If two L1/L2 attempts each exceed ~22 minutes, pivot to prepared L3+ queue.
- If score is below ~130 by minute 60, force value pivot (best available high-point candidate).
- If near-AC exists in final 20 minutes, prioritize conversion over new starts.

## One-Computer Team Strategy

### 2-Person Team

- Person A (driver): coding + submission only.
- Person B (navigator/solver): fully solves N+1 while A codes N.
- Hand-off packet from B to A: algorithm, complexity, edge tests, exact output format.
- Timeline: 0-10 triage, 10-70 front queue, 70-130 pivot queue, 130-150 stabilization.

### 3-Person Team

- Person A (driver): integration + submissions.
- Person B (solver lead): pre-solves next problem.
- Person C (solver + QA): pre-solves backup-next or high-value L3/L4/L5, plus adversarial tests.
- At all times: A coding current, B ready next, C ready backup-next.
- Timeline: 0-8 triage, 8-65 front/easy-medium assembly line, 65-130 value push, 130-150 conversion window.

## Why This Strategy Works

- It maximizes points-per-minute first, not ego-difficulty first.
- It uses data-confirmed queue transitions instead of random switching.
- It minimizes idle keyboard time on one computer setups.
- It converts near-solves into actual points before contest end.
