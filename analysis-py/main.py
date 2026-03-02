from __future__ import annotations

import json
import sqlite3
from collections import Counter, defaultdict
from pathlib import Path
from typing import Any

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np


ROOT = Path(__file__).resolve().parents[1]
DB_PATH = ROOT / "data" / "codequest.sqlite"
VISUALS_DIR = ROOT / "analysis" / "visuals"
METRICS_PATH = VISUALS_DIR / "evolution-metrics.json"


def pretty_label(slug: str) -> str:
    return slug.replace("-", " ").title()


def fetch_rows() -> list[dict[str, Any]]:
    query = """
    SELECT
      p.year,
      a.estimated_solve_minutes,
      a.primary_topic,
      a.implementation_difficulty,
      a.parsing_difficulty,
      a.debug_risk,
      t.extraction_method,
      t.extraction_quality_score
    FROM problems p
    JOIN problem_analysis a ON a.problem_id = p.id
    JOIN problem_text_artifacts t ON t.problem_id = p.id
    WHERE p.year BETWEEN 2015 AND 2025
    ORDER BY p.year ASC, p.id ASC;
    """
    with sqlite3.connect(DB_PATH) as conn:
        conn.row_factory = sqlite3.Row
        rows = conn.execute(query).fetchall()
    return [dict(row) for row in rows]


def build_metrics(rows: list[dict[str, Any]]) -> dict[str, Any]:
    year_counts: Counter[int] = Counter()
    solve_sum: defaultdict[int, float] = defaultdict(float)
    topic_total: Counter[str] = Counter()
    topic_by_year: defaultdict[int, Counter[str]] = defaultdict(Counter)
    impl_mix: defaultdict[int, Counter[str]] = defaultdict(Counter)

    parsing_pressure_count: Counter[int] = Counter()
    debug_pressure_count: Counter[int] = Counter()

    extraction_mix: Counter[str] = Counter()
    extraction_quality_sum: defaultdict[int, float] = defaultdict(float)

    for row in rows:
        year = int(row["year"])
        topic = str(row["primary_topic"])
        solve_minutes = int(row["estimated_solve_minutes"])
        impl = str(row["implementation_difficulty"])
        parsing = str(row["parsing_difficulty"])
        debug = str(row["debug_risk"])
        extraction_method = str(row["extraction_method"])
        extraction_quality = float(row["extraction_quality_score"])

        year_counts[year] += 1
        solve_sum[year] += solve_minutes
        topic_total[topic] += 1
        topic_by_year[year][topic] += 1
        impl_mix[year][impl] += 1

        if parsing != "low":
            parsing_pressure_count[year] += 1
        if debug != "low":
            debug_pressure_count[year] += 1

        extraction_mix[extraction_method] += 1
        extraction_quality_sum[year] += extraction_quality

    years = sorted(year_counts)

    avg_solve_by_year = {
        year: round(solve_sum[year] / year_counts[year], 1) for year in years
    }
    avg_extraction_quality_by_year = {
        year: round(extraction_quality_sum[year] / year_counts[year], 2)
        for year in years
    }

    top_topics = [topic for topic, _ in topic_total.most_common(8)]
    dominant_topic_by_year = {}
    for year in years:
        topic, count = topic_by_year[year].most_common(1)[0]
        dominant_topic_by_year[year] = {
            "topic": topic,
            "count": count,
            "share": round((count / year_counts[year]) * 100, 1),
        }

    parsing_pressure_share = {
        year: round((parsing_pressure_count[year] / year_counts[year]) * 100, 1)
        for year in years
    }
    debug_pressure_share = {
        year: round((debug_pressure_count[year] / year_counts[year]) * 100, 1)
        for year in years
    }

    return {
        "rows": rows,
        "years": years,
        "year_counts": dict(year_counts),
        "avg_solve_by_year": avg_solve_by_year,
        "topic_total": dict(topic_total),
        "top_topics": top_topics,
        "topic_by_year": {
            year: dict(counter)
            for year, counter in sorted(topic_by_year.items(), key=lambda x: x[0])
        },
        "impl_mix": {
            year: dict(counter)
            for year, counter in sorted(impl_mix.items(), key=lambda x: x[0])
        },
        "dominant_topic_by_year": dominant_topic_by_year,
        "parsing_pressure_share": parsing_pressure_share,
        "debug_pressure_share": debug_pressure_share,
        "extraction_mix": dict(extraction_mix),
        "avg_extraction_quality_by_year": avg_extraction_quality_by_year,
    }


def chart_volume_and_time(metrics: dict[str, Any]) -> Path:
    years = metrics["years"]
    year_counts = metrics["year_counts"]
    avg_solve_by_year = metrics["avg_solve_by_year"]

    fig, ax1 = plt.subplots(figsize=(12, 5.5))
    ax1.bar(
        years,
        [year_counts[year] for year in years],
        width=0.75,
        color="#457B9D",
        alpha=0.85,
        label="Problems",
    )
    ax1.set_ylabel("Problems")
    ax1.set_xlabel("Year")
    ax1.set_title("Code Quest Volume and Estimated Solve Time by Year")
    ax1.grid(axis="y", linestyle="--", alpha=0.25)

    ax2 = ax1.twinx()
    ax2.plot(
        years,
        [avg_solve_by_year[year] for year in years],
        color="#E76F51",
        marker="o",
        linewidth=2,
        label="Avg solve minutes",
    )
    ax2.set_ylabel("Estimated Solve Minutes")

    lines_1, labels_1 = ax1.get_legend_handles_labels()
    lines_2, labels_2 = ax2.get_legend_handles_labels()
    ax1.legend(lines_1 + lines_2, labels_1 + labels_2, loc="upper left")

    out_path = VISUALS_DIR / "yearly-volume-vs-time.png"
    fig.tight_layout()
    fig.savefig(out_path, dpi=180)
    plt.close(fig)
    return out_path


def chart_topic_heatmap(metrics: dict[str, Any]) -> Path:
    years = metrics["years"]
    top_topics = metrics["top_topics"]
    topic_by_year = metrics["topic_by_year"]
    year_counts = metrics["year_counts"]

    matrix = []
    for topic in top_topics:
        row = []
        for year in years:
            count = topic_by_year[year].get(topic, 0)
            row.append((count / year_counts[year]) * 100)
        matrix.append(row)

    data = np.array(matrix)

    fig, ax = plt.subplots(figsize=(12.5, 5.8))
    im = ax.imshow(data, cmap="YlGnBu", aspect="auto")

    ax.set_xticks(np.arange(len(years)), labels=years)
    ax.set_yticks(
        np.arange(len(top_topics)), labels=[pretty_label(t) for t in top_topics]
    )
    ax.set_xlabel("Year")
    ax.set_title("Primary Topic Share by Year (Top 8 Topics)")

    for i in range(data.shape[0]):
        for j in range(data.shape[1]):
            color = "white" if data[i, j] >= 18 else "#1D3557"
            ax.text(
                j,
                i,
                f"{data[i, j]:.0f}%",
                ha="center",
                va="center",
                color=color,
                fontsize=8,
            )

    cbar = fig.colorbar(im, ax=ax)
    cbar.set_label("Share of year's problems (%)")

    out_path = VISUALS_DIR / "topic-share-heatmap.png"
    fig.tight_layout()
    fig.savefig(out_path, dpi=180)
    plt.close(fig)
    return out_path


def chart_implementation_mix(metrics: dict[str, Any]) -> Path:
    years = metrics["years"]
    year_counts = metrics["year_counts"]
    impl_mix = metrics["impl_mix"]

    levels = ["low", "medium", "high", "very-high"]
    colors = {
        "low": "#8ECAE6",
        "medium": "#219EBC",
        "high": "#FB8500",
        "very-high": "#D62828",
    }

    shares = []
    for level in levels:
        values = []
        for year in years:
            year_mix = impl_mix[year]
            values.append((year_mix.get(level, 0) / year_counts[year]) * 100)
        shares.append(values)

    fig, ax = plt.subplots(figsize=(12, 5.5))
    ax.stackplot(
        years,
        shares,
        labels=[pretty_label(level) for level in levels],
        colors=[colors[level] for level in levels],
        alpha=0.9,
    )
    ax.set_title("Implementation Difficulty Mix by Year")
    ax.set_xlabel("Year")
    ax.set_ylabel("Share of year's problems (%)")
    ax.set_ylim(0, 100)
    ax.legend(loc="upper left", ncols=4)
    ax.grid(axis="y", linestyle="--", alpha=0.25)

    out_path = VISUALS_DIR / "implementation-difficulty-mix.png"
    fig.tight_layout()
    fig.savefig(out_path, dpi=180)
    plt.close(fig)
    return out_path


def chart_parsing_vs_debug(metrics: dict[str, Any]) -> Path:
    years = metrics["years"]
    parsing = metrics["parsing_pressure_share"]
    debug = metrics["debug_pressure_share"]

    fig, ax = plt.subplots(figsize=(12, 5))
    ax.plot(
        years,
        [parsing[year] for year in years],
        marker="o",
        linewidth=2,
        color="#264653",
        label="Parsing pressure (non-low)",
    )
    ax.plot(
        years,
        [debug[year] for year in years],
        marker="o",
        linewidth=2,
        color="#E9C46A",
        label="Debug risk (non-low)",
    )
    ax.set_title("Pressure Trends: Parsing and Debug Risk")
    ax.set_xlabel("Year")
    ax.set_ylabel("Share of year's problems (%)")
    ax.set_ylim(0, 100)
    ax.grid(axis="y", linestyle="--", alpha=0.25)
    ax.legend(loc="upper right")

    out_path = VISUALS_DIR / "parsing-vs-debug-pressure.png"
    fig.tight_layout()
    fig.savefig(out_path, dpi=180)
    plt.close(fig)
    return out_path


def write_metrics(metrics: dict[str, Any], chart_paths: list[Path]) -> None:
    payload = {
        "dataset": {
            "yearRange": [min(metrics["years"]), max(metrics["years"])],
            "problemCount": len(metrics["rows"]),
        },
        "yearCounts": metrics["year_counts"],
        "avgSolveByYear": metrics["avg_solve_by_year"],
        "dominantTopicByYear": metrics["dominant_topic_by_year"],
        "topTopicsOverall": metrics["topic_total"],
        "parsingPressureShare": metrics["parsing_pressure_share"],
        "debugPressureShare": metrics["debug_pressure_share"],
        "extractionMix": metrics["extraction_mix"],
        "avgExtractionQualityByYear": metrics["avg_extraction_quality_by_year"],
        "charts": [str(path.relative_to(ROOT)) for path in chart_paths],
    }

    METRICS_PATH.write_text(json.dumps(payload, indent=2), encoding="utf-8")


def main() -> None:
    VISUALS_DIR.mkdir(parents=True, exist_ok=True)
    rows = fetch_rows()
    metrics = build_metrics(rows)

    chart_paths = [
        chart_volume_and_time(metrics),
        chart_topic_heatmap(metrics),
        chart_implementation_mix(metrics),
        chart_parsing_vs_debug(metrics),
    ]

    write_metrics(metrics, chart_paths)

    print(f"Generated {len(chart_paths)} charts in {VISUALS_DIR}")
    print(f"Wrote metrics to {METRICS_PATH}")


if __name__ == "__main__":
    main()
