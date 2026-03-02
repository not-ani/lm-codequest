from __future__ import annotations

import json
from collections import defaultdict
from pathlib import Path
from statistics import mean, median

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt


DATA = [
    {
        "year": 2025,
        "results": [
            {"division": "Advanced", "place": 1, "points": 435},
            {"division": "Advanced", "place": 2, "points": 320},
            {"division": "Advanced", "place": 3, "points": 315},
            {"division": "Novice", "place": 1, "points": 195},
            {"division": "Novice", "place": 2, "points": 110},
            {"division": "Novice", "place": 3, "points": 100},
        ],
    },
    {
        "year": 2024,
        "results": [
            {"division": "Advanced", "place": 1, "points": 365},
            {"division": "Advanced", "place": 2, "points": 255},
            {"division": "Advanced", "place": 3, "points": 220},
            {"division": "Novice", "place": 1, "points": 95},
            {"division": "Novice", "place": 2, "points": 95},
            {"division": "Novice", "place": 3, "points": 95},
        ],
    },
    {
        "year": 2023,
        "results": [
            {"division": "Advanced", "place": 1, "points": 305},
            {"division": "Advanced", "place": 2, "points": 230},
            {"division": "Advanced", "place": 3, "points": 185},
            {"division": "Novice", "place": 1, "points": 145},
            {"division": "Novice", "place": 2, "points": 135},
            {"division": "Novice", "place": 3, "points": 55},
        ],
    },
    {
        "year": 2022,
        "results": [
            {"division": "Advanced", "place": 1, "points": 435},
            {"division": "Advanced", "place": 2, "points": 350},
            {"division": "Advanced", "place": 3, "points": 315},
            {"division": "Novice", "place": 1, "points": 170},
            {"division": "Novice", "place": 2, "points": 145},
            {"division": "Novice", "place": 3, "points": 90},
        ],
    },
    {
        "year": 2021,
        "results": [
            {"division": "Advanced", "place": 1, "points": 470},
            {"division": "Advanced", "place": 2, "points": 460},
            {"division": "Advanced", "place": 3, "points": 315},
        ],
    },
    {
        "year": 2020,
        "results": [
            {"division": "Advanced", "place": 1, "points": 275},
            {"division": "Advanced", "place": 2, "points": 220},
            {"division": "Advanced", "place": 3, "points": 210},
            {"division": "Novice", "place": 1, "points": 185},
            {"division": "Novice", "place": 2, "points": 135},
            {"division": "Novice", "place": 3, "points": 65},
        ],
    },
    {
        "year": 2019,
        "results": [
            {"division": "Advanced", "place": 1, "points": 300},
            {"division": "Advanced", "place": 2, "points": 175},
            {"division": "Advanced", "place": 3, "points": 170},
            {"division": "Novice", "place": 1, "points": 140},
            {"division": "Novice", "place": 2, "points": 115},
            {"division": "Novice", "place": 3, "points": 105},
        ],
    },
]


ROOT = Path(__file__).resolve().parents[1]
VISUALS_DIR = ROOT / "analysis" / "visuals"
STATS_PATH = VISUALS_DIR / "placement-points-stats.json"


def organize_points() -> dict[str, dict[int, list[int]]]:
    points_by_division_place: dict[str, dict[int, list[int]]] = defaultdict(
        lambda: defaultdict(list)
    )
    for year_block in DATA:
        for result in year_block["results"]:
            points_by_division_place[result["division"]][int(result["place"])].append(
                int(result["points"])
            )
    return points_by_division_place


def summarize(
    points_by_division_place: dict[str, dict[int, list[int]]],
) -> dict[str, dict[str, dict[str, float | int]]]:
    summary: dict[str, dict[str, dict[str, float | int]]] = {}
    for division, place_map in points_by_division_place.items():
        division_summary: dict[str, dict[str, float | int]] = {}
        for place in sorted(place_map):
            values = sorted(place_map[place])
            division_summary[str(place)] = {
                "count": len(values),
                "min": min(values),
                "max": max(values),
                "mean": round(mean(values), 1),
                "median": int(median(values)),
            }
        summary[division] = division_summary
    return summary


def chart_trends() -> Path:
    fig, axes = plt.subplots(1, 2, figsize=(14, 5), sharey=True)
    colors = {1: "#1d3557", 2: "#457b9d", 3: "#a8dadc"}

    for idx, division in enumerate(["Advanced", "Novice"]):
        ax = axes[idx]
        for place in [1, 2, 3]:
            years, points = [], []
            for block in sorted(DATA, key=lambda x: x["year"]):
                value = next(
                    (
                        r["points"]
                        for r in block["results"]
                        if r["division"] == division and r["place"] == place
                    ),
                    None,
                )
                if value is not None:
                    years.append(block["year"])
                    points.append(value)

            ax.plot(
                years,
                points,
                marker="o",
                linewidth=2,
                color=colors[place],
                label=f"Place {place}",
            )

        ax.set_title(f"{division} Division")
        ax.set_xlabel("Year")
        ax.grid(axis="y", linestyle="--", alpha=0.3)

    axes[0].set_ylabel("Points")
    axes[1].legend(loc="upper right")
    fig.suptitle("Points Needed for Top 3 by Division")

    out_path = VISUALS_DIR / "placement-points-trends.png"
    fig.tight_layout()
    fig.savefig(out_path, dpi=180)
    plt.close(fig)
    return out_path


def chart_boxplot(points_by_division_place: dict[str, dict[int, list[int]]]) -> Path:
    labels, values = [], []
    for division in ["Advanced", "Novice"]:
        for place in [1, 2, 3]:
            series = points_by_division_place.get(division, {}).get(place, [])
            if series:
                labels.append(f"{division} P{place}")
                values.append(series)

    fig, ax = plt.subplots(figsize=(12, 5))
    ax.boxplot(values, tick_labels=labels, patch_artist=True)
    ax.set_title("Distribution of Points for Top 3 Finishes")
    ax.set_ylabel("Points")
    ax.grid(axis="y", linestyle="--", alpha=0.3)

    out_path = VISUALS_DIR / "placement-points-distribution.png"
    fig.tight_layout()
    fig.savefig(out_path, dpi=180)
    plt.close(fig)
    return out_path


def write_stats(
    summary: dict[str, dict[str, dict[str, float | int]]], chart_paths: list[Path]
) -> None:
    payload = {
        "summary": summary,
        "recommendedTargets": {
            division: {place: stats["median"] for place, stats in place_map.items()}
            for division, place_map in summary.items()
        },
        "charts": [str(path.relative_to(ROOT)) for path in chart_paths],
    }
    STATS_PATH.write_text(json.dumps(payload, indent=2), encoding="utf-8")


def print_table(summary: dict[str, dict[str, dict[str, float | int]]]) -> None:
    print("\nPoints Needed for Top 3 (historical stats)\n")
    for division in ["Advanced", "Novice"]:
        if division not in summary:
            continue
        print(f"{division}:")
        print("  place | median target | mean | min | max | years")
        for place in ["1", "2", "3"]:
            if place not in summary[division]:
                continue
            stats = summary[division][place]
            print(
                f"    {place:>1}   |"
                f" {stats['median']:>5}         |"
                f" {stats['mean']:>5} |"
                f" {stats['min']:>3} |"
                f" {stats['max']:>3} |"
                f" {stats['count']:>2}"
            )
        print()


def main() -> None:
    VISUALS_DIR.mkdir(parents=True, exist_ok=True)
    points_by_division_place = organize_points()
    summary = summarize(points_by_division_place)

    chart_paths = [chart_trends(), chart_boxplot(points_by_division_place)]
    write_stats(summary, chart_paths)
    print_table(summary)
    print(f"Wrote stats to {STATS_PATH}")


if __name__ == "__main__":
    main()
