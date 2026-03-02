# Analysis Python Workspace

This UV-managed workspace generates longitudinal visuals for the Code Quest dataset.

## Run

```bash
cd ..
bun run scripts/remodel-points.ts
bun run scripts/analyze-problems.ts
bun run scripts/remodel-difficulty.ts
cd analysis-py
uv run main.py
uv run student_memo.py
uv run placements_analysis.py
```

## Outputs

- `analysis/visuals/yearly-volume-vs-time.png`
- `analysis/visuals/topic-share-heatmap.png`
- `analysis/visuals/implementation-difficulty-mix.png`
- `analysis/visuals/parsing-vs-debug-pressure.png`
- `analysis/visuals/evolution-metrics.json`
- `analysis/visuals/student-primary-secondary-roi.png`
- `analysis/visuals/student-first10-vs-optimal-150.png`
- `analysis/visuals/student-optimal-split-150.png`
- `analysis/visuals/student-milestone-targets-150.png`
- `analysis/visuals/student-strategy-metrics.json`
- `analysis/visuals/placement-points-trends.png`
- `analysis/visuals/placement-points-distribution.png`
- `analysis/visuals/placement-points-stats.json`
- `analysis/codequest-student-memo.md`
