# Code Quest Strategy (Modeled Points + Modeled Difficulty Classes)

## Scope

- Dataset source: `analysis/problem-json/2015` to `analysis/problem-json/2025` (264 records).
- Strategy scope: excludes `2019` (outlier) and uses the official 25-problem packet subset for `2022`.
- Point model in DB: `v2-2022-anchor-2026-tail`.
- Difficulty model in DB: `v1-qualitative-pdase`.
  - Legacy API difficulty remains stored in `problems.difficulty_level`.
  - New class fields are stored in `problems` (`difficulty_level_num`, `difficulty_label`, `difficulty_score_final`, `difficulty_sort_score`, `difficulty_p/d/a/s/e`).

## Legend

- `L1` quick-win, `L2` standard, `L3` tricky, `L4` hard, `L5` brutal.
- `#1`, `#2`, ...: proxy rank after sorting by `class level -> higher D tie-break -> estimated minutes -> slug`.
- `Primary Range`: highest ROI contiguous rank window (minimum 4 problems).
- `Secondary Range`: best non-overlapping follow-up range.
- `ROI`: points per minute (`points / estimated solve minutes`).

## Highest-ROI Ranges by Year (Excluding 2019)

| Year | Primary Range | Mix | Points | Est Min | ROI | Secondary Range | Secondary ROI |
| --- | --- | --- | ---: | ---: | ---: | --- | ---: |
| 2015 | 11-14 | L3 tricky x3 + L4 hard x1 | 185 | 190 | 0.974 | 4-7 | 0.879 |
| 2016 | 11-14 | L3 tricky x1 + L4 hard x3 | 210 | 149 | 1.409 | 7-10 | 1.176 |
| 2017 | 11-15 | L2 standard x5 | 300 | 143 | 2.098 | 19-23 | 2.028 |
| 2018 | 20-23 | L3 tricky x4 | 345 | 144 | 2.396 | 13-17 | 2.111 |
| 2020 | 7-11 | L2 standard x4 + L3 tricky x1 | 185 | 143 | 1.294 | 1-4 | 1.008 |
| 2021 | 20-23 | L3 tricky x1 + L4 hard x3 | 490 | 203 | 2.414 | 25-28 | 2.033 |
| 2022 | 20-23 | L4 hard x4 | 335 | 187 | 1.791 | 13-17 | 1.766 |
| 2023 | 12-15 | L3 tricky x4 | 330 | 166 | 1.988 | 22-25 | 1.775 |
| 2024 | 17-21 | L4 hard x5 | 410 | 226 | 1.814 | 8-11 | 1.512 |
| 2025 | 19-22 | L3 tricky x1 + L4 hard x3 | 360 | 186 | 1.935 | 15-18 | 1.705 |

## Recent-Year 2:30 Analysis (2021-2025)

| Year | Class Count | First 10 Mix | First 10 ROI | First-10 Points @150m | Model-Optimal Split @150m |
| --- | --- | --- | ---: | ---: | --- |
| 2021 | L1=6, L2=4, L3=10, L4=8, L5=1 | L1 quick-win x6 + L2 standard x4 | 1.147 | 85 | L2 standard x1 + L3 tricky x1 + L4 hard x1 -> 365 pts |
| 2022 | L1=4, L2=4, L3=10, L4=7, L5=0 | L1 quick-win x4 + L2 standard x4 + L3 tricky x2 | 1.254 | 160 | L2 standard x1 + L3 tricky x1 + L4 hard x1 -> 305 pts |
| 2023 | L1=2, L2=8, L3=8, L4=7, L5=0 | L1 quick-win x2 + L2 standard x8 | 1.218 | 95 | L3 tricky x2 + L4 hard x1 -> 315 pts |
| 2024 | L1=1, L2=7, L3=8, L4=8, L5=1 | L1 quick-win x1 + L2 standard x7 + L3 tricky x2 | 1.285 | 165 | L2 standard x1 + L3 tricky x1 + L4 hard x2 -> 285 pts |
| 2025 | L1=5, L2=2, L3=12, L4=6, L5=0 | L1 quick-win x5 + L2 standard x2 + L3 tricky x3 | 1.298 | 160 | L3 tricky x2 + L4 hard x1 -> 310 pts |

## Front Queue / Back Queue (Questions + Titles)

Use Front queue first, then Back queue when Front stalls.

- 2021: Front `#9 Normal Math`; Back `#20 Three's Company`, `#27 The Last Place You Look`.
- 2022: Front `#6 Codebreaker Returned`; Back `#13 The Daily Grind`, `#22 Take Me Out to the State Machine`.
- 2023: Front `#12 Who's Your Supervisor?`, `#14 Time Is in Your Hands`; Back `#25 Maxwell's Demon`.
- 2024: Front `#8 The Proper Address`; Back `#14 Suit Up for Space`, `#17 Tracking Effort`, `#21 Pathfinder`.
- 2025: Front `#15 Voynich Manuscript`, `#19 Timecard Helper`; Back `#21 Word Search`.

Tie-break rule: if candidates are tied on final score and minutes, pick higher `D` first (data-structure load). If still tied, pick the clearer statement for your team.

## 2:30 Milestone Targets

- Minute 60: ~130 points.
- Minute 90: ~180 points.
- Minute 120: ~250 points.
- Minute 150: ~316 points.

## One-Computer Team Playbook

### 2-person

- A (driver): implement + submit only.
- B (solver): pre-solve next problem (algorithm, complexity, edge cases, output format).
- Cadence: 0-10 triage, 10-70 front queue, 70-130 back queue, 130-150 conversion/fixes.

### 3-person

- A (driver): integration + submissions.
- B (solver lead): next problem complete sketch.
- C (solver/QA): backup-next or high-value L3/L4/L5, plus adversarial tests.
- Cadence: 0-8 triage, 8-65 assembly line, 65-130 value push, 130-150 conversion.

## Operational Rules

- If two L1/L2 attempts each exceed ~22 minutes without progress, pivot immediately.
- If minute-60 score is below target, switch from breadth (more easy) to value (best available high-point candidate).
- Final 20 minutes: convert near-AC runs before starting new cold problems.
