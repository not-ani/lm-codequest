import { Database } from "bun:sqlite";

type ParsingDifficulty = "low" | "medium" | "high";
type DebugRisk = "low" | "medium" | "high";

type ProblemJsonRecord = {
  problemId?: number;
  year?: number;
  slug?: string;
  title?: string;
  points?: number;
  difficultyLevel?: string | null;
  parsingDifficulty?: ParsingDifficulty;
  debugRisk?: DebugRisk;
  estimatedSolveMinutes?: number;
  hasMultipleTestcases?: boolean;
  sampleInputLines?: number;
  sampleOutputLines?: number;
  algorithmPatterns?: string[];
  dataStructures?: string[];
  edgeCases?: string[];
  constraintSignals?: string[];
  tags?: string[];
  primaryTopic?: string;
  secondaryTopics?: string[];
  outputPattern?: string;
  sections?: {
    problem_description?: string;
    input?: string;
    output?: string;
    sample_input?: string;
    sample_output?: string;
  };
  bullets?: string[];
  legacyDifficultyLevel?: string | null;
  difficultyModelVersion?: string;
  difficultyScoreRaw?: number;
  difficultyScoreFinal?: number;
  difficultySortScore?: number;
  difficultyClassLevel?: number;
  difficultyClassLabel?: string;
  difficultyDimensions?: {
    p: number;
    d: number;
    a: number;
    s: number;
    e: number;
  };
  difficultyOverride?: {
    delta: number;
    reason: string;
    competitorHardFlag: boolean;
  } | null;
  difficultyCompetitorHardFlag?: boolean;
};

type DifficultyDimensions = {
  p: number;
  d: number;
  a: number;
  s: number;
  e: number;
};

type DifficultyResult = {
  rawScore: number;
  finalScore: number;
  sortScore: number;
  classLevel: number;
  classLabel: string;
  dimensions: DifficultyDimensions;
  overrideDelta: number;
  overrideReason: string;
  competitorHardFlag: boolean;
};

type OverrideEntry = {
  year?: number;
  slug: string;
  delta?: number;
  reason?: string;
  competitorHardFlag?: boolean;
};

type OverridesFile = {
  modelVersion?: string;
  overrides?: OverrideEntry[];
};

type ProblemRow = {
  id: number;
  difficulty_level: string | null;
};

const DATA_DIR = Bun.env.CODEQUEST_DATA_DIR ?? "./data";
const DB_PATH = Bun.env.CODEQUEST_DB_PATH ?? `${DATA_DIR}/codequest.sqlite`;
const ANALYSIS_DIR = Bun.env.CODEQUEST_ANALYSIS_DIR ?? "./analysis";
const PROBLEM_JSON_DIR = `${ANALYSIS_DIR}/problem-json`;
const PROBLEM_MD_DIR = `${ANALYSIS_DIR}/problems`;
const COMPETITION_REPORT_PATH = `${ANALYSIS_DIR}/competition-insights.md`;
const OVERRIDES_PATH = `${ANALYSIS_DIR}/difficulty-overrides.json`;
const SUMMARY_PATH = `${ANALYSIS_DIR}/difficulty-model-summary.json`;

const MODEL_VERSION = "v1-qualitative-pdase";

const LABEL_BY_LEVEL: Record<number, string> = {
  1: "quick-win",
  2: "standard",
  3: "tricky",
  4: "hard",
  5: "brutal",
};

function ensureColumn(db: Database, columnName: string, sqliteType: string): void {
  const columns = db.query("PRAGMA table_info(problems)").all() as Array<{ name: string }>;
  const hasColumn = columns.some((column) => column.name === columnName);
  if (!hasColumn) {
    db.run(`ALTER TABLE problems ADD COLUMN ${columnName} ${sqliteType}`);
  }
}

function clamp(value: number, minValue: number, maxValue: number): number {
  return Math.max(minValue, Math.min(maxValue, value));
}

function toTitleCase(value: string): string {
  return value
    .split("-")
    .map((part) => (part.length > 0 ? part.charAt(0).toUpperCase() + part.slice(1) : part))
    .join(" ");
}

function asInt(value: unknown, fallback = 0): number {
  const parsed =
    typeof value === "number"
      ? value
      : typeof value === "string"
        ? Number.parseInt(value, 10)
        : Number.NaN;
  return Number.isFinite(parsed) ? parsed : fallback;
}

function buildCorpus(record: ProblemJsonRecord): string {
  const chunks = [
    record.title,
    record.outputPattern,
    record.sections?.problem_description,
    record.sections?.input,
    record.sections?.output,
    record.sections?.sample_input,
    record.sections?.sample_output,
    ...(record.constraintSignals ?? []),
    ...(record.edgeCases ?? []),
  ];

  return chunks
    .filter((chunk): chunk is string => typeof chunk === "string" && chunk.trim().length > 0)
    .join("\n")
    .toLowerCase();
}

function countCorpusHits(corpus: string, needles: string[]): number {
  let hits = 0;
  for (const needle of needles) {
    if (corpus.includes(needle)) hits += 1;
  }
  return hits;
}

function inferP(record: ProblemJsonRecord, corpus: string): number {
  const parsingBase =
    record.parsingDifficulty === "high" ? 2 : record.parsingDifficulty === "medium" ? 1 : 0;

  let score = parsingBase;
  const sampleInputLines = asInt(record.sampleInputLines);
  const sampleOutputLines = asInt(record.sampleOutputLines);

  if (record.hasMultipleTestcases && sampleInputLines >= 12) {
    score += 1;
  }
  if (sampleOutputLines >= 8) {
    score += 1;
  }

  const strictOutput = /(exact|strict|scientific notation|decimal places|leading zero|case-sensitive)/i.test(
    corpus,
  );
  if (strictOutput) {
    score += 1;
  }

  const strongNumeric =
    /(bigint|arbitrary precision|18446744073709551615|\b\d{20,}\b|10\s*\^\s*\d{3,}|10\s*\*\*\s*\d{3,})/i.test(
      corpus,
    );
  const moderateNumeric =
    /(64-bit|unsigned integer|overflow|floating point|scientific notation|decimal places|precision|exponent)/i.test(
      corpus,
    );

  if (strongNumeric) {
    score = Math.max(score, 3);
  } else if (moderateNumeric) {
    score += 1;
  }

  return clamp(score, 0, 3);
}

function inferD(record: ProblemJsonRecord, corpus: string): number {
  const patterns = new Set(record.algorithmPatterns ?? []);
  const structures = new Set(record.dataStructures ?? []);

  let score = 0;

  if (
    structures.has("hash-map") ||
    structures.has("sorted-array") ||
    structures.has("queue-or-stack") ||
    structures.has("recursion-stack")
  ) {
    score = Math.max(score, 1);
  }

  if (
    patterns.has("record-aggregation") ||
    patterns.has("frequency-counting") ||
    patterns.has("sorting-ordering") ||
    patterns.has("binary-bit-logic") ||
    patterns.has("number-theory")
  ) {
    score = Math.max(score, 1);
  }

  if (
    patterns.has("graph-search") ||
    patterns.has("recursion-backtracking") ||
    patterns.has("state-machine-simulation") ||
    structures.has("graph-adjacency-list")
  ) {
    score = Math.max(score, 2);
  }

  if (structures.size >= 4) {
    score = Math.max(score, 2);
  }

  const advancedDs =
    /(segment tree|fenwick|binary indexed tree|union[- ]find|disjoint set|trie|priority queue|balanced tree|interval tree)/i.test(
      corpus,
    );
  if (advancedDs) {
    score = 3;
  }

  return clamp(score, 0, 3);
}

function inferA(record: ProblemJsonRecord, corpus: string): number {
  const patterns = new Set(record.algorithmPatterns ?? []);
  const hasDirectOnly = patterns.size === 1 && patterns.has("direct-implementation");

  let score = 0;
  if (!hasDirectOnly && patterns.size > 0) {
    score = 1;
  }

  if (patterns.has("graph-search") || patterns.has("recursion-backtracking")) {
    score = Math.max(score, 2);
  }

  if (patterns.has("state-machine-simulation") && patterns.has("date-time-arithmetic")) {
    score = Math.max(score, 2);
  }

  if (patterns.size >= 4) {
    score += 1;
  }

  const advancedAlgo =
    /(dynamic programming|dijkstra|bellman|floyd|topological|memoization|max flow|min cut|suffix array)/i.test(
      corpus,
    );
  if (advancedAlgo || patterns.size >= 5 || (patterns.has("graph-search") && patterns.has("recursion-backtracking"))) {
    score = Math.max(score, 3);
  }

  return clamp(score, 0, 3);
}

function inferS(record: ProblemJsonRecord): number {
  const patterns = new Set(record.algorithmPatterns ?? []);

  let score =
    record.debugRisk === "high" ? 2 : record.debugRisk === "medium" ? 1 : 0;

  const sampleInputLines = asInt(record.sampleInputLines);
  if (record.hasMultipleTestcases && sampleInputLines >= 10) {
    score += 1;
  }
  if (patterns.has("state-machine-simulation") || patterns.has("grid-simulation")) {
    score += 1;
  }
  if (patterns.has("date-time-arithmetic")) {
    score += 1;
  }
  if (sampleInputLines >= 30) {
    score += 1;
  }
  if (record.parsingDifficulty === "high") {
    score += 1;
  }

  return clamp(score, 0, 3);
}

function inferE(record: ProblemJsonRecord, corpus: string): number {
  const edgeCount = record.edgeCases?.length ?? 0;
  let score = 0;

  if (edgeCount >= 2) score = 1;
  if (edgeCount >= 4) score = 2;
  if (edgeCount >= 6) score = 3;

  const boundaryHits = countCorpusHits(corpus, [
    "tie",
    "boundary",
    "off-by-one",
    "overflow",
    "empty",
    "zero",
    "negative",
    "wrap",
    "rollover",
    "case-sensitive",
  ]);

  if (boundaryHits >= 3) {
    score += 1;
  }
  if ((record.constraintSignals?.length ?? 0) >= 4) {
    score += 1;
  }

  return clamp(score, 0, 3);
}

function levelFromScore(score: number): number {
  if (score <= 3) return 1;
  if (score <= 6) return 2;
  if (score <= 9) return 3;
  if (score <= 12) return 4;
  return 5;
}

function toCoreObjectiveBullet(record: ProblemJsonRecord, result: DifficultyResult): string {
  const primaryTopic = toTitleCase(record.primaryTopic ?? "general-algorithmic");
  const tags = (record.tags ?? []).join(", ") || "none";
  const secondary =
    (record.secondaryTopics ?? []).map((topic) => toTitleCase(topic)).join(", ") || "none";
  const legacy = record.difficultyLevel ?? "unknown";
  const points = record.points ?? "?";

  return `Core objective: this is primarily a ${primaryTopic} problem (L${result.classLevel} ${result.classLabel}, score ${result.finalScore}/15; legacy ${legacy}/4, ${points} points) with tags [${tags}] and secondary signals in [${secondary}].`;
}

function scoreProblem(
  record: ProblemJsonRecord,
  override: OverrideEntry | null,
): DifficultyResult {
  const corpus = buildCorpus(record);

  const dimensions: DifficultyDimensions = {
    p: inferP(record, corpus),
    d: inferD(record, corpus),
    a: inferA(record, corpus),
    s: inferS(record),
    e: inferE(record, corpus),
  };

  const rawScore = dimensions.p + dimensions.d + dimensions.a + dimensions.s + dimensions.e;

  const overrideDelta = clamp(asInt(override?.delta, 0), -2, 2);
  const overrideReason = (override?.reason ?? "").trim();
  const competitorHardFlag = Boolean(override?.competitorHardFlag);

  const finalScore = clamp(rawScore + overrideDelta, 0, 15);
  const classLevel = levelFromScore(finalScore);
  const classLabel = LABEL_BY_LEVEL[classLevel] ?? "tricky";

  return {
    rawScore,
    finalScore,
    sortScore: finalScore * 10 + dimensions.d,
    classLevel,
    classLabel,
    dimensions,
    overrideDelta,
    overrideReason,
    competitorHardFlag,
  };
}

function parseYearAndSlug(jsonPath: string): { year: number; slug: string } {
  const match = jsonPath.match(/problem-json\/(\d{4})\/([^/]+)\.json$/);
  if (!match?.[1] || !match[2]) {
    throw new Error(`Unable to infer year/slug from path: ${jsonPath}`);
  }
  return {
    year: Number.parseInt(match[1], 10),
    slug: match[2],
  };
}

async function loadOverrides(): Promise<Map<string, OverrideEntry>> {
  const file = Bun.file(OVERRIDES_PATH);
  if (!(await file.exists())) {
    return new Map();
  }

  const payload = (await file.json()) as OverridesFile;
  const map = new Map<string, OverrideEntry>();

  for (const entry of payload.overrides ?? []) {
    const slug = entry.slug?.trim();
    if (!slug) continue;
    const key = entry.year ? `${entry.year}/${slug}` : `*/${slug}`;
    map.set(key, entry);
  }

  return map;
}

function lookupOverride(overrides: Map<string, OverrideEntry>, year: number, slug: string): OverrideEntry | null {
  return overrides.get(`${year}/${slug}`) ?? overrides.get(`*/${slug}`) ?? null;
}

function rewriteProblemMarkdown(mdText: string, record: ProblemJsonRecord, result: DifficultyResult): string {
  const lines = mdText.split("\n");

  const cleaned: string[] = [];
  for (const line of lines) {
    if (
      line.startsWith("- Difficulty:") ||
      line.startsWith("- Legacy difficulty:") ||
      line.startsWith("- Modeled difficulty:") ||
      line.startsWith("- Competitor hard flag:")
    ) {
      continue;
    }
    if (line.startsWith("- Core objective:")) {
      cleaned.push(`- ${toCoreObjectiveBullet(record, result)}`);
      continue;
    }
    cleaned.push(line);
  }

  const legacy = record.difficultyLevel ?? "unknown";
  const modeledLine = `- Modeled difficulty: L${result.classLevel} ${result.classLabel} (score ${result.finalScore}/15, raw ${result.rawScore}, P${result.dimensions.p}/D${result.dimensions.d}/A${result.dimensions.a}/S${result.dimensions.s}/E${result.dimensions.e})`;

  const insertAt = cleaned.findIndex((line) => line.startsWith("- Problem ID:"));
  const targetIndex = insertAt >= 0 ? insertAt + 1 : 2;

  cleaned.splice(targetIndex, 0, `- Legacy difficulty: ${legacy}`, modeledLine);
  if (result.competitorHardFlag) {
    cleaned.splice(targetIndex + 2, 0, "- Competitor hard flag: true");
  }

  return `${cleaned.join("\n").trimEnd()}\n`;
}

function buildClassRoiLine(
  db: Database,
  whereClause: string,
): string {
  const rows = db
    .query(
      `
      SELECT
        p.difficulty_level_num AS level,
        p.difficulty_label AS label,
        SUM(p.points) AS total_points,
        SUM(a.estimated_solve_minutes) AS total_minutes
      FROM problems p
      JOIN problem_analysis a ON a.problem_id = p.id
      WHERE p.difficulty_level_num IS NOT NULL ${whereClause}
      GROUP BY p.difficulty_level_num, p.difficulty_label
      ORDER BY p.difficulty_level_num ASC
      `,
    )
    .all() as Array<{
    level: number;
    label: string;
    total_points: number;
    total_minutes: number;
  }>;

  return rows
    .map((row) => {
      const roi = row.total_points / Math.max(row.total_minutes, 1);
      return `L${row.level} ${row.label}=${roi.toFixed(3)}`;
    })
    .join(", ");
}

async function refreshCompetitionInsights(
  db: Database,
  coreBulletsByKey: Map<string, string>,
): Promise<void> {
  const reportFile = Bun.file(COMPETITION_REPORT_PATH);
  if (!(await reportFile.exists())) {
    return;
  }

  const allYearsRoi = buildClassRoiLine(db, "");
  const no2019Roi = buildClassRoiLine(db, "AND p.year != 2019");

  const lines = (await reportFile.text()).split("\n");
  let currentYear = 0;
  let currentSlug = "";

  const rewritten = lines.map((line) => {
    const yearMatch = line.match(/^###\s+(\d{4})\s*$/);
    if (yearMatch?.[1]) {
      currentYear = Number.parseInt(yearMatch[1], 10);
      currentSlug = "";
      return line;
    }

    const slugMatch = line.match(/^####\s+.+\(([^)]+)\)\s*$/);
    if (slugMatch?.[1]) {
      currentSlug = slugMatch[1];
      return line;
    }

    if (line.startsWith("- ROI by difficulty (all years):")) {
      return `- ROI by modeled class (all years): ${allYearsRoi}.`;
    }
    if (line.startsWith("- Excluding 2019 outlier, ROI still increases by difficulty:")) {
      return `- Excluding 2019 outlier, modeled-class ROI remains stable: ${no2019Roi}.`;
    }

    if (line.startsWith("- Core objective:") && currentYear > 0 && currentSlug.length > 0) {
      const key = `${currentYear}/${currentSlug}`;
      const replacement = coreBulletsByKey.get(key);
      if (replacement) {
        return `- ${replacement}`;
      }
    }

    return line;
  });

  await Bun.write(COMPETITION_REPORT_PATH, `${rewritten.join("\n").trimEnd()}\n`);
}

async function main(): Promise<void> {
  using db = new Database(DB_PATH, { create: true, strict: true });

  ensureColumn(db, "legacy_difficulty_level", "TEXT");
  ensureColumn(db, "difficulty_model_version", "TEXT");
  ensureColumn(db, "difficulty_score_raw", "INTEGER");
  ensureColumn(db, "difficulty_score_final", "INTEGER");
  ensureColumn(db, "difficulty_sort_score", "INTEGER");
  ensureColumn(db, "difficulty_level_num", "INTEGER");
  ensureColumn(db, "difficulty_label", "TEXT");
  ensureColumn(db, "difficulty_p", "INTEGER");
  ensureColumn(db, "difficulty_d", "INTEGER");
  ensureColumn(db, "difficulty_a", "INTEGER");
  ensureColumn(db, "difficulty_s", "INTEGER");
  ensureColumn(db, "difficulty_e", "INTEGER");
  ensureColumn(db, "difficulty_override_delta", "INTEGER");
  ensureColumn(db, "difficulty_override_reason", "TEXT");
  ensureColumn(db, "difficulty_competitor_hard_flag", "INTEGER");

  db.run("UPDATE problems SET legacy_difficulty_level = difficulty_level WHERE legacy_difficulty_level IS NULL");

  const overrides = await loadOverrides();
  const jsonPaths: string[] = [];

  for await (const relPath of new Bun.Glob("*/*.json").scan({ cwd: PROBLEM_JSON_DIR })) {
    jsonPaths.push(`${PROBLEM_JSON_DIR}/${relPath}`);
  }
  jsonPaths.sort((a, b) => a.localeCompare(b));

  const findProblem = db.query(
    "SELECT id, difficulty_level FROM problems WHERE year = $year AND slug = $slug LIMIT 1",
  );
  const updateProblem = db.query(`
    UPDATE problems
    SET
      difficulty_model_version = $difficulty_model_version,
      difficulty_score_raw = $difficulty_score_raw,
      difficulty_score_final = $difficulty_score_final,
      difficulty_sort_score = $difficulty_sort_score,
      difficulty_level_num = $difficulty_level_num,
      difficulty_label = $difficulty_label,
      difficulty_p = $difficulty_p,
      difficulty_d = $difficulty_d,
      difficulty_a = $difficulty_a,
      difficulty_s = $difficulty_s,
      difficulty_e = $difficulty_e,
      difficulty_override_delta = $difficulty_override_delta,
      difficulty_override_reason = $difficulty_override_reason,
      difficulty_competitor_hard_flag = $difficulty_competitor_hard_flag
    WHERE id = $id
  `);

  const labelCounter = new Map<string, number>();
  const levelCounter = new Map<number, number>();
  const coreBulletsByKey = new Map<string, string>();
  const dimSums: DifficultyDimensions = { p: 0, d: 0, a: 0, s: 0, e: 0 };

  let overrideCount = 0;
  let competitorHardFlagCount = 0;
  let processed = 0;

  for (const jsonPath of jsonPaths) {
    const payload = (await Bun.file(jsonPath).json()) as ProblemJsonRecord;
    const inferred = parseYearAndSlug(jsonPath);
    const year = payload.year ?? inferred.year;
    const slug = payload.slug ?? inferred.slug;

    const problem = findProblem.get({ year, slug }) as ProblemRow | null;
    if (!problem) {
      throw new Error(`No DB row found for ${year}/${slug}`);
    }

    payload.problemId = payload.problemId ?? problem.id;
    payload.year = year;
    payload.slug = slug;
    payload.legacyDifficultyLevel = payload.difficultyLevel ?? problem.difficulty_level;

    const override = lookupOverride(overrides, year, slug);
    const result = scoreProblem(payload, override);

    if (result.overrideDelta !== 0 || result.overrideReason.length > 0) {
      overrideCount += 1;
    }
    if (result.competitorHardFlag) {
      competitorHardFlagCount += 1;
    }

    updateProblem.run({
      id: problem.id,
      difficulty_model_version: MODEL_VERSION,
      difficulty_score_raw: result.rawScore,
      difficulty_score_final: result.finalScore,
      difficulty_sort_score: result.sortScore,
      difficulty_level_num: result.classLevel,
      difficulty_label: result.classLabel,
      difficulty_p: result.dimensions.p,
      difficulty_d: result.dimensions.d,
      difficulty_a: result.dimensions.a,
      difficulty_s: result.dimensions.s,
      difficulty_e: result.dimensions.e,
      difficulty_override_delta: result.overrideDelta,
      difficulty_override_reason: result.overrideReason.length > 0 ? result.overrideReason : null,
      difficulty_competitor_hard_flag: result.competitorHardFlag ? 1 : 0,
    });

    payload.difficultyModelVersion = MODEL_VERSION;
    payload.difficultyScoreRaw = result.rawScore;
    payload.difficultyScoreFinal = result.finalScore;
    payload.difficultySortScore = result.sortScore;
    payload.difficultyClassLevel = result.classLevel;
    payload.difficultyClassLabel = result.classLabel;
    payload.difficultyDimensions = result.dimensions;
    payload.difficultyOverride =
      result.overrideDelta !== 0 || result.overrideReason.length > 0 || result.competitorHardFlag
        ? {
            delta: result.overrideDelta,
            reason: result.overrideReason,
            competitorHardFlag: result.competitorHardFlag,
          }
        : null;
    payload.difficultyCompetitorHardFlag = result.competitorHardFlag;

    if (Array.isArray(payload.bullets) && payload.bullets.length > 0) {
      payload.bullets[0] = toCoreObjectiveBullet(payload, result);
    }
    const coreBulletFromPayload =
      Array.isArray(payload.bullets) && payload.bullets.length > 0
        ? payload.bullets[0]
        : undefined;
    const coreBullet =
      typeof coreBulletFromPayload === "string"
        ? coreBulletFromPayload
        : toCoreObjectiveBullet(payload, result);
    coreBulletsByKey.set(`${year}/${slug}`, coreBullet);

    await Bun.write(jsonPath, `${JSON.stringify(payload, null, 2)}\n`);

    const mdPath = `${PROBLEM_MD_DIR}/${year}/${slug}.md`;
    const mdFile = Bun.file(mdPath);
    if (await mdFile.exists()) {
      const mdText = await mdFile.text();
      const rewritten = rewriteProblemMarkdown(mdText, payload, result);
      await Bun.write(mdPath, rewritten);
    }

    labelCounter.set(result.classLabel, (labelCounter.get(result.classLabel) ?? 0) + 1);
    levelCounter.set(result.classLevel, (levelCounter.get(result.classLevel) ?? 0) + 1);
    dimSums.p += result.dimensions.p;
    dimSums.d += result.dimensions.d;
    dimSums.a += result.dimensions.a;
    dimSums.s += result.dimensions.s;
    dimSums.e += result.dimensions.e;
    processed += 1;
  }

  await refreshCompetitionInsights(db, coreBulletsByKey);

  const avgDimensions = {
    p: Number((dimSums.p / Math.max(processed, 1)).toFixed(2)),
    d: Number((dimSums.d / Math.max(processed, 1)).toFixed(2)),
    a: Number((dimSums.a / Math.max(processed, 1)).toFixed(2)),
    s: Number((dimSums.s / Math.max(processed, 1)).toFixed(2)),
    e: Number((dimSums.e / Math.max(processed, 1)).toFixed(2)),
  };

  const summary = {
    modelVersion: MODEL_VERSION,
    dbPath: DB_PATH,
    overridesPath: OVERRIDES_PATH,
    totalProblemsScored: processed,
    classDistribution: Object.fromEntries(
      Array.from(levelCounter.entries())
        .sort((a, b) => a[0] - b[0])
        .map(([level, count]) => [
          `L${level}-${LABEL_BY_LEVEL[level] ?? "unknown"}`,
          count,
        ]),
    ),
    labelDistribution: Object.fromEntries(
      Array.from(labelCounter.entries()).sort((a, b) => a[0].localeCompare(b[0])),
    ),
    averageDimensions: avgDimensions,
    overrideCount,
    competitorHardFlagCount,
    notes: [
      "Legacy API difficulty remains in problems.difficulty_level and problems.legacy_difficulty_level.",
      "New class uses P/D/A/S/E rubric with score range 0..15 and classes L1..L5.",
      "Tie-break preference is encoded via difficulty_sort_score = difficulty_score_final * 10 + difficulty_d.",
    ],
  };

  await Bun.write(SUMMARY_PATH, `${JSON.stringify(summary, null, 2)}\n`);

  console.log(`Scored ${processed} problems with ${MODEL_VERSION}.`);
  console.log(`Summary: ${SUMMARY_PATH}`);
  console.log(`Overrides loaded: ${overrides.size}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
