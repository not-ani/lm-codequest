import { Database } from "bun:sqlite";

type ProblemRow = {
  id: number;
  slug: string;
  title: string | null;
  year: number | null;
  difficulty_level: string | null;
  points: number | null;
  description: string | null;
  pdf_path: string | null;
};

type TagRow = {
  problem_id: number;
  tag_slug: string | null;
  tag_label: string | null;
};

type ProblemContext = {
  row: ProblemRow;
  tags: string[];
  tagLabels: string[];
};

type ExtractionMethod = "pdftotext" | "ocr_tesseract" | "metadata_only";

type TextQuality = {
  score: number;
  tokenCount: number;
  headingHits: number;
  letterRatio: number;
};

type Sections = {
  preface: string;
  problem_background: string;
  problem_description: string;
  input: string;
  output: string;
  sample_input: string;
  sample_output: string;
  constraints: string;
};

type AnalysisRecord = {
  problemId: number;
  year: number;
  slug: string;
  title: string;
  difficultyLevel: string | null;
  points: number | null;
  tags: string[];
  extractionMethod: ExtractionMethod;
  extractionQualityScore: number;
  tokenCount: number;
  primaryTopic: string;
  secondaryTopics: string[];
  algorithmPatterns: string[];
  dataStructures: string[];
  inputPattern: string;
  outputPattern: string;
  hasMultipleTestcases: boolean;
  sampleInputLines: number;
  sampleOutputLines: number;
  parsingDifficulty: string;
  implementationDifficulty: string;
  debugRisk: string;
  estimatedSolveMinutes: number;
  complexityTarget: string;
  pitfalls: string[];
  edgeCases: string[];
  constraintSignals: string[];
  confidence: number;
  bullets: string[];
  sections: Sections;
};

const DATA_DIR = Bun.env.CODEQUEST_DATA_DIR ?? "./data";
const DB_PATH = Bun.env.CODEQUEST_DB_PATH ?? `${DATA_DIR}/codequest.sqlite`;
const ANALYSIS_DIR = Bun.env.CODEQUEST_ANALYSIS_DIR ?? "./analysis";

const TEXT_DIR = `${ANALYSIS_DIR}/text`;
const PROBLEM_MD_DIR = `${ANALYSIS_DIR}/problems`;
const PROBLEM_JSON_DIR = `${ANALYSIS_DIR}/problem-json`;
const TRENDS_DIR = `${ANALYSIS_DIR}/trends`;

const HEADING_GROUPS: Array<{ key: keyof Sections; values: string[] }> = [
  { key: "problem_background", values: ["problem background", "background"] },
  {
    key: "problem_description",
    values: ["problem description", "description", "task", "objective"],
  },
  { key: "input", values: ["input", "input format"] },
  { key: "output", values: ["output", "output format"] },
  { key: "sample_input", values: ["sample input", "example input"] },
  { key: "sample_output", values: ["sample output", "example output"] },
  { key: "constraints", values: ["constraints", "notes", "assumptions"] },
];

const TOPIC_RULES: Array<{
  name: string;
  tags: string[];
  keywords: string[];
}> = [
  {
    name: "strings-and-text-processing",
    tags: ["strings"],
    keywords: [
      "string",
      "character",
      "substring",
      "text",
      "word",
      "anagram",
      "palindrome",
    ],
  },
  {
    name: "simulation-and-state",
    tags: ["logic"],
    keywords: [
      "simulate",
      "simulation",
      "state machine",
      "state transition",
      "command",
      "position",
      "turn",
      "move",
      "workflow",
      "tracking",
    ],
  },
  {
    name: "algebra-and-arithmetic",
    tags: ["algebra", "money"],
    keywords: [
      "equation",
      "algebra",
      "calculate",
      "sum",
      "difference",
      "ratio",
      "percent",
      "budget",
      "cost",
      "price",
    ],
  },
  {
    name: "data-management-and-aggregation",
    tags: ["data-management"],
    keywords: [
      "inventory",
      "records",
      "transactions",
      "table",
      "summary",
      "aggregate",
      "report",
      "database",
      "tracking",
    ],
  },
  {
    name: "sorting-and-ordering",
    tags: ["sorting"],
    keywords: [
      "sort",
      "sorted",
      "rank",
      "order",
      "ascending",
      "descending",
      "median",
      "priority",
    ],
  },
  {
    name: "cryptography-and-encoding",
    tags: ["cryptography", "binary"],
    keywords: [
      "cipher",
      "encrypt",
      "decrypt",
      "morse",
      "code",
      "decode",
      "encode",
      "key",
      "binary",
      "bit",
    ],
  },
  {
    name: "dates-and-time",
    tags: ["dates-times"],
    keywords: [
      "date",
      "timestamp",
      "hour",
      "minute",
      "second",
      "day",
      "month",
      "year",
      "calendar",
      "schedule",
      "timecard",
      "shift",
    ],
  },
  {
    name: "recursion-and-backtracking",
    tags: ["recursion", "mazes"],
    keywords: [
      "recursive",
      "recursion",
      "hanoi",
      "backtrack",
      "depth-first",
      "maze",
      "path",
    ],
  },
  {
    name: "geometry-and-trigonometry",
    tags: ["trigonometry"],
    keywords: [
      "triangle",
      "angle",
      "distance",
      "radius",
      "circle",
      "coordinate",
      "vector",
      "sine",
      "cosine",
    ],
  },
  {
    name: "arrays-and-indexing",
    tags: ["arrays"],
    keywords: [
      "array",
      "index",
      "list",
      "element",
      "window",
      "sequence",
      "adjacent",
    ],
  },
  {
    name: "machine-learning-and-classification",
    tags: ["machine-learning"],
    keywords: [
      "classification",
      "model",
      "feature",
      "training",
      "prediction",
      "accuracy",
      "ml",
    ],
  },
  {
    name: "sports-and-game-logic",
    tags: ["sports"],
    keywords: ["game", "score", "innings", "match", "player", "tournament", "bracket"],
  },
];

const PARSING_COMPLEXITY_KEYWORDS: Record<string, string[]> = {
  high: [
    "comma-separated",
    "semicolon",
    "quoted",
    "delimited",
    "json",
    "mixed format",
    "blank line",
  ],
  medium: [
    "multiple lines",
    "for each test case",
    "space-separated",
    "case-sensitive",
    "uppercase",
  ],
};

const EDGE_CASE_KEYWORDS: Array<{ needle: string; label: string }> = [
  { needle: "zero", label: "Zero-value handling" },
  { needle: "negative", label: "Negative numbers/sign handling" },
  { needle: "empty", label: "Empty input or empty strings" },
  { needle: "duplicate", label: "Duplicate entries or repeated values" },
  { needle: "ties", label: "Tie-breaking rules" },
  { needle: "leap year", label: "Leap-year or calendar boundaries" },
  { needle: "wrap", label: "Wrap-around behavior" },
  { needle: "overflow", label: "Large-number overflow risk" },
  { needle: "boundary", label: "Boundary-limit checks" },
  { needle: "case-sensitive", label: "Case sensitivity and normalization" },
];

type CmdResult = {
  stdout: string;
  stderr: string;
  exitCode: number;
};

function normalizeHeading(line: string): string {
  return line.toLowerCase().replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim();
}

function round(value: number, digits = 2): number {
  const factor = 10 ** digits;
  return Math.round(value * factor) / factor;
}

function safeJsonStringify(value: unknown): string {
  return JSON.stringify(value, (_key, nestedValue) =>
    typeof nestedValue === "bigint" ? nestedValue.toString() : nestedValue,
  );
}

function prettyJson(value: unknown): string {
  return `${JSON.stringify(value, null, 2)}\n`;
}

async function runCommand(cmd: string[]): Promise<CmdResult> {
  const proc = Bun.spawn({
    cmd,
    stdout: "pipe",
    stderr: "pipe",
  });

  const [stdout, stderr, exitCode] = await Promise.all([
    new Response(proc.stdout).text(),
    new Response(proc.stderr).text(),
    proc.exited,
  ]);

  return {
    stdout,
    stderr,
    exitCode,
  };
}

async function ensureDirectories(): Promise<void> {
  await Bun.$`mkdir -p ${ANALYSIS_DIR} ${TEXT_DIR} ${PROBLEM_MD_DIR} ${PROBLEM_JSON_DIR} ${TRENDS_DIR}`;
}

function initSchema(db: Database): void {
  db.run("PRAGMA journal_mode = WAL;");
  db.run("PRAGMA foreign_keys = ON;");

  db.run(`
    CREATE TABLE IF NOT EXISTS problem_file_stats (
      problem_id INTEGER PRIMARY KEY,
      pdf_path TEXT NOT NULL,
      pdf_size_bytes INTEGER NOT NULL,
      pdf_sha256 TEXT NOT NULL,
      pdf_page_count INTEGER,
      updated_at TEXT NOT NULL,
      FOREIGN KEY (problem_id) REFERENCES problems(id) ON DELETE CASCADE
    );
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS problem_text_artifacts (
      problem_id INTEGER PRIMARY KEY,
      raw_text_path TEXT NOT NULL,
      clean_text_path TEXT NOT NULL,
      extraction_method TEXT NOT NULL,
      extraction_quality_score REAL NOT NULL,
      token_count INTEGER NOT NULL,
      updated_at TEXT NOT NULL,
      FOREIGN KEY (problem_id) REFERENCES problems(id) ON DELETE CASCADE
    );
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS problem_analysis (
      problem_id INTEGER PRIMARY KEY,
      analysis_json_path TEXT NOT NULL,
      analysis_md_path TEXT NOT NULL,
      primary_topic TEXT NOT NULL,
      parsing_difficulty TEXT NOT NULL,
      implementation_difficulty TEXT NOT NULL,
      debug_risk TEXT NOT NULL,
      estimated_solve_minutes INTEGER NOT NULL,
      confidence REAL NOT NULL,
      updated_at TEXT NOT NULL,
      FOREIGN KEY (problem_id) REFERENCES problems(id) ON DELETE CASCADE
    );
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS year_trend_artifacts (
      year INTEGER PRIMARY KEY,
      trend_json_path TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      FOREIGN KEY (year) REFERENCES years(year) ON DELETE CASCADE
    );
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS analysis_runs (
      run_id TEXT PRIMARY KEY,
      started_at TEXT NOT NULL,
      finished_at TEXT,
      version TEXT NOT NULL,
      notes TEXT
    );
  `);

  db.run("CREATE INDEX IF NOT EXISTS idx_problem_analysis_topic ON problem_analysis(primary_topic);");
  db.run("CREATE INDEX IF NOT EXISTS idx_problem_analysis_minutes ON problem_analysis(estimated_solve_minutes);");
}

async function sha256Hex(filePath: string): Promise<string> {
  const bytes = await Bun.file(filePath).bytes();
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest))
    .map((value) => value.toString(16).padStart(2, "0"))
    .join("");
}

async function getPdfPageCount(pdfPath: string): Promise<number | null> {
  const info = await runCommand(["pdfinfo", pdfPath]);
  if (info.exitCode !== 0) {
    return null;
  }

  const match = info.stdout.match(/Pages:\s+(\d+)/i);
  const value = match?.[1];
  return value ? Number.parseInt(value, 10) : null;
}

function evaluateTextQuality(text: string): TextQuality {
  const compact = text.replace(/\s+/g, " ").trim();
  if (compact.length === 0) {
    return {
      score: 0,
      tokenCount: 0,
      headingHits: 0,
      letterRatio: 0,
    };
  }

  const tokenCount = compact.split(/\s+/).length;
  const letters = (compact.match(/[A-Za-z]/g) ?? []).length;
  const bulletChars = (text.match(/[•·]/g) ?? []).length;
  const headingHits = ["problem description", "sample input", "sample output", "input", "output"]
    .map((needle) => (compact.toLowerCase().includes(needle) ? 1 : 0))
    .reduce<number>((sum, value) => sum + value, 0);

  const letterRatio = letters / compact.length;

  let score = 0;
  score += Math.min(45, letterRatio * 100);
  score += Math.min(30, tokenCount / 18);
  score += Math.min(20, headingHits * 5);
  score -= Math.min(12, bulletChars * 0.08);

  return {
    score: Math.max(0, Math.min(100, round(score, 2))),
    tokenCount,
    headingHits,
    letterRatio: round(letterRatio, 4),
  };
}

function normalizeText(rawText: string): string {
  const replaced = rawText
    .replace(/\r\n/g, "\n")
    .replace(/\u2018|\u2019/g, "'")
    .replace(/\u201c|\u201d/g, '"')
    .replace(/\u00a0/g, " ");

  const lines = replaced
    .split("\n")
    .map((line) => line.replace(/\t/g, " ").replace(/\s+$/g, ""));

  const filtered = lines.filter((line) => {
    const trimmed = line.trim();
    if (trimmed.length === 0) return true;
    if (/^from lockheed martin code quest.? academy/i.test(trimmed)) return false;
    if (/^https?:\/\/lmcodequestacademy\.com/i.test(trimmed)) return false;
    if (/^\(c\)?\s*\d{4}\s*lockheed martin corporation/i.test(trimmed)) return false;
    if (/^author:/i.test(trimmed)) return false;
    if (/^difficulty:/i.test(trimmed)) return false;
    if (/^originally published:/i.test(trimmed)) return false;
    if (/^[•·]+$/.test(trimmed)) return false;
    return true;
  });

  const compacted: string[] = [];
  let previousBlank = false;

  for (const line of filtered) {
    if (line.trim().length === 0) {
      if (!previousBlank) {
        compacted.push("");
      }
      previousBlank = true;
      continue;
    }

    compacted.push(line.replace(/\s{2,}/g, " "));
    previousBlank = false;
  }

  const result = compacted.join("\n").trim();
  return result.length > 0 ? `${result}\n` : "";
}

function emptySections(): Sections {
  return {
    preface: "",
    problem_background: "",
    problem_description: "",
    input: "",
    output: "",
    sample_input: "",
    sample_output: "",
    constraints: "",
  };
}

function extractSections(cleanText: string): Sections {
  const sections = emptySections();
  const lines = cleanText.split("\n");

  let currentSection: keyof Sections = "preface";

  for (const line of lines) {
    const normalized = normalizeHeading(line);
    const matched = HEADING_GROUPS.find((group) => group.values.includes(normalized));

    if (matched) {
      currentSection = matched.key;
      continue;
    }

    sections[currentSection] = `${sections[currentSection]}${line}\n`;
  }

  for (const key of Object.keys(sections) as Array<keyof Sections>) {
    sections[key] = sections[key].trim();
  }

  return sections;
}

function hasKeyword(text: string, keywords: string[]): boolean {
  const lower = text.toLowerCase();
  return keywords.some((keyword) => lower.includes(keyword));
}

function countKeywordHits(text: string, keywords: string[]): number {
  const lower = text.toLowerCase();
  let hits = 0;
  for (const keyword of keywords) {
    if (lower.includes(keyword)) {
      hits += 1;
    }
  }
  return hits;
}

function selectTopics(text: string, tags: string[]): {
  primary: string;
  secondary: string[];
  scores: Record<string, number>;
} {
  const scores: Record<string, number> = {};

  for (const rule of TOPIC_RULES) {
    const keywordHits = countKeywordHits(text, rule.keywords);
    const tagHits = rule.tags.filter((tag) => tags.includes(tag)).length;
    scores[rule.name] = keywordHits + tagHits * 3;
  }

  const ranked = Object.entries(scores)
    .sort((a, b) => b[1] - a[1])
    .filter((entry) => entry[1] > 0);

  if (ranked.length === 0) {
    return {
      primary: "general-algorithmic",
      secondary: [],
      scores,
    };
  }

  const [primary] = ranked[0] ?? ["general-algorithmic", 0];

  return {
    primary,
    secondary: ranked.slice(1, 4).map((entry) => entry[0]),
    scores,
  };
}

function detectAlgorithmPatterns(text: string, tags: string[]): string[] {
  const lower = text.toLowerCase();
  const patterns = new Set<string>();

  const matches = (regex: RegExp): boolean => regex.test(lower);
  const directionalHits = ["north", "south", "east", "west", "coordinate", "grid"].filter((token) =>
    lower.includes(token),
  ).length;

  if (
    matches(/\bsort(?:ed|ing)?\b/) ||
    matches(/\brank(?:ing)?\b/) ||
    matches(/\bascending\b|\bdescending\b/) ||
    tags.includes("sorting")
  ) {
    patterns.add("sorting-ordering");
  }

  if (
    matches(/\bencrypt(?:ion)?\b|\bdecrypt(?:ion)?\b|\bcipher\b|\bdecode\b|\bencode\b|\bmorse\b/) ||
    tags.includes("cryptography")
  ) {
    patterns.add("encoding-decoding");
  }

  if (directionalHits >= 2 || matches(/\bgrid\b.*\bmove\b|\bmove\b.*\bgrid\b/)) {
    patterns.add("grid-simulation");
  }

  if (matches(/\bstate machine\b|\bstate transition\b|\bcurrent state\b|\bnext state\b|\bworkflow\b/)) {
    patterns.add("state-machine-simulation");
  }

  if (matches(/\bdate\b|\bcalendar\b|\bleap year\b|\btimecard\b|\btimestamp\b|\bhour\b|\bminute\b|\bsecond\b/)) {
    patterns.add("date-time-arithmetic");
  }

  if (matches(/\bprime\b|\bfactor\b|\bdivisible\b|\bmod(?:ulo)?\b|\bgcd\b|\blcm\b/)) {
    patterns.add("number-theory");
  }

  if (matches(/\brecursive\b|\brecursion\b|\bhanoi\b|\bbacktrack\w*\b/) || tags.includes("recursion")) {
    patterns.add("recursion-backtracking");
  }

  if (matches(/\bgraph\b|\bnode\b|\bedge\b|\bmaze\b|\bshortest path\b|\bbfs\b|\bdfs\b/) || tags.includes("mazes")) {
    patterns.add("graph-search");
  }

  if (matches(/\bfrequency\b|\boccurrence\b|\bcount each\b|\banagram\b/)) {
    patterns.add("frequency-counting");
  }

  if (matches(/\btable\b|\binventory\b|\bbudget\b|\brecords?\b|\btransactions?\b|\bsummary\b/)) {
    patterns.add("record-aggregation");
  }

  if (matches(/\bbinary\b|\bbit(?:wise)?\b|\bbase\s*2\b/) || tags.includes("binary")) {
    patterns.add("binary-bit-logic");
  }

  if (patterns.size === 0) {
    patterns.add("direct-implementation");
  }

  return Array.from(patterns).sort();
}

function inferDataStructures(patterns: string[]): string[] {
  const structures = new Set<string>();

  structures.add("array-list");

  if (patterns.includes("frequency-counting") || patterns.includes("record-aggregation")) {
    structures.add("hash-map");
  }

  if (patterns.includes("graph-search")) {
    structures.add("graph-adjacency-list");
    structures.add("queue-or-stack");
  }

  if (patterns.includes("recursion-backtracking")) {
    structures.add("recursion-stack");
  }

  if (patterns.includes("sorting-ordering")) {
    structures.add("sorted-array");
  }

  if (patterns.includes("state-machine-simulation") || patterns.includes("grid-simulation")) {
    structures.add("state-variables");
  }

  return Array.from(structures).sort();
}

function inferComplexityTarget(patterns: string[]): string {
  if (patterns.includes("graph-search")) {
    return "Target O(V+E) traversal per test case, with linear memory in graph size.";
  }
  if (patterns.includes("sorting-ordering")) {
    return "Target O(n log n) due to sorting; avoid nested O(n^2) comparisons unless n is tiny.";
  }
  if (patterns.includes("recursion-backtracking")) {
    return "Use pruning/memoization where possible; naive recursion can blow up quickly.";
  }
  if (patterns.includes("record-aggregation") || patterns.includes("frequency-counting")) {
    return "Prefer one-pass O(n) aggregation with hash maps and stable output formatting.";
  }
  if (patterns.includes("date-time-arithmetic") || patterns.includes("grid-simulation")) {
    return "Keep runtime linear in the number of commands/events; model state transitions explicitly.";
  }
  return "Linear or near-linear passes should be sufficient if parsing and bookkeeping are clean.";
}

function inferParsingDifficulty(
  text: string,
  sampleInputLines: number,
  hasMultipleTestcases: boolean,
): "low" | "medium" | "high" {
  let score = 0;

  if (sampleInputLines >= 12) {
    score += 2;
  } else if (sampleInputLines >= 6) {
    score += 1;
  }

  if (hasMultipleTestcases && sampleInputLines >= 8) {
    score += 1;
  }

  score += countKeywordHits(text, PARSING_COMPLEXITY_KEYWORDS.medium ?? []);
  score += countKeywordHits(text, PARSING_COMPLEXITY_KEYWORDS.high ?? []) * 2;

  if (score >= 6) return "high";
  if (score >= 3) return "medium";
  return "low";
}

function inferImplementationDifficulty(
  difficultyLevel: string | null,
  patterns: string[],
): "low" | "medium" | "high" | "very-high" {
  const level = Number.parseInt(difficultyLevel ?? "", 10);

  let score = Number.isNaN(level) ? 2 : level;

  if (patterns.includes("graph-search")) score += 1;
  if (patterns.includes("recursion-backtracking")) score += 1;
  if (patterns.includes("state-machine-simulation")) score += 1;

  if (score >= 6) return "very-high";
  if (score >= 4) return "high";
  if (score >= 3) return "medium";
  return "low";
}

function inferDebugRisk(
  parsingDifficulty: "low" | "medium" | "high",
  patterns: string[],
): "low" | "medium" | "high" {
  let score = parsingDifficulty === "high" ? 3 : parsingDifficulty === "medium" ? 2 : 1;

  if (patterns.includes("state-machine-simulation") || patterns.includes("grid-simulation")) score += 1;
  if (patterns.includes("date-time-arithmetic")) score += 1;
  if (patterns.includes("recursion-backtracking") || patterns.includes("graph-search")) score += 1;

  if (score >= 5) return "high";
  if (score >= 3) return "medium";
  return "low";
}

function inferEstimatedMinutes(
  difficultyLevel: string | null,
  parsingDifficulty: "low" | "medium" | "high",
  implementationDifficulty: "low" | "medium" | "high" | "very-high",
): number {
  const level = Number.parseInt(difficultyLevel ?? "", 10);
  const base = Number.isNaN(level)
    ? 22
    : level === 1
      ? 8
      : level === 2
        ? 15
        : level === 3
          ? 28
          : 45;

  const parsingBonus = parsingDifficulty === "high" ? 8 : parsingDifficulty === "medium" ? 4 : 0;
  const implBonus =
    implementationDifficulty === "very-high"
      ? 12
      : implementationDifficulty === "high"
        ? 7
        : implementationDifficulty === "medium"
          ? 3
          : 0;

  return Math.max(5, Math.min(90, base + parsingBonus + implBonus));
}

function parseSampleLines(sectionText: string): string[] {
  return sectionText
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
}

function inferInputPattern(
  text: string,
  sampleInputLines: string[],
  hasMultipleTestcases: boolean,
): string {
  const lower = text.toLowerCase();

  let pattern = hasMultipleTestcases
    ? "Multi-case input with leading test-count T."
    : "Single-case input layout.";

  if (lower.includes("space-separated")) {
    pattern += " Core fields are space-separated tokens.";
  }
  if (lower.includes("comma-separated")) {
    pattern += " Includes comma-separated segments requiring careful split logic.";
  }
  if (sampleInputLines.length >= 6) {
    pattern += " Sample suggests multi-line records with repeated structure.";
  } else if (sampleInputLines.length <= 2) {
    pattern += " Sample appears compact and token-dense.";
  }

  return pattern;
}

function inferOutputPattern(text: string, sampleOutputLines: string[]): string {
  const lower = text.toLowerCase();

  if (lower.includes("for each test case")) {
    return "Per-test-case output, usually one line per case in strict order.";
  }
  if (sampleOutputLines.length > 3) {
    return "Multi-line structured output; preserve row/line boundaries exactly.";
  }
  return "Concise output lines with exact token formatting and spacing requirements.";
}

function extractConstraintSignals(text: string): string[] {
  const signals: string[] = [];
  const lines = text.split("\n");

  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.length === 0) continue;

    if (
      /(at most|at least|up to|between|less than|greater than|\<=|\>=|\<|\>|10\^|10\*\*)/i.test(trimmed)
    ) {
      signals.push(trimmed);
    }
  }

  if (signals.length === 0) {
    if (/for each test case/i.test(text)) {
      signals.push("Multiple test cases indicate linear-per-case runtime expectations.");
    }
  }

  return Array.from(new Set(signals)).slice(0, 8);
}

function inferEdgeCases(text: string, patterns: string[]): string[] {
  const lower = text.toLowerCase();
  const detected = new Set<string>();

  for (const candidate of EDGE_CASE_KEYWORDS) {
    if (lower.includes(candidate.needle)) {
      detected.add(candidate.label);
    }
  }

  if (patterns.includes("grid-simulation") || patterns.includes("state-machine-simulation")) {
    detected.add("Direction/state update order (turn vs move) correctness");
  }
  if (patterns.includes("date-time-arithmetic")) {
    detected.add("Cross-boundary transitions (day/month/year rollover)");
  }
  if (patterns.includes("sorting-ordering")) {
    detected.add("Stable tie handling in sorted output");
  }
  if (patterns.includes("graph-search") || patterns.includes("recursion-backtracking")) {
    detected.add("Termination conditions and visited-state management");
  }

  if (detected.size === 0) {
    detected.add("Minimum/maximum input sizes and off-by-one boundaries");
  }

  return Array.from(detected).slice(0, 6);
}

function inferPitfalls(
  parsingDifficulty: "low" | "medium" | "high",
  patterns: string[],
  hasMultipleTestcases: boolean,
): string[] {
  const pitfalls: string[] = [];

  if (hasMultipleTestcases) {
    pitfalls.push("Forgetting to reset per-case state between test cases");
  }
  if (parsingDifficulty !== "low") {
    pitfalls.push("Input parsing drift due to mixed delimiters or variable line shapes");
  }
  if (patterns.includes("grid-simulation") || patterns.includes("state-machine-simulation")) {
    pitfalls.push("Incorrect state transition order causing subtle coordinate/state bugs");
  }
  if (patterns.includes("sorting-ordering")) {
    pitfalls.push("Wrong tie-break ordering relative to problem statement rules");
  }
  if (patterns.includes("date-time-arithmetic")) {
    pitfalls.push("Boundary rollover bugs for date/time arithmetic");
  }
  if (patterns.includes("recursion-backtracking") || patterns.includes("graph-search")) {
    pitfalls.push("Infinite loops or repeated work due to missing visited/stop guards");
  }

  if (pitfalls.length === 0) {
    pitfalls.push("Formatting mismatches between expected and produced output tokens");
    pitfalls.push("Assuming ideal input without validating all documented ranges");
  }

  return pitfalls.slice(0, 6);
}

function toTitleCase(value: string): string {
  return value
    .split("-")
    .map((part) => (part.length > 0 ? part.charAt(0).toUpperCase() + part.slice(1) : part))
    .join(" ");
}

function buildBullets(analysis: AnalysisRecord): string[] {
  const secondary = analysis.secondaryTopics.length > 0 ? analysis.secondaryTopics.map(toTitleCase).join(", ") : "none";
  const tags = analysis.tags.length > 0 ? analysis.tags.join(", ") : "none";
  const patternLabel = analysis.algorithmPatterns.map(toTitleCase).join(", ");
  const dsLabel = analysis.dataStructures.map(toTitleCase).join(", ");
  const pitfalls = analysis.pitfalls.slice(0, 3).join("; ");
  const edgeCases = analysis.edgeCases.slice(0, 3).join("; ");

  return [
    `Core objective: this is primarily a ${toTitleCase(analysis.primaryTopic)} problem (${analysis.difficultyLevel ?? "unknown"}/4, ${analysis.points ?? "?"} points) with tags [${tags}] and secondary signals in [${secondary}].`,
    `Input model: ${analysis.inputPattern} Parsing difficulty is ${analysis.parsingDifficulty} with ${analysis.sampleInputLines} non-empty sample-input lines and multiple-testcase=${analysis.hasMultipleTestcases}.`,
    `Recommended approach: implement ${patternLabel} using ${dsLabel}; isolate parsing, core logic, and formatting into separate steps so debugging stays local.`,
    `Complexity target: ${analysis.complexityTarget} Estimated solve window is ~${analysis.estimatedSolveMinutes} minutes under contest pressure.`,
    `Primary failure modes: ${pitfalls}.`,
    `Edge-case checklist: ${edgeCases}.`,
    `Contest tactic: write a minimal parser harness first, verify with sample I/O, then run custom boundary tests before final submission (debug risk: ${analysis.debugRisk}, confidence: ${analysis.confidence}).`,
  ];
}

async function extractWithPdftotext(pdfPath: string, outputPath: string): Promise<string> {
  const result = await runCommand(["pdftotext", "-layout", pdfPath, outputPath]);
  if (result.exitCode !== 0) {
    throw new Error(`pdftotext failed for ${pdfPath}: ${result.stderr.trim() || "unknown error"}`);
  }
  return await Bun.file(outputPath).text();
}

async function extractWithOcr(pdfPath: string): Promise<string> {
  const tempRoot = `${ANALYSIS_DIR}/tmp`;
  await Bun.$`mkdir -p ${tempRoot}`;
  const tempDir = `${tempRoot}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  await Bun.$`mkdir -p ${tempDir}`;

  try {
    const convert = await runCommand(["pdftoppm", "-r", "220", "-png", pdfPath, `${tempDir}/page`]);
    if (convert.exitCode !== 0) {
      throw new Error(`pdftoppm failed: ${convert.stderr.trim() || "unknown error"}`);
    }

    const pageFiles: string[] = [];
    for await (const item of new Bun.Glob("page-*.png").scan({ cwd: tempDir })) {
      pageFiles.push(`${tempDir}/${item}`);
    }

    pageFiles.sort((a, b) => {
      const aMatch = a.match(/-(\d+)\.png$/);
      const bMatch = b.match(/-(\d+)\.png$/);
      const aNum = aMatch?.[1] ? Number.parseInt(aMatch[1], 10) : 0;
      const bNum = bMatch?.[1] ? Number.parseInt(bMatch[1], 10) : 0;
      return aNum - bNum;
    });

    if (pageFiles.length === 0) {
      throw new Error(`No page images generated for ${pdfPath}`);
    }

    const chunks: string[] = [];
    for (const [index, file] of pageFiles.entries()) {
      const ocr = await runCommand(["tesseract", file, "stdout", "-l", "eng", "--psm", "6"]);
      if (ocr.exitCode !== 0) {
        throw new Error(`tesseract failed on ${file}: ${ocr.stderr.trim() || "unknown error"}`);
      }
      chunks.push(`=== PAGE ${index + 1} ===\n${ocr.stdout.trim()}\n`);
    }

    return chunks.join("\n");
  } finally {
    await Bun.$`rm -rf ${tempDir}`;
  }
}

async function extractProblemText(
  context: ProblemContext,
  rawPath: string,
  cleanPath: string,
): Promise<{
  extractionMethod: ExtractionMethod;
  quality: TextQuality;
  cleanText: string;
}> {
  const metadataDescription = context.row.description ?? "";
  const pdfPath = context.row.pdf_path;

  if (!pdfPath || !(await Bun.file(pdfPath).exists())) {
    const fallback = normalizeText(metadataDescription);
    const quality = evaluateTextQuality(fallback);
    await Bun.write(rawPath, `${metadataDescription}\n`);
    await Bun.write(cleanPath, fallback.length > 0 ? fallback : "\n");
    return {
      extractionMethod: "metadata_only",
      quality,
      cleanText: fallback,
    };
  }

  let rawText = "";
  let method: ExtractionMethod = "pdftotext";

  try {
    rawText = await extractWithPdftotext(pdfPath, rawPath);
  } catch {
    rawText = "";
  }

  let quality = evaluateTextQuality(rawText);

  if (quality.score < 45 || quality.tokenCount < 160 || quality.headingHits < 2) {
    const ocrText = await extractWithOcr(pdfPath);
    rawText = ocrText;
    method = "ocr_tesseract";
    quality = evaluateTextQuality(rawText);
    await Bun.write(rawPath, `${rawText.trim()}\n`);
  }

  const clean = normalizeText(rawText);
  const cleanWithFallback =
    clean.length > 0
      ? clean
      : normalizeText([context.row.title ?? "", metadataDescription].join("\n\n").trim());

  await Bun.write(cleanPath, cleanWithFallback.length > 0 ? cleanWithFallback : "\n");

  return {
    extractionMethod: method,
    quality: evaluateTextQuality(cleanWithFallback),
    cleanText: cleanWithFallback,
  };
}

function analyzeProblem(
  context: ProblemContext,
  extractionMethod: ExtractionMethod,
  quality: TextQuality,
  cleanText: string,
): AnalysisRecord {
  const year = context.row.year ?? 0;
  const slug = context.row.slug;
  const title = context.row.title ?? slug;

  const sections = extractSections(cleanText);
  const combinedText = [
    cleanText,
    context.row.description ?? "",
    context.tagLabels.join(" "),
  ]
    .join("\n")
    .toLowerCase();

  const topicSelection = selectTopics(combinedText, context.tags);
  const patterns = detectAlgorithmPatterns(combinedText, context.tags);
  const dataStructures = inferDataStructures(patterns);

  const sampleInputLinesList = parseSampleLines(sections.sample_input);
  const sampleOutputLinesList = parseSampleLines(sections.sample_output);

  const hasMultipleTestcases = /\bnumber of test cases\b|\btest cases\b|\bfor each test case\b|^t\b/i.test(
    [sections.input, sections.sample_input, sections.problem_description].join("\n"),
  );

  const inputPattern = inferInputPattern(
    [sections.input, sections.problem_description, sections.sample_input].join("\n"),
    sampleInputLinesList,
    hasMultipleTestcases,
  );

  const outputPattern = inferOutputPattern(
    [sections.output, sections.problem_description, sections.sample_output].join("\n"),
    sampleOutputLinesList,
  );

  const parsingDifficulty = inferParsingDifficulty(
    [sections.input, sections.problem_description, sections.sample_input].join("\n").toLowerCase(),
    sampleInputLinesList.length,
    hasMultipleTestcases,
  );

  const implementationDifficulty = inferImplementationDifficulty(context.row.difficulty_level, patterns);
  const debugRisk = inferDebugRisk(parsingDifficulty, patterns);
  const estimatedSolveMinutes = inferEstimatedMinutes(
    context.row.difficulty_level,
    parsingDifficulty,
    implementationDifficulty,
  );

  const complexityTarget = inferComplexityTarget(patterns);
  const pitfalls = inferPitfalls(parsingDifficulty, patterns, hasMultipleTestcases);
  const edgeCases = inferEdgeCases(cleanText, patterns);
  const constraintSignals = extractConstraintSignals(cleanText);

  const confidence = round(
    Math.max(
      0.45,
      Math.min(
        0.99,
        0.55 + quality.score / 220 + (sections.sample_input ? 0.08 : 0) + (sections.sample_output ? 0.08 : 0),
      ),
    ),
    2,
  );

  const analysis: AnalysisRecord = {
    problemId: context.row.id,
    year,
    slug,
    title,
    difficultyLevel: context.row.difficulty_level,
    points: context.row.points,
    tags: context.tags,
    extractionMethod,
    extractionQualityScore: quality.score,
    tokenCount: quality.tokenCount,
    primaryTopic: topicSelection.primary,
    secondaryTopics: topicSelection.secondary,
    algorithmPatterns: patterns,
    dataStructures,
    inputPattern,
    outputPattern,
    hasMultipleTestcases,
    sampleInputLines: sampleInputLinesList.length,
    sampleOutputLines: sampleOutputLinesList.length,
    parsingDifficulty,
    implementationDifficulty,
    debugRisk,
    estimatedSolveMinutes,
    complexityTarget,
    pitfalls,
    edgeCases,
    constraintSignals,
    confidence,
    bullets: [],
    sections,
  };

  analysis.bullets = buildBullets(analysis);
  return analysis;
}

function serializeProblemMarkdown(analysis: AnalysisRecord): string {
  const lines: string[] = [];
  lines.push(`# ${analysis.year} - ${analysis.title} (${analysis.slug})`);
  lines.push("");
  lines.push(`- Problem ID: ${analysis.problemId}`);
  lines.push(`- Difficulty: ${analysis.difficultyLevel ?? "unknown"}`);
  lines.push(`- Points: ${analysis.points ?? "unknown"}`);
  lines.push(`- Extraction: ${analysis.extractionMethod} (quality ${analysis.extractionQualityScore})`);
  lines.push("");

  for (const bullet of analysis.bullets) {
    lines.push(`- ${bullet}`);
  }

  lines.push("");
  lines.push(`- Output profile: ${analysis.outputPattern}`);
  if (analysis.constraintSignals.length > 0) {
    lines.push(`- Constraint signals: ${analysis.constraintSignals.join(" | ")}`);
  }
  lines.push("");

  return `${lines.join("\n")}\n`;
}

function formatPercentage(value: number, total: number): string {
  if (total === 0) return "0.0%";
  return `${round((value / total) * 100, 1).toFixed(1)}%`;
}

function getTopEntries(counter: Map<string, number>, limit: number): Array<[string, number]> {
  return Array.from(counter.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, limit);
}

function createTrendPayload(year: number, analyses: AnalysisRecord[]): Record<string, unknown> {
  const total = analyses.length;
  const topicCounter = new Map<string, number>();
  const patternCounter = new Map<string, number>();
  const difficultyCounter = new Map<string, number>();

  let avgMinutes = 0;
  for (const analysis of analyses) {
    topicCounter.set(analysis.primaryTopic, (topicCounter.get(analysis.primaryTopic) ?? 0) + 1);
    difficultyCounter.set(
      analysis.difficultyLevel ?? "unknown",
      (difficultyCounter.get(analysis.difficultyLevel ?? "unknown") ?? 0) + 1,
    );

    for (const pattern of analysis.algorithmPatterns) {
      patternCounter.set(pattern, (patternCounter.get(pattern) ?? 0) + 1);
    }

    avgMinutes += analysis.estimatedSolveMinutes;
  }

  avgMinutes = total === 0 ? 0 : round(avgMinutes / total, 1);

  return {
    year,
    problem_count: total,
    average_estimated_minutes: avgMinutes,
    top_primary_topics: getTopEntries(topicCounter, 6).map(([name, count]) => ({
      topic: name,
      count,
      percentage: formatPercentage(count, total),
    })),
    top_patterns: getTopEntries(patternCounter, 8).map(([name, count]) => ({
      pattern: name,
      count,
      percentage: formatPercentage(count, total),
    })),
    difficulty_mix: Array.from(difficultyCounter.entries())
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([difficulty, count]) => ({
        difficulty,
        count,
        percentage: formatPercentage(count, total),
      })),
  };
}

function createCompetitionInsightsReport(
  analyses: AnalysisRecord[],
  runStartedAt: string,
  runFinishedAt: string,
): string {
  const lines: string[] = [];
  const total = analyses.length;
  const byYear = new Map<number, AnalysisRecord[]>();
  const topicCounter = new Map<string, number>();
  const patternCounter = new Map<string, number>();
  const extractionCounter = new Map<ExtractionMethod, number>();
  const debugCounter = new Map<string, number>();

  let totalMinutes = 0;
  for (const analysis of analyses) {
    if (!byYear.has(analysis.year)) byYear.set(analysis.year, []);
    byYear.get(analysis.year)?.push(analysis);

    topicCounter.set(analysis.primaryTopic, (topicCounter.get(analysis.primaryTopic) ?? 0) + 1);
    for (const pattern of analysis.algorithmPatterns) {
      patternCounter.set(pattern, (patternCounter.get(pattern) ?? 0) + 1);
    }
    extractionCounter.set(
      analysis.extractionMethod,
      (extractionCounter.get(analysis.extractionMethod) ?? 0) + 1,
    );
    debugCounter.set(analysis.debugRisk, (debugCounter.get(analysis.debugRisk) ?? 0) + 1);
    totalMinutes += analysis.estimatedSolveMinutes;
  }

  const avgMinutes = total === 0 ? 0 : round(totalMinutes / total, 1);
  const years = Array.from(byYear.keys()).sort((a, b) => a - b);

  lines.push("# LM Code Quest Competition Insights (Deterministic Pass)");
  lines.push("");
  lines.push(`Generated: ${runFinishedAt}`);
  lines.push(`Run window: ${runStartedAt} -> ${runFinishedAt}`);
  lines.push("");

  lines.push("## Dataset Overview");
  lines.push("");
  lines.push(`- Problems analyzed: ${total}`);
  lines.push(`- Year range covered: ${years[0] ?? "n/a"}-${years[years.length - 1] ?? "n/a"}`);
  lines.push(`- Average estimated solve time: ${avgMinutes} minutes/problem`);
  lines.push(`- Extraction methods: ${Array.from(extractionCounter.entries()).map(([method, count]) => `${method}=${count}`).join(", ")}`);
  lines.push(`- Debug risk mix: ${Array.from(debugCounter.entries()).map(([risk, count]) => `${risk}=${count}`).join(", ")}`);
  lines.push("");

  lines.push("## Cross-Year Trends");
  lines.push("");
  for (const [topic, count] of getTopEntries(topicCounter, 8)) {
    lines.push(`- Topic trend: ${toTitleCase(topic)} appears in ${count}/${total} problems (${formatPercentage(count, total)}).`);
  }
  for (const [pattern, count] of getTopEntries(patternCounter, 8)) {
    lines.push(`- Pattern trend: ${toTitleCase(pattern)} appears in ${count}/${total} problems (${formatPercentage(count, total)}).`);
  }
  lines.push("");

  lines.push("## Prep Priorities");
  lines.push("");
  lines.push("- Prioritize parsing speed drills: many misses come from format drift more than algorithm limits.");
  lines.push("- Build reusable templates for simulation, sorting with tie-breaks, and hash-map aggregation.");
  lines.push("- Practice date/time and state-transition edge tests where off-by-one errors are common.");
  lines.push("- Use a two-pass contest routine: first pass solve low parsing-risk problems, second pass medium/high risk.");
  lines.push("- Keep a strict output-check checklist (spacing, case, per-test-case line counts).\n");

  lines.push("## Per-Problem Insights");
  lines.push("");

  for (const year of years) {
    const yearProblems = (byYear.get(year) ?? []).sort((a, b) => a.slug.localeCompare(b.slug));
    lines.push(`### ${year}`);
    lines.push("");

    for (const analysis of yearProblems) {
      lines.push(`#### ${analysis.title} (${analysis.slug})`);
      for (const bullet of analysis.bullets) {
        lines.push(`- ${bullet}`);
      }
      lines.push("");
    }
  }

  return `${lines.join("\n")}\n`;
}

async function main(): Promise<void> {
  await ensureDirectories();

  using db = new Database(DB_PATH, { create: true, strict: true });
  initSchema(db);

  const runId = `det-pass-${Date.now()}`;
  const runStartedAt = new Date().toISOString();

  const insertRun = db.query(
    "INSERT INTO analysis_runs (run_id, started_at, version, notes) VALUES ($run_id, $started_at, $version, $notes)",
  );
  insertRun.run({
    run_id: runId,
    started_at: runStartedAt,
    version: "v1-deterministic",
    notes: "Comprehensive deterministic pass over all ingested Code Quest problems.",
  });

  const problems = db
    .query(
      `
        SELECT id, slug, title, year, difficulty_level, points, description, pdf_path
        FROM problems
        ORDER BY year ASC, slug ASC
      `,
    )
    .all() as ProblemRow[];

  const tagRows = db
    .query(
      `
        SELECT problem_id, tag_slug, tag_label
        FROM problem_tags
        WHERE source = 'other_tags'
      `,
    )
    .all() as TagRow[];

  const tagMap = new Map<number, { slugs: Set<string>; labels: Set<string> }>();
  for (const row of tagRows) {
    if (!tagMap.has(row.problem_id)) {
      tagMap.set(row.problem_id, { slugs: new Set<string>(), labels: new Set<string>() });
    }
    const item = tagMap.get(row.problem_id);
    if (!item) continue;
    if (row.tag_slug) item.slugs.add(row.tag_slug);
    if (row.tag_label) item.labels.add(row.tag_label);
  }

  const upsertFileStats = db.query(`
    INSERT INTO problem_file_stats (
      problem_id, pdf_path, pdf_size_bytes, pdf_sha256, pdf_page_count, updated_at
    ) VALUES (
      $problem_id, $pdf_path, $pdf_size_bytes, $pdf_sha256, $pdf_page_count, $updated_at
    )
    ON CONFLICT(problem_id) DO UPDATE SET
      pdf_path = excluded.pdf_path,
      pdf_size_bytes = excluded.pdf_size_bytes,
      pdf_sha256 = excluded.pdf_sha256,
      pdf_page_count = excluded.pdf_page_count,
      updated_at = excluded.updated_at;
  `);

  const upsertTextArtifacts = db.query(`
    INSERT INTO problem_text_artifacts (
      problem_id, raw_text_path, clean_text_path, extraction_method, extraction_quality_score, token_count, updated_at
    ) VALUES (
      $problem_id, $raw_text_path, $clean_text_path, $extraction_method, $extraction_quality_score, $token_count, $updated_at
    )
    ON CONFLICT(problem_id) DO UPDATE SET
      raw_text_path = excluded.raw_text_path,
      clean_text_path = excluded.clean_text_path,
      extraction_method = excluded.extraction_method,
      extraction_quality_score = excluded.extraction_quality_score,
      token_count = excluded.token_count,
      updated_at = excluded.updated_at;
  `);

  const upsertProblemAnalysis = db.query(`
    INSERT INTO problem_analysis (
      problem_id, analysis_json_path, analysis_md_path, primary_topic, parsing_difficulty,
      implementation_difficulty, debug_risk, estimated_solve_minutes, confidence, updated_at
    ) VALUES (
      $problem_id, $analysis_json_path, $analysis_md_path, $primary_topic, $parsing_difficulty,
      $implementation_difficulty, $debug_risk, $estimated_solve_minutes, $confidence, $updated_at
    )
    ON CONFLICT(problem_id) DO UPDATE SET
      analysis_json_path = excluded.analysis_json_path,
      analysis_md_path = excluded.analysis_md_path,
      primary_topic = excluded.primary_topic,
      parsing_difficulty = excluded.parsing_difficulty,
      implementation_difficulty = excluded.implementation_difficulty,
      debug_risk = excluded.debug_risk,
      estimated_solve_minutes = excluded.estimated_solve_minutes,
      confidence = excluded.confidence,
      updated_at = excluded.updated_at;
  `);

  const upsertYearTrend = db.query(`
    INSERT INTO year_trend_artifacts (year, trend_json_path, updated_at)
    VALUES ($year, $trend_json_path, $updated_at)
    ON CONFLICT(year) DO UPDATE SET
      trend_json_path = excluded.trend_json_path,
      updated_at = excluded.updated_at;
  `);

  const analyses: AnalysisRecord[] = [];

  for (const row of problems) {
    const year = row.year ?? 0;
    const slug = row.slug;
    const title = row.title ?? slug;

    console.log(`[analyze] ${year}/${slug}`);

    const tagEntry = tagMap.get(row.id);
    const tags = tagEntry ? Array.from(tagEntry.slugs).sort() : [];
    const tagLabels = tagEntry ? Array.from(tagEntry.labels).sort() : [];

    const context: ProblemContext = {
      row,
      tags,
      tagLabels,
    };

    const yearTextDir = `${TEXT_DIR}/${year}`;
    const yearMdDir = `${PROBLEM_MD_DIR}/${year}`;
    const yearJsonDir = `${PROBLEM_JSON_DIR}/${year}`;
    await Bun.$`mkdir -p ${yearTextDir} ${yearMdDir} ${yearJsonDir}`;

    const rawTextPath = `${yearTextDir}/${slug}.raw.txt`;
    const cleanTextPath = `${yearTextDir}/${slug}.clean.txt`;
    const analysisMdPath = `${yearMdDir}/${slug}.md`;
    const analysisJsonPath = `${yearJsonDir}/${slug}.json`;

    const extracted = await extractProblemText(context, rawTextPath, cleanTextPath);
    const analysis = analyzeProblem(context, extracted.extractionMethod, extracted.quality, extracted.cleanText);

    const markdown = serializeProblemMarkdown(analysis);
    await Bun.write(analysisMdPath, markdown);
    await Bun.write(analysisJsonPath, prettyJson(analysis));

    const updatedAt = new Date().toISOString();

    const pdfPath = row.pdf_path;
    if (pdfPath && (await Bun.file(pdfPath).exists())) {
      const file = Bun.file(pdfPath);
      const fileSize = file.size;
      const sha = await sha256Hex(pdfPath);
      const pageCount = await getPdfPageCount(pdfPath);

      upsertFileStats.run({
        problem_id: row.id,
        pdf_path: pdfPath,
        pdf_size_bytes: fileSize,
        pdf_sha256: sha,
        pdf_page_count: pageCount,
        updated_at: updatedAt,
      });
    }

    upsertTextArtifacts.run({
      problem_id: row.id,
      raw_text_path: rawTextPath,
      clean_text_path: cleanTextPath,
      extraction_method: extracted.extractionMethod,
      extraction_quality_score: extracted.quality.score,
      token_count: extracted.quality.tokenCount,
      updated_at: updatedAt,
    });

    upsertProblemAnalysis.run({
      problem_id: row.id,
      analysis_json_path: analysisJsonPath,
      analysis_md_path: analysisMdPath,
      primary_topic: analysis.primaryTopic,
      parsing_difficulty: analysis.parsingDifficulty,
      implementation_difficulty: analysis.implementationDifficulty,
      debug_risk: analysis.debugRisk,
      estimated_solve_minutes: analysis.estimatedSolveMinutes,
      confidence: analysis.confidence,
      updated_at: updatedAt,
    });

    analyses.push(analysis);
    console.log(`  done: ${title}`);
  }

  const byYear = new Map<number, AnalysisRecord[]>();
  for (const analysis of analyses) {
    if (!byYear.has(analysis.year)) byYear.set(analysis.year, []);
    byYear.get(analysis.year)?.push(analysis);
  }

  for (const [year, entries] of byYear.entries()) {
    const trend = createTrendPayload(year, entries);
    const trendPath = `${TRENDS_DIR}/${year}.json`;
    await Bun.write(trendPath, prettyJson(trend));
    upsertYearTrend.run({
      year,
      trend_json_path: trendPath,
      updated_at: new Date().toISOString(),
    });
  }

  const runFinishedAt = new Date().toISOString();
  const report = createCompetitionInsightsReport(analyses, runStartedAt, runFinishedAt);
  const reportPath = `${ANALYSIS_DIR}/competition-insights.md`;
  await Bun.write(reportPath, report);

  db.query("UPDATE analysis_runs SET finished_at = $finished_at WHERE run_id = $run_id").run({
    finished_at: runFinishedAt,
    run_id: runId,
  });

  console.log("Analysis complete.");
  console.log(`- Report: ${reportPath}`);
  console.log(`- Per-problem markdown: ${PROBLEM_MD_DIR}`);
  console.log(`- Per-problem JSON: ${PROBLEM_JSON_DIR}`);
  console.log(`- Text artifacts: ${TEXT_DIR}`);
  console.log(`- Year trend JSON: ${TRENDS_DIR}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
