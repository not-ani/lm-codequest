# lm-codequest

Scrapes Code Quest year/problem metadata + PDFs and stores everything in SQLite.

## Install

```bash
bun install
```

## Run

```bash
bun run index.ts
```

## Analyze all problems (deterministic pass)

```bash
bun run scripts/remodel-points.ts
bun run scripts/analyze-problems.ts
bun run scripts/remodel-difficulty.ts
```

This analyzes every problem PDF and metadata record, then writes:

- `analysis/competition-insights.md` comprehensive trend report + per-problem insights
- `analysis/problems/{year}/{slug}.md` per-problem 5-8 bullet analysis
- `analysis/problem-json/{year}/{slug}.json` structured analysis payload
- `analysis/text/{year}/{slug}.{raw|clean}.txt` extracted text artifacts
- `analysis/trends/{year}.json` year-level trend summaries

Point modeling note:

- `scripts/remodel-points.ts` replaces API-sourced `problems.points` with a modeled ladder for strategy analysis.
- Exact 2022 packet points are anchored for the known 25 problems.
- Other problems are extrapolated by rank proxy and stored with model metadata in `problems` columns:
  - `source_points`
  - `modeled_points`
  - `point_model_version`
  - `point_model_source`
  - `point_rank`

Difficulty modeling note:

- `scripts/remodel-difficulty.ts` assigns a deterministic student-oriented class to every problem.
- It keeps legacy API difficulty in `problems.difficulty_level` and mirrors it in `problems.legacy_difficulty_level`.
- New fields added to `problems` include:
  - `difficulty_model_version`
  - `difficulty_score_raw`
  - `difficulty_score_final`
  - `difficulty_sort_score`
  - `difficulty_level_num`
  - `difficulty_label`
  - `difficulty_p`, `difficulty_d`, `difficulty_a`, `difficulty_s`, `difficulty_e`
  - `difficulty_override_delta`, `difficulty_override_reason`
  - `difficulty_competitor_hard_flag`
- Optional overrides file: `analysis/difficulty-overrides.json`.

Override shape:

```json
{
  "modelVersion": "v1-qualitative-pdase",
  "overrides": [
    {
      "year": 2024,
      "slug": "ship-refueling",
      "delta": 1,
      "reason": "Feels harder in contest conditions than raw heuristic.",
      "competitorHardFlag": true
    }
  ]
}
```

The script also adds analysis-focused SQLite tables:

- `problem_file_stats`
- `problem_text_artifacts`
- `problem_analysis`
- `year_trend_artifacts`
- `analysis_runs`

### Optional env vars

- `CODEQUEST_USER_ID` (default: demo UUID in script)
- `CODEQUEST_START_YEAR` (default: `2015`)
- `CODEQUEST_END_YEAR` (default: `2025`)
- `CODEQUEST_DATA_DIR` (default: `./data`)
- `CODEQUEST_DB_PATH` (default: `./data/codequest.sqlite`)

Example:

```bash
CODEQUEST_START_YEAR=2025 CODEQUEST_END_YEAR=2025 bun run index.ts
```

## Output

- `data/years/{year}.json` from `get-tag`
- `data/pdfs/{year}/{slug}.pdf` from static problem endpoint
- `data/codequest.sqlite` with `years`, `problems`, and `problem_tags` tables
- `data/problem-catalog.json` flattened problem list for downstream processing
