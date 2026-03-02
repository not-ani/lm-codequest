import { Database } from "bun:sqlite";

type ProblemRow = {
  id: number;
  year: number | null;
  slug: string;
  title: string | null;
  difficulty_level: string | null;
  points: number | null;
  estimated_solve_minutes: number | null;
};

const DATA_DIR = Bun.env.CODEQUEST_DATA_DIR ?? "./data";
const DB_PATH = Bun.env.CODEQUEST_DB_PATH ?? `${DATA_DIR}/codequest.sqlite`;

const MODEL_VERSION = "v2-2022-anchor-2026-tail";

const OFFICIAL_2022_POINTS_BY_SLUG: Record<string, number> = {
  "null-cipher": 5,
  "leak-loss": 5,
  "the-good-ship-input": 10,
  "special-treatment": 15,
  "tricky-timecards": 20,
  "find-the-missing-sensor": 25,
  "power-to-persevere": 25,
  "dna-storage": 30,
  "past-is-prologue": 35,
  "emergency-update": 40,
  "counting-out-rhyme": 45,
  "morse-code": 50,
  "what-to-do": 55,
  "you-can-depend-on-me": 60,
  "codebreaker-returned": 65,
  "synaptic-server": 70,
  "get-out-the-vote": 75,
  "this-is-rocket-science": 75,
  "trust-but-verify": 80,
  plink: 85,
  "shopping-spree": 90,
  "calling-all-firefighters": 100,
  amazeing: 100,
  "the-daily-grind": 110,
  "take-me-out-to-the-state-machine": 130,
};

// User-provided 2026 ladder; P11 is guesstimated to 30.
const LADDER_2026: Record<number, number> = {
  1: 5,
  2: 5,
  3: 10,
  4: 10,
  5: 15,
  6: 15,
  7: 20,
  8: 20,
  9: 25,
  10: 25,
  11: 30,
  12: 35,
  13: 40,
  14: 45,
  15: 50,
  16: 50,
  17: 55,
  18: 55,
  19: 60,
  20: 65,
  21: 70,
  22: 75,
  23: 75,
  24: 80,
  25: 90,
  26: 95,
  27: 95,
  28: 100,
  29: 110,
  30: 120,
};

const OFFICIAL_2022_SET = new Set(Object.keys(OFFICIAL_2022_POINTS_BY_SLUG));

function toDifficulty(level: string | null): number {
  const parsed = Number.parseInt(level ?? "", 10);
  if (!Number.isFinite(parsed)) return 9;
  return parsed;
}

function ensureColumn(db: Database, columnName: string, sqliteType: string): void {
  const columns = db.query("PRAGMA table_info(problems)").all() as Array<{ name: string }>;
  const hasColumn = columns.some((column) => column.name === columnName);
  if (!hasColumn) {
    db.run(`ALTER TABLE problems ADD COLUMN ${columnName} ${sqliteType}`);
  }
}

function ladder2026(rank: number): number {
  return LADDER_2026[rank] ?? LADDER_2026[30] ?? 120;
}

function anchor2022ByRank(rank: number): number {
  return OFFICIAL_2022_POINTS_BY_RANK[rank] ?? OFFICIAL_2022_POINTS_BY_RANK[25] ?? 130;
}

function anchor2022BySlug(slug: string): number {
  return OFFICIAL_2022_POINTS_BY_SLUG[slug] ?? 130;
}

function buildGeneralizedPointsByRank(maxRank: number): Map<number, number> {
  const pointsByRank = new Map<number, number>();

  for (let rank = 1; rank <= maxRank; rank += 1) {
    if (rank <= 25) {
      const point = anchor2022ByRank(rank);
      pointsByRank.set(rank, point);
      continue;
    }

    if (rank <= 30) {
      const rank25 = anchor2022ByRank(25);
      const delta = ladder2026(rank) - ladder2026(25);
      pointsByRank.set(rank, rank25 + delta);
      continue;
    }

    const rank30 = pointsByRank.get(30) ?? 160;
    pointsByRank.set(rank, rank30 + (rank - 30) * 10);
  }

  return pointsByRank;
}

const OFFICIAL_2022_ORDER: string[] = [
  "null-cipher",
  "leak-loss",
  "the-good-ship-input",
  "special-treatment",
  "tricky-timecards",
  "find-the-missing-sensor",
  "power-to-persevere",
  "dna-storage",
  "past-is-prologue",
  "emergency-update",
  "counting-out-rhyme",
  "morse-code",
  "what-to-do",
  "you-can-depend-on-me",
  "codebreaker-returned",
  "synaptic-server",
  "get-out-the-vote",
  "this-is-rocket-science",
  "trust-but-verify",
  "plink",
  "shopping-spree",
  "calling-all-firefighters",
  "amazeing",
  "the-daily-grind",
  "take-me-out-to-the-state-machine",
];

const OFFICIAL_2022_POINTS_BY_RANK: number[] = [
  0,
  ...OFFICIAL_2022_ORDER.map((slug) => OFFICIAL_2022_POINTS_BY_SLUG[slug] ?? 130),
];

type ModeledRow = {
  id: number;
  year: number;
  slug: string;
  title: string;
  sourcePoints: number | null;
  pointRank: number;
  modeledPoints: number;
  pointSource: string;
};

async function main(): Promise<void> {
  using db = new Database(DB_PATH, { create: true, strict: true });

  ensureColumn(db, "source_points", "INTEGER");
  ensureColumn(db, "modeled_points", "INTEGER");
  ensureColumn(db, "point_model_version", "TEXT");
  ensureColumn(db, "point_model_source", "TEXT");
  ensureColumn(db, "point_rank", "INTEGER");

  db.run("UPDATE problems SET source_points = points WHERE source_points IS NULL");

  const rows = db
    .query(
      `
      SELECT
        p.id,
        p.year,
        p.slug,
        p.title,
        p.difficulty_level,
        p.points,
        a.estimated_solve_minutes
      FROM problems p
      LEFT JOIN problem_analysis a ON a.problem_id = p.id
      ORDER BY p.year ASC, p.slug ASC
      `,
    )
    .all() as ProblemRow[];

  const byYear = new Map<number, ProblemRow[]>();
  for (const row of rows) {
    if (!row.year) continue;
    if (!byYear.has(row.year)) byYear.set(row.year, []);
    byYear.get(row.year)?.push(row);
  }

  const maxRank = Math.max(
    ...Array.from(byYear.values()).map((entries) => entries.length),
  );
  const generalizedPointsByRank = buildGeneralizedPointsByRank(maxRank);

  const modeled: ModeledRow[] = [];

  for (const [year, entries] of byYear.entries()) {
    const sorted = [...entries].sort((a, b) => {
      const difficultyDelta = toDifficulty(a.difficulty_level) - toDifficulty(b.difficulty_level);
      if (difficultyDelta !== 0) return difficultyDelta;

      const minuteA = a.estimated_solve_minutes ?? 999;
      const minuteB = b.estimated_solve_minutes ?? 999;
      if (minuteA !== minuteB) return minuteA - minuteB;

      return a.slug.localeCompare(b.slug);
    });

    for (let i = 0; i < sorted.length; i += 1) {
      const row = sorted[i];
      if (!row) continue;
      const pointRank = i + 1;

      let modeledPoints = generalizedPointsByRank.get(pointRank) ?? generalizedPointsByRank.get(maxRank) ?? 5;
      let pointSource = "extrapolated_generalized_rank";

      if (year === 2022 && OFFICIAL_2022_SET.has(row.slug)) {
        modeledPoints = anchor2022BySlug(row.slug);
        pointSource = "anchor_2022_exact";
      }

      modeled.push({
        id: row.id,
        year,
        slug: row.slug,
        title: row.title ?? row.slug,
        sourcePoints: row.points,
        pointRank,
        modeledPoints,
        pointSource,
      });
    }
  }

  const update = db.query(
    `
    UPDATE problems
    SET
      points = $points,
      modeled_points = $modeled_points,
      point_model_version = $point_model_version,
      point_model_source = $point_model_source,
      point_rank = $point_rank
    WHERE id = $id
    `,
  );

  for (const row of modeled) {
    update.run({
      id: row.id,
      points: row.modeledPoints,
      modeled_points: row.modeledPoints,
      point_model_version: MODEL_VERSION,
      point_model_source: row.pointSource,
      point_rank: row.pointRank,
    });
  }

  const modeledBySource = new Map<string, number>();
  for (const row of modeled) {
    modeledBySource.set(row.pointSource, (modeledBySource.get(row.pointSource) ?? 0) + 1);
  }

  const byYearSummary = Array.from(byYear.keys())
    .sort((a, b) => a - b)
    .map((year) => {
      const rowsForYear = modeled.filter((row) => row.year === year);
      const total = rowsForYear.reduce((sum, row) => sum + row.modeledPoints, 0);
      const anchorCount = rowsForYear.filter((row) => row.pointSource === "anchor_2022_exact").length;
      return {
        year,
        problemCount: rowsForYear.length,
        modeledTotalPoints: total,
        anchorCount,
        minPoint: Math.min(...rowsForYear.map((row) => row.modeledPoints)),
        maxPoint: Math.max(...rowsForYear.map((row) => row.modeledPoints)),
      };
    });

  const pointDistribution = db
    .query("SELECT points, COUNT(*) AS count FROM problems GROUP BY points ORDER BY points")
    .all() as Array<{ points: number; count: number }>;

  const summary = {
    modelVersion: MODEL_VERSION,
    dbPath: DB_PATH,
    guessed2026Problem11: 30,
    notes: [
      "Used exact 2022 mapping for the 25 known official problems by slug.",
      "Generalized other years by rank proxy (difficulty -> estimated minutes -> slug).",
      "Ranks 1-25 follow 2022 anchor ladder; ranks 26-30 follow 2026 tail deltas rebased to 2022 rank 25.",
      "Ranks >30 extrapolate by +10 points per rank.",
    ],
    modeledCount: modeled.length,
    sourceBreakdown: Object.fromEntries(modeledBySource.entries()),
    pointDistribution,
    yearSummary: byYearSummary,
  };

  const outPath = "./analysis/point-model-summary.json";
  await Bun.write(outPath, JSON.stringify(summary, null, 2) + "\n");

  console.log(`Updated modeled points for ${modeled.length} problems.`);
  console.log(`Model version: ${MODEL_VERSION}`);
  console.log(`Summary: ${outPath}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
