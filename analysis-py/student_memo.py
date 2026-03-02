from __future__ import annotations

import json
from collections import Counter
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np


ROOT = Path(__file__).resolve().parents[1]
PROBLEM_JSON_DIR = ROOT / "analysis" / "problem-json"
VISUALS_DIR = ROOT / "analysis" / "visuals"
MEMO_PATH = ROOT / "analysis" / "codequest-student-memo.md"
METRICS_PATH = VISUALS_DIR / "student-strategy-metrics.json"

EXCLUDED_YEARS_FOR_STRATEGY = {2019}

LEVEL_LABELS = {
    1: "quick-win",
    2: "standard",
    3: "tricky",
    4: "hard",
    5: "brutal",
}

OFFICIAL_2022_SLUGS = {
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
}


def as_int(value: Any, default: int = 0) -> int:
    try:
        return int(value)
    except (TypeError, ValueError):
        return default


def pretty_topic(slug: str) -> str:
    return slug.replace("-", " ").title()


def load_problem_index() -> dict[int, list[dict[str, Any]]]:
    index: dict[int, list[dict[str, Any]]] = {}

    for year_dir in sorted(PROBLEM_JSON_DIR.iterdir()):
        if not year_dir.is_dir():
            continue
        if not year_dir.name.isdigit():
            continue

        year = int(year_dir.name)
        rows: list[dict[str, Any]] = []

        for json_path in sorted(year_dir.glob("*.json")):
            payload = json.loads(json_path.read_text(encoding="utf-8"))
            difficulty_dims = payload.get("difficultyDimensions", {})
            class_level = as_int(payload.get("difficultyClassLevel"), 0)
            row = {
                "year": year,
                "slug": str(payload.get("slug", "")),
                "title": str(payload.get("title", "Untitled")),
                "legacy_difficulty": as_int(payload.get("difficultyLevel"), 9),
                "difficulty": class_level
                if class_level > 0
                else as_int(payload.get("difficultyLevel"), 9),
                "difficulty_label": str(
                    payload.get(
                        "difficultyClassLabel", LEVEL_LABELS.get(class_level, "unknown")
                    )
                ),
                "difficulty_score": as_int(payload.get("difficultyScoreFinal"), 0),
                "difficulty_d": as_int(difficulty_dims.get("d"), 0),
                "points": as_int(payload.get("points"), 0),
                "minutes": as_int(payload.get("estimatedSolveMinutes"), 0),
                "primary_topic": str(payload.get("primaryTopic", "unknown")),
                "patterns": [str(p) for p in payload.get("algorithmPatterns", [])],
                "parsing": str(payload.get("parsingDifficulty", "unknown")),
                "impl": str(payload.get("implementationDifficulty", "unknown")),
                "debug": str(payload.get("debugRisk", "unknown")),
                "extraction": str(payload.get("extractionMethod", "unknown")),
            }
            rows.append(row)

        rows.sort(
            key=lambda p: (
                p["difficulty"],
                -p["difficulty_d"],
                p["minutes"],
                p["slug"],
                p["title"],
            )
        )

        for i, row in enumerate(rows, start=1):
            row["rank"] = i

        index[year] = rows

    return index


def mix_label(counter: Counter[int], prefix: str = "L") -> str:
    if not counter:
        return "-"
    parts = [
        f"{prefix}{key} {LEVEL_LABELS.get(key, 'unknown')} x{counter[key]}"
        for key in sorted(counter)
    ]
    return " + ".join(parts)


def level_count_label(counter: Counter[int]) -> str:
    return ", ".join(
        [f"L{level}={counter.get(level, 0)}" for level in sorted(LEVEL_LABELS)]
    )


def join_questions(rows: list[dict[str, Any]]) -> str:
    if not rows:
        return "-"
    return ", ".join([f"#{row['rank']} {row['title']}" for row in rows])


def build_strategy_index(
    problem_index: dict[int, list[dict[str, Any]]],
) -> dict[int, list[dict[str, Any]]]:
    strategy_index: dict[int, list[dict[str, Any]]] = {}

    for year in sorted(problem_index.keys()):
        if year in EXCLUDED_YEARS_FOR_STRATEGY:
            continue

        rows = problem_index[year]
        filtered = rows

        if year == 2022:
            filtered = [row for row in rows if row["slug"] in OFFICIAL_2022_SLUGS]

        ranked: list[dict[str, Any]] = []
        for i, row in enumerate(filtered, start=1):
            clone = {**row}
            clone["rank"] = i
            ranked.append(clone)

        strategy_index[year] = ranked

    return strategy_index


def contiguous_ranges(
    year_rows: list[dict[str, Any]], min_len: int = 4
) -> list[dict[str, Any]]:
    ranges: list[dict[str, Any]] = []
    n = len(year_rows)

    for s in range(n):
        points = 0
        minutes = 0
        diff_counts: Counter[int] = Counter()
        point_counts: Counter[int] = Counter()

        for e in range(s, n):
            row = year_rows[e]
            points += row["points"]
            minutes += row["minutes"]
            diff_counts[row["difficulty"]] += 1
            point_counts[row["points"]] += 1

            length = e - s + 1
            if length < min_len:
                continue

            ranges.append(
                {
                    "start": s + 1,
                    "end": e + 1,
                    "length": length,
                    "points": points,
                    "minutes": minutes,
                    "roi": points / max(minutes, 1),
                    "difficulty_counts": dict(diff_counts),
                    "point_counts": dict(point_counts),
                }
            )

    ranges.sort(key=lambda r: (-r["roi"], -r["length"], r["start"]))
    return ranges


def choose_primary_secondary(
    year_rows: list[dict[str, Any]], min_len: int = 4
) -> tuple[dict[str, Any], dict[str, Any]]:
    ranges = contiguous_ranges(year_rows, min_len=min_len)
    primary = ranges[0]

    secondary = None
    for candidate in ranges[1:]:
        no_overlap = (
            candidate["end"] < primary["start"] or candidate["start"] > primary["end"]
        )
        if no_overlap:
            secondary = candidate
            break

    if secondary is None:
        secondary = {
            "start": -1,
            "end": -1,
            "length": 0,
            "points": 0,
            "minutes": 0,
            "roi": 0.0,
            "difficulty_counts": {},
            "point_counts": {},
        }

    return primary, secondary


def greedy_queue_points(
    rows: list[dict[str, Any]], limit_minutes: int
) -> dict[str, Any]:
    points = 0
    minutes = 0
    solved: list[dict[str, Any]] = []

    for row in rows:
        if minutes + row["minutes"] > limit_minutes:
            continue
        minutes += row["minutes"]
        points += row["points"]
        solved.append(row)

    return {
        "points": points,
        "minutes": minutes,
        "solved": solved,
        "count": len(solved),
    }


def optimal_selection(rows: list[dict[str, Any]], limit_minutes: int) -> dict[str, Any]:
    n = len(rows)
    dp = [[0 for _ in range(limit_minutes + 1)] for _ in range(n + 1)]

    for i in range(1, n + 1):
        row = rows[i - 1]
        minutes = row["minutes"]
        points = row["points"]
        for t in range(limit_minutes + 1):
            dp[i][t] = dp[i - 1][t]
            if minutes <= t:
                candidate = dp[i - 1][t - minutes] + points
                if candidate > dp[i][t]:
                    dp[i][t] = candidate

    best_t = 0
    for t in range(1, limit_minutes + 1):
        if dp[n][t] > dp[n][best_t] or (dp[n][t] == dp[n][best_t] and t < best_t):
            best_t = t

    selected: list[dict[str, Any]] = []
    t = best_t
    for i in range(n, 0, -1):
        if dp[i][t] == dp[i - 1][t]:
            continue

        row = rows[i - 1]
        selected.append(row)
        t -= row["minutes"]

    selected.reverse()
    selected.sort(key=lambda row: row["rank"])

    diff_counts: Counter[int] = Counter([row["difficulty"] for row in selected])

    return {
        "points": sum([row["points"] for row in selected]),
        "minutes": sum([row["minutes"] for row in selected]),
        "selected": selected,
        "difficulty_counts": dict(diff_counts),
    }


def split_front_back(
    selected: list[dict[str, Any]],
) -> tuple[list[dict[str, Any]], list[dict[str, Any]]]:
    if not selected:
        return [], []

    front = [row for row in selected if row["difficulty"] <= 2]
    back = [row for row in selected if row["difficulty"] > 2]

    if front:
        return front, back

    if len(selected) == 1:
        return selected, []

    return selected[:-1], selected[-1:]


def build_global_metrics(
    problem_index: dict[int, list[dict[str, Any]]],
) -> dict[str, Any]:
    rows = [row for year_rows in problem_index.values() for row in year_rows]

    topic_counter: Counter[str] = Counter([row["primary_topic"] for row in rows])
    pattern_counter: Counter[str] = Counter()
    for row in rows:
        pattern_counter.update(row["patterns"])

    extraction_counter = Counter([row["extraction"] for row in rows])
    parsing_counter = Counter([row["parsing"] for row in rows])
    debug_counter = Counter([row["debug"] for row in rows])

    avg_minutes = round(sum([row["minutes"] for row in rows]) / max(len(rows), 1), 1)

    return {
        "problem_count": len(rows),
        "year_min": min(problem_index.keys()),
        "year_max": max(problem_index.keys()),
        "avg_minutes": avg_minutes,
        "topics_top": topic_counter.most_common(8),
        "patterns_top": pattern_counter.most_common(8),
        "extraction_counter": dict(extraction_counter),
        "parsing_counter": dict(parsing_counter),
        "debug_counter": dict(debug_counter),
    }


def build_year_ranges(
    problem_index: dict[int, list[dict[str, Any]]],
) -> dict[int, dict[str, Any]]:
    result: dict[int, dict[str, Any]] = {}

    for year in sorted(problem_index):
        rows = problem_index[year]
        primary, secondary = choose_primary_secondary(rows, min_len=4)

        result[year] = {
            "primary": primary,
            "secondary": secondary,
        }

    return result


def build_recent_strategy(
    problem_index: dict[int, list[dict[str, Any]]],
    recent_years: list[int],
    contest_minutes: int = 150,
) -> dict[int, dict[str, Any]]:
    recent: dict[int, dict[str, Any]] = {}

    for year in recent_years:
        rows = problem_index[year]
        first10 = rows[:10]
        first10_diff_counter = Counter([row["difficulty"] for row in first10])

        first10_points = sum([row["points"] for row in first10])
        first10_minutes = sum([row["minutes"] for row in first10])
        first10_roi = first10_points / max(first10_minutes, 1)

        first10_150 = greedy_queue_points(first10, limit_minutes=contest_minutes)
        optimal_150 = optimal_selection(rows, limit_minutes=contest_minutes)

        difficulty_counter = Counter([row["difficulty"] for row in rows])
        front, back = split_front_back(optimal_150["selected"])

        milestones = {}
        for limit in [60, 90, 120, 150]:
            milestones[limit] = optimal_selection(rows, limit_minutes=limit)["points"]

        recent[year] = {
            "difficulty_counter": dict(difficulty_counter),
            "first10_diff_counter": dict(first10_diff_counter),
            "first10_roi": round(first10_roi, 3),
            "first10_150": first10_150,
            "optimal_150": optimal_150,
            "front_queue": front,
            "back_queue": back,
            "milestones": milestones,
        }

    return recent


def chart_primary_secondary_roi(
    year_ranges: dict[int, dict[str, Any]],
) -> Path:
    years = sorted(year_ranges.keys())
    primary = [year_ranges[year]["primary"]["roi"] for year in years]
    secondary = [year_ranges[year]["secondary"]["roi"] for year in years]

    fig, ax = plt.subplots(figsize=(12, 5.2))
    ax.plot(
        years,
        primary,
        marker="o",
        linewidth=2.5,
        color="#1F77B4",
        label="Primary range ROI",
    )
    ax.plot(
        years,
        secondary,
        marker="o",
        linewidth=2,
        linestyle="--",
        color="#FF7F0E",
        label="Secondary range ROI",
    )

    ax.axhline(
        float(np.mean(primary)),
        color="#2A9D8F",
        linestyle=":",
        linewidth=1.8,
        label="Primary ROI avg",
    )
    ax.set_title("Best ROI Range by Year (Primary vs Secondary)")
    ax.set_xlabel("Year")
    ax.set_ylabel("ROI (points/min)")

    all_values = primary + secondary
    y_min = min(all_values)
    y_max = max(all_values)
    pad = max(0.05, (y_max - y_min) * 0.12)
    lower = max(0.0, y_min - pad)
    upper = y_max + pad
    if upper <= lower:
        upper = lower + 0.1
    ax.set_ylim(lower, upper)

    ax.grid(axis="y", linestyle="--", alpha=0.3)
    ax.legend(loc="lower left")

    out_path = VISUALS_DIR / "student-primary-secondary-roi.png"
    fig.tight_layout()
    fig.savefig(out_path, dpi=180)
    plt.close(fig)
    return out_path


def chart_first10_vs_optimal(recent: dict[int, dict[str, Any]]) -> Path:
    years = sorted(recent.keys())
    first10_points = [recent[year]["first10_150"]["points"] for year in years]
    optimal_points = [recent[year]["optimal_150"]["points"] for year in years]

    x = np.arange(len(years))
    width = 0.36

    fig, ax = plt.subplots(figsize=(10.5, 5))
    ax.bar(
        x - width / 2,
        first10_points,
        width,
        color="#6BAED6",
        label="First 10 queue (150 min)",
    )
    ax.bar(
        x + width / 2,
        optimal_points,
        width,
        color="#2CA25F",
        label="Model-optimal (150 min)",
    )

    ax.set_xticks(x, [str(year) for year in years])
    ax.set_ylabel("Points")
    ax.set_xlabel("Year")
    ax.set_title("First-10 Start vs Best 150-Minute Points (2021-2025)")
    ax.grid(axis="y", linestyle="--", alpha=0.25)
    ax.legend(loc="upper left")

    out_path = VISUALS_DIR / "student-first10-vs-optimal-150.png"
    fig.tight_layout()
    fig.savefig(out_path, dpi=180)
    plt.close(fig)
    return out_path


def chart_optimal_split(recent: dict[int, dict[str, Any]]) -> Path:
    years = sorted(recent.keys())
    l1 = [recent[year]["optimal_150"]["difficulty_counts"].get(1, 0) for year in years]
    l2 = [recent[year]["optimal_150"]["difficulty_counts"].get(2, 0) for year in years]
    l3 = [recent[year]["optimal_150"]["difficulty_counts"].get(3, 0) for year in years]
    l4 = [recent[year]["optimal_150"]["difficulty_counts"].get(4, 0) for year in years]
    l5 = [recent[year]["optimal_150"]["difficulty_counts"].get(5, 0) for year in years]

    x = np.arange(len(years))

    fig, ax = plt.subplots(figsize=(10.5, 5.2))
    ax.bar(x, l1, color="#9ad1d4", label="L1 quick-win")
    ax.bar(x, l2, bottom=l1, color="#6fa8dc", label="L2 standard")
    ax.bar(
        x, l3, bottom=np.array(l1) + np.array(l2), color="#ffd166", label="L3 tricky"
    )
    ax.bar(
        x,
        l4,
        bottom=np.array(l1) + np.array(l2) + np.array(l3),
        color="#f4a261",
        label="L4 hard",
    )
    ax.bar(
        x,
        l5,
        bottom=np.array(l1) + np.array(l2) + np.array(l3) + np.array(l4),
        color="#e76f51",
        label="L5 brutal",
    )

    ax.set_xticks(x, [str(year) for year in years])
    ax.set_ylabel("Solved problem count")
    ax.set_xlabel("Year")
    ax.set_title("Class Split in Model-Optimal 150-Min Sets")
    ax.grid(axis="y", linestyle="--", alpha=0.25)
    ax.legend(loc="upper right")

    out_path = VISUALS_DIR / "student-optimal-split-150.png"
    fig.tight_layout()
    fig.savefig(out_path, dpi=180)
    plt.close(fig)
    return out_path


def chart_milestones(recent: dict[int, dict[str, Any]]) -> Path:
    years = sorted(recent.keys())
    checkpoints = [60, 90, 120, 150]

    fig, ax = plt.subplots(figsize=(10.8, 5.2))

    for year in years:
        values = [recent[year]["milestones"][minute] for minute in checkpoints]
        ax.plot(
            checkpoints,
            values,
            marker="o",
            linewidth=1.8,
            alpha=0.45,
            label=str(year),
        )

    avg_values = []
    for minute in checkpoints:
        avg_values.append(
            round(np.mean([recent[year]["milestones"][minute] for year in years]), 1)
        )

    ax.plot(
        checkpoints,
        avg_values,
        marker="o",
        linewidth=3,
        color="#D62828",
        label="Average target",
    )

    ax.set_xticks(checkpoints)
    ax.set_xlabel("Contest minute")
    ax.set_ylabel("Best attainable points (model)")
    ax.set_title("Scoring Milestones for 2:30 Format (2021-2025)")
    ax.grid(axis="y", linestyle="--", alpha=0.25)
    ax.legend(loc="upper left", ncols=3)

    out_path = VISUALS_DIR / "student-milestone-targets-150.png"
    fig.tight_layout()
    fig.savefig(out_path, dpi=180)
    plt.close(fig)
    return out_path


def write_metrics(
    global_metrics: dict[str, Any],
    year_ranges: dict[int, dict[str, Any]],
    recent: dict[int, dict[str, Any]],
    chart_paths: list[Path],
) -> None:
    payload = {
        "generatedAt": datetime.now(timezone.utc).isoformat(),
        "dataset": {
            "problemCount": global_metrics["problem_count"],
            "yearRange": [global_metrics["year_min"], global_metrics["year_max"]],
            "avgMinutes": global_metrics["avg_minutes"],
        },
        "pointModel": {
            "version": "v2-2022-anchor-2026-tail",
            "guess": {"2026_problem_11": 30},
        },
        "difficultyModel": {
            "version": "v1-qualitative-pdase",
            "levels": LEVEL_LABELS,
        },
        "strategyScope": {
            "excludedYears": sorted(EXCLUDED_YEARS_FOR_STRATEGY),
            "official2022Count": len(OFFICIAL_2022_SLUGS),
        },
        "topTopics": global_metrics["topics_top"],
        "topPatterns": global_metrics["patterns_top"],
        "extractionMix": global_metrics["extraction_counter"],
        "parsingMix": global_metrics["parsing_counter"],
        "debugMix": global_metrics["debug_counter"],
        "yearRanges": year_ranges,
        "recentStrategy": recent,
        "charts": [str(path.relative_to(ROOT)) for path in chart_paths],
    }

    METRICS_PATH.write_text(json.dumps(payload, indent=2), encoding="utf-8")


def write_memo(
    global_metrics: dict[str, Any],
    year_ranges: dict[int, dict[str, Any]],
    recent: dict[int, dict[str, Any]],
    chart_paths: list[Path],
) -> None:
    generated = datetime.now(timezone.utc).isoformat()
    years = sorted(year_ranges.keys())

    top_topics = ", ".join(
        [
            f"{pretty_topic(topic)} ({count})"
            for topic, count in global_metrics["topics_top"][:6]
        ]
    )
    top_patterns = ", ".join(
        [
            f"{pretty_topic(pattern)} ({count})"
            for pattern, count in global_metrics["patterns_top"][:6]
        ]
    )

    extraction_mix = global_metrics["extraction_counter"]
    parsing_mix = global_metrics["parsing_counter"]
    debug_mix = global_metrics["debug_counter"]

    primary_rois = [year_ranges[year]["primary"]["roi"] for year in years]
    avg_primary_roi = round(float(np.mean(primary_rois)), 3)

    recent_years = sorted(recent.keys())
    first10_avg_roi = round(
        float(np.mean([recent[year]["first10_roi"] for year in recent_years])), 3
    )
    milestone_means = {
        minute: round(
            float(
                np.mean([recent[year]["milestones"][minute] for year in recent_years])
            ),
            1,
        )
        for minute in [60, 90, 120, 150]
    }

    lines: list[str] = []
    lines.append("# Student Memo: Code Quest Strategy Guide (Data-Backed)")
    lines.append("")
    lines.append(f"Generated: {generated}")
    lines.append("")
    lines.append(
        "This memo is for students preparing for Code Quest. It explains what to solve first, why that order works, and how to divide work on one computer for 2-person and 3-person teams."
    )
    lines.append("")
    lines.append("## What This Memo Uses")
    lines.append("")
    lines.append(
        f"- Dataset: {global_metrics['problem_count']} problems from {global_metrics['year_min']}-{global_metrics['year_max']} (`analysis/problem-json/**`)."
    )
    lines.append("- Global deterministic report: `analysis/competition-insights.md`.")
    lines.append("- Team strategy derivation: `analysis/stratagy.md`.")
    lines.append(
        "- Longitudinal visuals/metrics: `analysis/visuals/evolution-metrics.json`."
    )
    lines.append(
        "- This memo's derived metrics: `analysis/visuals/student-strategy-metrics.json`."
    )
    lines.append(
        "- Modeled points in DB: `v2-2022-anchor-2026-tail` (2022 exact anchors + extrapolated ranks for other problems)."
    )
    lines.append(
        "- Modeled difficulty classes in DB: `v1-qualitative-pdase` (`L1`..`L5`) with deterministic P/D/A/S/E scoring and numeric fields in `problems`."
    )
    lines.append(
        "- Strategy scope filter: excludes 2019 (outlier) and uses the official 25-problem set for 2022."
    )
    lines.append("")
    lines.append("## Legend (No Prior Context Needed)")
    lines.append("")
    lines.append(
        "- `L1`..`L5`: modeled class ladder (`quick-win`, `standard`, `tricky`, `hard`, `brutal`) from deterministic P/D/A/S/E scoring."
    )
    lines.append(
        "- `#1`, `#2`, ...: rank after proxy sorting (`class level -> higher D tie-break -> estimated minutes -> slug`)."
    )
    lines.append("- `Primary Range`: best contiguous ROI block for a year.")
    lines.append("- `Secondary Range`: best non-overlapping follow-up block.")
    lines.append("- `ROI`: points per minute (`points / estimated solve minutes`).")
    lines.append("- `Front queue`: first wave to attack.")
    lines.append("- `Back queue`: second wave to pivot into.")
    lines.append("- `AC`: accepted. `WA`: wrong answer.")
    lines.append("")
    lines.append("## Modeled Difficulty Rubric (L1-L5)")
    lines.append("")
    lines.append(
        "Every problem gets deterministic dimension scores `P + D + A + S + E` (each 0-3), then maps to a final class."
    )
    lines.append("")
    lines.append("| Level | Label | Final Score Range | What it usually means |")
    lines.append("| --- | --- | ---: | --- |")
    lines.append(
        "| L1 | quick-win | 0-3 | Very direct implementation; low branch risk; low parsing friction. |"
    )
    lines.append(
        "| L2 | standard | 4-6 | Typical contest problem; one main idea + clean implementation. |"
    )
    lines.append(
        "| L3 | tricky | 7-9 | Non-trivial combo of parsing/state/logic; higher bug pressure. |"
    )
    lines.append(
        "| L4 | hard | 10-12 | Multi-risk solve with tight correctness demands and careful engineering. |"
    )
    lines.append(
        "| L5 | brutal | 13-15 | High-risk contest problem with compounding complexity under time pressure. |"
    )
    lines.append("")
    lines.append("| Dimension | Meaning |")
    lines.append("| --- | --- |")
    lines.append(
        "| `P` | Parsing/format/numeric traps (including BigInt/64-bit/precision hazards). |"
    )
    lines.append(
        "| `D` | Data-structure sophistication (`D` is the tie-break when scores tie). |"
    )
    lines.append("| `A` | Algorithmic leap required. |")
    lines.append("| `S` | State/branch bug surface. |")
    lines.append("| `E` | Edge-case burden. |")
    lines.append("")
    lines.append(
        "Overrides are allowed (`delta` -2..+2 with reason). If competitor-perceived hardness is higher than heuristic, we can flag `competitorHardFlag=true`."
    )
    lines.append("")
    lines.append("## High-Level Findings")
    lines.append("")
    lines.append(
        f"- Coverage: {global_metrics['problem_count']} problems across {global_metrics['year_min']}-{global_metrics['year_max']}."
    )
    lines.append(
        "- Strategy analytics in this memo exclude 2019 and restrict 2022 to the 25 official packet problems you provided."
    )
    lines.append(
        f"- Average estimated solve time: {global_metrics['avg_minutes']} minutes/problem."
    )
    lines.append(f"- Top topics: {top_topics}.")
    lines.append(f"- Top patterns: {top_patterns}.")
    lines.append(
        "- Extraction quality was stabilized by hybrid text extraction: "
        f"ocr_tesseract={extraction_mix.get('ocr_tesseract', 0)}, "
        f"pdftotext={extraction_mix.get('pdftotext', 0)}."
    )
    lines.append(
        "- Point model used for strategy: 2022 exact packet points as anchors, 2026 tail extension (with Problem 11 guesstimated at 30), then monotonic extrapolation for longer years."
    )
    lines.append(
        "- Parsing difficulty mix: "
        f"low={parsing_mix.get('low', 0)}, medium={parsing_mix.get('medium', 0)}, high={parsing_mix.get('high', 0)}."
    )
    lines.append(
        "- Debug risk mix: "
        f"low={debug_mix.get('low', 0)}, medium={debug_mix.get('medium', 0)}, high={debug_mix.get('high', 0)}."
    )
    lines.append(f"- Average best-primary ROI across years: {avg_primary_roi} pts/min.")
    lines.append("")
    lines.append("## Visual Summary")
    lines.append("")
    lines.append("![Volume and solve time](./visuals/yearly-volume-vs-time.png)")
    lines.append("")
    lines.append("![Topic share heatmap](./visuals/topic-share-heatmap.png)")
    lines.append("")
    lines.append(
        "![Implementation difficulty mix](./visuals/implementation-difficulty-mix.png)"
    )
    lines.append("")
    lines.append(
        "![Parsing vs debug pressure](./visuals/parsing-vs-debug-pressure.png)"
    )
    lines.append("")
    lines.append(
        "![Primary vs secondary ROI](./visuals/student-primary-secondary-roi.png)"
    )
    lines.append("")
    lines.append(
        "![First-10 vs optimal 150 min](./visuals/student-first10-vs-optimal-150.png)"
    )
    lines.append("")
    lines.append(
        "![Optimal class split in 150 min](./visuals/student-optimal-split-150.png)"
    )
    lines.append("")
    lines.append(
        "![Milestone targets for 2:30](./visuals/student-milestone-targets-150.png)"
    )
    lines.append("")
    lines.append("## Year-by-Year Highest-ROI Ranges (2015-2025, excluding 2019)")
    lines.append("")
    lines.append("Ranges are rank ranges in class-order, not statement numbering.")
    lines.append("")
    lines.append(
        "| Year | Primary Range | Mix | Pts | Min | ROI | Secondary Range | Secondary ROI |"
    )
    lines.append("| --- | --- | --- | ---: | ---: | ---: | --- | ---: |")

    for year in years:
        primary = year_ranges[year]["primary"]
        secondary = year_ranges[year]["secondary"]
        primary_mix = mix_label(Counter(primary["difficulty_counts"]))
        lines.append(
            f"| {year} | {primary['start']}-{primary['end']} | {primary_mix} | "
            f"{primary['points']} | {primary['minutes']} | {primary['roi']:.3f} | "
            f"{secondary['start']}-{secondary['end']} | {secondary['roi']:.3f} |"
        )

    lines.append("")
    lines.append("## Why Starting in the First 10 Usually Works (But Not Always)")
    lines.append("")
    lines.append(f"- In 2021-2025, first-10 average ROI is {first10_avg_roi} pts/min.")
    lines.append(
        "- In most years, first-10 leans L1/L2 and gives fast early points for clean starts."
    )
    lines.append(
        "- Exception pattern exists: some years reward earlier pivot into L3+ value blocks."
    )
    lines.append(
        "- Rule: start easy, but pivot if L1/L2 pace is slow or parsing-heavy."
    )
    lines.append("")
    lines.append("## Recent-Year Strategy Table (2:30 Format)")
    lines.append("")
    lines.append(
        "| Year | Class Count | First 10 Mix | First 10 ROI | First-10 Points @150m | Model-Optimal Split @150m |"
    )
    lines.append("| --- | --- | --- | ---: | ---: | --- |")

    for year in recent_years:
        record = recent[year]
        diff = Counter(record["difficulty_counter"])
        first10_mix = Counter(record["first10_diff_counter"])
        optimal_mix = Counter(record["optimal_150"]["difficulty_counts"])

        diff_label = level_count_label(diff)
        first10_label = mix_label(first10_mix)
        optimal_label = (
            f"{mix_label(optimal_mix)} -> {record['optimal_150']['points']} pts"
        )

        lines.append(
            f"| {year} | {diff_label} | {first10_label} | {record['first10_roi']:.3f} | "
            f"{record['first10_150']['points']} | {optimal_label} |"
        )

    lines.append("")
    lines.append("## Front Queue / Back Queue (Questions + Titles)")
    lines.append("")
    lines.append(
        "Use Front queue first, then Back queue once pace drops or front queue is exhausted."
    )
    lines.append(
        "If candidates are tied on score and minutes, use higher D (data-structure load) as tie-break; if still tied, pick the clearest statement for your team."
    )
    lines.append("")

    for year in recent_years:
        front = recent[year]["front_queue"]
        back = recent[year]["back_queue"]
        lines.append(f"### {year}")
        lines.append("")
        lines.append(f"- Front queue: {join_questions(front)}")
        lines.append(f"- Back queue: {join_questions(back)}")
        lines.append("")

    lines.append("## Milestone Score Targets for 2:30")
    lines.append("")
    lines.append("Use these as live checkpoint targets.")
    lines.append("")
    lines.append(f"- Minute 60: {milestone_means[60]:.1f} points average target.")
    lines.append(f"- Minute 90: {milestone_means[90]:.1f} points average target.")
    lines.append(f"- Minute 120: {milestone_means[120]:.1f} points average target.")
    lines.append(f"- Minute 150: {milestone_means[150]:.1f} points average target.")
    lines.append("")
    lines.append("Pivot rules:")
    lines.append("")
    lines.append(
        "- If two L1/L2 attempts each exceed ~22 minutes, pivot to prepared L3+ queue."
    )
    lines.append(
        f"- If score is below ~{milestone_means[60]:.0f} by minute 60, force value pivot (best available high-point candidate)."
    )
    lines.append(
        "- If near-AC exists in final 20 minutes, prioritize conversion over new starts."
    )
    lines.append("")
    lines.append("## One-Computer Team Strategy")
    lines.append("")
    lines.append("### 2-Person Team")
    lines.append("")
    lines.append("- Person A (driver): coding + submission only.")
    lines.append("- Person B (navigator/solver): fully solves N+1 while A codes N.")
    lines.append(
        "- Hand-off packet from B to A: algorithm, complexity, edge tests, exact output format."
    )
    lines.append(
        "- Timeline: 0-10 triage, 10-70 front queue, 70-130 pivot queue, 130-150 stabilization."
    )
    lines.append("")
    lines.append("### 3-Person Team")
    lines.append("")
    lines.append("- Person A (driver): integration + submissions.")
    lines.append("- Person B (solver lead): pre-solves next problem.")
    lines.append(
        "- Person C (solver + QA): pre-solves backup-next or high-value L3/L4/L5, plus adversarial tests."
    )
    lines.append("- At all times: A coding current, B ready next, C ready backup-next.")
    lines.append(
        "- Timeline: 0-8 triage, 8-65 front/easy-medium assembly line, 65-130 value push, 130-150 conversion window."
    )
    lines.append("")
    lines.append("## Why This Strategy Works")
    lines.append("")
    lines.append("- It maximizes points-per-minute first, not ego-difficulty first.")
    lines.append(
        "- It uses data-confirmed queue transitions instead of random switching."
    )
    lines.append("- It minimizes idle keyboard time on one computer setups.")
    lines.append("- It converts near-solves into actual points before contest end.")
    lines.append("")
    lines.append("## Full Artifact Pointers")
    lines.append("")
    lines.append("- Full deterministic report: `analysis/competition-insights.md`.")
    lines.append("- Full strategy workbook: `analysis/stratagy.md`.")
    lines.append("- Per-problem bullets: `analysis/problems/{year}/{slug}.md`.")
    lines.append(
        "- Structured per-problem JSON: `analysis/problem-json/{year}/{slug}.json`."
    )
    lines.append(
        "- Text extraction artifacts: `analysis/text/{year}/{slug}.{raw|clean}.txt`."
    )
    lines.append("")
    lines.append("---")
    lines.append("")
    lines.append(
        "Modeling note: estimates are deterministic and planning-oriented. Real contest outcomes vary with penalties, debugging variance, and team fluency."
    )

    MEMO_PATH.write_text("\n".join(lines) + "\n", encoding="utf-8")


def main() -> None:
    VISUALS_DIR.mkdir(parents=True, exist_ok=True)

    problem_index = load_problem_index()
    global_metrics = build_global_metrics(problem_index)
    strategy_index = build_strategy_index(problem_index)
    year_ranges = build_year_ranges(strategy_index)

    recent_years = [year for year in sorted(strategy_index.keys()) if year >= 2021]
    recent = build_recent_strategy(
        strategy_index,
        recent_years=recent_years,
        contest_minutes=150,
    )

    chart_paths = [
        chart_primary_secondary_roi(year_ranges),
        chart_first10_vs_optimal(recent),
        chart_optimal_split(recent),
        chart_milestones(recent),
    ]

    write_metrics(global_metrics, year_ranges, recent, chart_paths)
    write_memo(global_metrics, year_ranges, recent, chart_paths)

    print(f"Wrote memo to {MEMO_PATH}")
    print(f"Wrote strategy metrics to {METRICS_PATH}")
    print(f"Generated {len(chart_paths)} strategy charts in {VISUALS_DIR}")


if __name__ == "__main__":
    main()
