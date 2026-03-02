import { Database } from "bun:sqlite";
import { existsSync, readFileSync, rmSync, writeFileSync } from "node:fs";

const OFFICIAL_2022_SLUGS = [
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

const OFFICIAL_SET = new Set(OFFICIAL_2022_SLUGS);

type ExtraRow = {
  id: number;
  slug: string;
  title: string | null;
};

function removeIfExists(path: string): boolean {
  if (!existsSync(path)) return false;
  rmSync(path, { force: true });
  return true;
}

function main(): void {
  using db = new Database("./data/codequest.sqlite", { create: true, strict: true });
  db.run("PRAGMA foreign_keys = ON;");

  const placeholders = OFFICIAL_2022_SLUGS.map(() => "?").join(",");

  const extras = db
    .query(`
      SELECT id, slug, title
      FROM problems
      WHERE year = 2022
        AND slug NOT IN (${placeholders})
      ORDER BY slug
    `)
    .all(...OFFICIAL_2022_SLUGS) as ExtraRow[];

  if (extras.length === 0) {
    console.log("No non-official 2022 problems found. Nothing to prune.");
    return;
  }

  db.run("BEGIN");
  try {
    db.query(`
      DELETE FROM problems
      WHERE year = 2022
        AND slug NOT IN (${placeholders})
    `).run(...OFFICIAL_2022_SLUGS);

    db.query("UPDATE years SET problem_count = 25 WHERE year = 2022").run();
    db.run("COMMIT");
  } catch (error) {
    db.run("ROLLBACK");
    throw error;
  }

  const removedFiles: string[] = [];
  for (const row of extras) {
    const slug = row.slug;
    const targets = [
      `./data/pdfs/2022/${slug}.pdf`,
      `./analysis/problem-json/2022/${slug}.json`,
      `./analysis/problems/2022/${slug}.md`,
      `./analysis/text/2022/${slug}.raw.txt`,
      `./analysis/text/2022/${slug}.clean.txt`,
    ];

    for (const target of targets) {
      if (removeIfExists(target)) {
        removedFiles.push(target);
      }
    }
  }

  const catalogPath = "./data/problem-catalog.json";
  if (existsSync(catalogPath)) {
    const raw = readFileSync(catalogPath, "utf8");
    const parsed = JSON.parse(raw) as Array<{ year?: number | string; slug?: string }>;

    const filtered = parsed.filter((row) => {
      const year = Number(row.year ?? 0);
      const slug = String(row.slug ?? "");
      if (year !== 2022) return true;
      return OFFICIAL_SET.has(slug);
    });

    writeFileSync(catalogPath, `${JSON.stringify(filtered, null, 2)}\n`, "utf8");
  }

  const summaryPath = "./analysis/prune-2022-summary.json";
  const summary = {
    removedCount: extras.length,
    removed: extras,
    removedFileCount: removedFiles.length,
    removedFiles,
    officialCountKept: OFFICIAL_2022_SLUGS.length,
  };
  writeFileSync(summaryPath, `${JSON.stringify(summary, null, 2)}\n`, "utf8");

  console.log(`Pruned ${extras.length} non-official 2022 problems.`);
  console.log(`Removed ${removedFiles.length} related files.`);
  console.log(`Summary: ${summaryPath}`);
}

main();
