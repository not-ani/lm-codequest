import { Database } from "bun:sqlite";

type YearProblem = {
  id: number;
  title: string;
  slug: string;
  difficulty?: { level?: string };
};

type YearResponse = {
  id: number;
  label: string;
  slug: string;
  description: string;
  category: string;
  problems: YearProblem[];
  problems_aggregate?: { aggregate?: { count?: number } };
  count?: number;
};

type ProblemTag = {
  label?: string;
  slug?: string;
};

type ProblemMetadata = {
  id: number;
  active?: boolean;
  points?: number;
  title?: string;
  difficulty?: { level?: string };
  slug: string;
  description?: string;
  year?: string;
  other_tags?: Array<{
    tag?: {
      id?: number;
      label?: string;
      category?: string;
      slug?: string;
    };
  }>;
  status?: string;
  tags?: ProblemTag[];
  domjudgeID?: string;
};

const BASE_URL = "https://lmcodequestacademy.com";
const USER_ID = Bun.env.CODEQUEST_USER_ID;
const START_YEAR = Number(Bun.env.CODEQUEST_START_YEAR ?? "2015");
const END_YEAR = Number(Bun.env.CODEQUEST_END_YEAR ?? "2025");
const DATA_DIR = Bun.env.CODEQUEST_DATA_DIR ?? "./data";
const YEARS_DIR = `${DATA_DIR}/years`;
const PDFS_DIR = `${DATA_DIR}/pdfs`;
const DB_PATH = Bun.env.CODEQUEST_DB_PATH ?? `${DATA_DIR}/codequest.sqlite`;

function safeJsonStringify(value: unknown): string {
  return JSON.stringify(value, (_key, nestedValue) =>
    typeof nestedValue === "bigint" ? nestedValue.toString() : nestedValue,
  );
}

function ensureOk(response: Response, label: string): Response {
  if (!response.ok) {
    throw new Error(`${label} failed: HTTP ${response.status}`);
  }
  return response;
}

function toIntOrNull(value: unknown): number | null {
  if (value === null || value === undefined) return null;
  if (typeof value === "number") return Number.isFinite(value) ? value : null;
  if (typeof value === "string" && value.trim() !== "") {
    const n = Number(value);
    return Number.isFinite(n) ? n : null;
  }
  return null;
}

async function fetchYear(year: number): Promise<YearResponse> {
  const url = `${BASE_URL}/api/quest/get-tag?slug=${year}&userId=${USER_ID}`;
  const response = ensureOk(
    await fetch(url, {
      method: "GET",
      headers: {
        accept: "application/json, text/plain, */*",
      },
    }),
    `get-tag ${year}`,
  );

  return (await response.json()) as YearResponse;
}

async function fetchProblem(slug: string): Promise<ProblemMetadata> {
  const url = `${BASE_URL}/api/quest/get-problem?slug=${encodeURIComponent(slug)}&userID=${USER_ID}`;
  const response = ensureOk(
    await fetch(url, {
      method: "GET",
      headers: {
        accept: "application/json, text/plain, */*",
      },
    }),
    `get-problem ${slug}`,
  );

  return (await response.json()) as ProblemMetadata;
}

async function fetchProblemPdf(slug: string): Promise<Uint8Array> {
  const url = `${BASE_URL}/api/static/problems/${encodeURIComponent(slug)}`;
  const response = ensureOk(await fetch(url), `problem pdf ${slug}`);
  const bytes = new Uint8Array(await response.arrayBuffer());

  if (bytes.byteLength === 0) {
    throw new Error(`problem pdf ${slug} failed: empty payload`);
  }

  return bytes;
}

function initDb(db: Database): void {
  db.run("PRAGMA journal_mode = WAL;");
  db.run("PRAGMA foreign_keys = ON;");

  db.run(`
    CREATE TABLE IF NOT EXISTS years (
      year INTEGER PRIMARY KEY,
      tag_id INTEGER,
      label TEXT,
      slug TEXT,
      description TEXT,
      category TEXT,
      problem_count INTEGER,
      json_path TEXT,
      raw_json TEXT,
      fetched_at TEXT NOT NULL
    );
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS problems (
      id INTEGER PRIMARY KEY,
      slug TEXT NOT NULL UNIQUE,
      title TEXT,
      year INTEGER,
      active INTEGER,
      points INTEGER,
      difficulty_level TEXT,
      status TEXT,
      description TEXT,
      domjudge_id TEXT,
      pdf_path TEXT,
      pdf_url TEXT,
      metadata_json TEXT,
      fetched_at TEXT NOT NULL,
      FOREIGN KEY (year) REFERENCES years(year)
    );
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS problem_tags (
      problem_id INTEGER NOT NULL,
      tag_id INTEGER,
      tag_label TEXT,
      tag_slug TEXT,
      tag_category TEXT,
      source TEXT NOT NULL,
      raw_json TEXT,
      PRIMARY KEY (problem_id, tag_slug, source),
      FOREIGN KEY (problem_id) REFERENCES problems(id) ON DELETE CASCADE
    );
  `);
}

async function main(): Promise<void> {
  if (
    Number.isNaN(START_YEAR) ||
    Number.isNaN(END_YEAR) ||
    START_YEAR > END_YEAR
  ) {
    throw new Error(`Invalid year range: ${START_YEAR}-${END_YEAR}`);
  }

  await Bun.$`mkdir -p ${DATA_DIR} ${YEARS_DIR} ${PDFS_DIR}`;

  using db = new Database(DB_PATH, { create: true, strict: true });
  initDb(db);

  const upsertYear = db.query(`
    INSERT INTO years (
      year, tag_id, label, slug, description, category, problem_count, json_path, raw_json, fetched_at
    ) VALUES (
      $year, $tag_id, $label, $slug, $description, $category, $problem_count, $json_path, $raw_json, $fetched_at
    )
    ON CONFLICT(year) DO UPDATE SET
      tag_id = excluded.tag_id,
      label = excluded.label,
      slug = excluded.slug,
      description = excluded.description,
      category = excluded.category,
      problem_count = excluded.problem_count,
      json_path = excluded.json_path,
      raw_json = excluded.raw_json,
      fetched_at = excluded.fetched_at;
  `);

  const upsertProblem = db.query(`
    INSERT INTO problems (
      id, slug, title, year, active, points, difficulty_level, status, description,
      domjudge_id, pdf_path, pdf_url, metadata_json, fetched_at
    ) VALUES (
      $id, $slug, $title, $year, $active, $points, $difficulty_level, $status, $description,
      $domjudge_id, $pdf_path, $pdf_url, $metadata_json, $fetched_at
    )
    ON CONFLICT(id) DO UPDATE SET
      slug = excluded.slug,
      title = excluded.title,
      year = excluded.year,
      active = excluded.active,
      points = excluded.points,
      difficulty_level = excluded.difficulty_level,
      status = excluded.status,
      description = excluded.description,
      domjudge_id = excluded.domjudge_id,
      pdf_path = excluded.pdf_path,
      pdf_url = excluded.pdf_url,
      metadata_json = excluded.metadata_json,
      fetched_at = excluded.fetched_at;
  `);

  const upsertTag = db.query(`
    INSERT INTO problem_tags (
      problem_id, tag_id, tag_label, tag_slug, tag_category, source, raw_json
    ) VALUES (
      $problem_id, $tag_id, $tag_label, $tag_slug, $tag_category, $source, $raw_json
    )
    ON CONFLICT(problem_id, tag_slug, source) DO UPDATE SET
      tag_id = excluded.tag_id,
      tag_label = excluded.tag_label,
      tag_category = excluded.tag_category,
      raw_json = excluded.raw_json;
  `);

  const clearProblemTagsBySource = db.query(
    "DELETE FROM problem_tags WHERE problem_id = $problem_id AND source = $source",
  );

  const allProblemRows: Array<{
    year: number;
    slug: string;
    title: string;
    id: number;
    difficulty_level: string | null;
    points: number | null;
    pdf_path: string;
  }> = [];

  for (let year = START_YEAR; year <= END_YEAR; year += 1) {
    console.log(`Fetching year ${year}...`);
    const yearData = await fetchYear(year);

    const yearFilePath = `${YEARS_DIR}/${year}.json`;
    await Bun.write(yearFilePath, `${JSON.stringify(yearData, null, 2)}\n`);

    const fetchedAt = new Date().toISOString();
    const problemCount =
      toIntOrNull(yearData.count) ??
      toIntOrNull(yearData.problems_aggregate?.aggregate?.count) ??
      yearData.problems.length;

    upsertYear.run({
      year,
      tag_id: toIntOrNull(yearData.id),
      label: yearData.label,
      slug: yearData.slug,
      description: yearData.description,
      category: yearData.category,
      problem_count: problemCount,
      json_path: yearFilePath,
      raw_json: safeJsonStringify(yearData),
      fetched_at: fetchedAt,
    });

    const yearPdfDir = `${PDFS_DIR}/${year}`;
    await Bun.$`mkdir -p ${yearPdfDir}`;

    for (const problem of yearData.problems) {
      const slug = problem.slug;
      const title = problem.title;
      const difficultyFromYearJson = problem.difficulty?.level ?? null;

      console.log(`  - ${slug}`);

      const [problemMeta, pdfBytes] = await Promise.all([
        fetchProblem(slug),
        fetchProblemPdf(slug),
      ]);

      const pdfPath = `${yearPdfDir}/${slug}.pdf`;
      await Bun.write(pdfPath, pdfBytes);

      const normalizedYear =
        toIntOrNull(problemMeta.year) ?? toIntOrNull(yearData.slug) ?? year;

      const difficultyLevel =
        problemMeta.difficulty?.level ?? difficultyFromYearJson;

      upsertProblem.run({
        id: problemMeta.id,
        slug: problemMeta.slug,
        title: problemMeta.title ?? title,
        year: normalizedYear,
        active:
          problemMeta.active === undefined ? null : Number(problemMeta.active),
        points: toIntOrNull(problemMeta.points),
        difficulty_level: difficultyLevel,
        status: problemMeta.status ?? null,
        description: problemMeta.description ?? null,
        domjudge_id: problemMeta.domjudgeID ?? null,
        pdf_path: pdfPath,
        pdf_url: `${BASE_URL}/api/static/problems/${encodeURIComponent(slug)}`,
        metadata_json: safeJsonStringify(problemMeta),
        fetched_at: fetchedAt,
      });

      clearProblemTagsBySource.run({
        problem_id: problemMeta.id,
        source: "tags",
      });
      clearProblemTagsBySource.run({
        problem_id: problemMeta.id,
        source: "other_tags",
      });

      for (const tag of problemMeta.tags ?? []) {
        upsertTag.run({
          problem_id: problemMeta.id,
          tag_id: null,
          tag_label: tag.label ?? null,
          tag_slug: tag.slug ?? null,
          tag_category: null,
          source: "tags",
          raw_json: safeJsonStringify(tag),
        });
      }

      for (const wrapper of problemMeta.other_tags ?? []) {
        const tag = wrapper.tag;
        if (!tag) continue;

        upsertTag.run({
          problem_id: problemMeta.id,
          tag_id: toIntOrNull(tag.id),
          tag_label: tag.label ?? null,
          tag_slug: tag.slug ?? null,
          tag_category: tag.category ?? null,
          source: "other_tags",
          raw_json: safeJsonStringify(tag),
        });
      }

      allProblemRows.push({
        year: normalizedYear,
        slug: problemMeta.slug,
        title: problemMeta.title ?? title,
        id: problemMeta.id,
        difficulty_level: difficultyLevel,
        points: toIntOrNull(problemMeta.points),
        pdf_path: pdfPath,
      });
    }
  }

  allProblemRows.sort((a, b) => {
    if (a.year !== b.year) return a.year - b.year;
    return a.slug.localeCompare(b.slug);
  });

  const catalogPath = `${DATA_DIR}/problem-catalog.json`;
  await Bun.write(catalogPath, `${JSON.stringify(allProblemRows, null, 2)}\n`);

  console.log("Done.");
  console.log(`- Database: ${DB_PATH}`);
  console.log(`- Year JSONs: ${YEARS_DIR}`);
  console.log(`- PDFs: ${PDFS_DIR}`);
  console.log(`- Catalog: ${catalogPath}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
