"""Build public period summaries from a local 历史记录 CSV export.

Run from the dev root: python3 scripts/running_history.py /private/path/history.csv
Keep the input outside the site. Only period totals and weighted paces are exported.
"""

import argparse
import csv
import json
from collections import defaultdict
from datetime import date, timedelta
from decimal import Decimal, ROUND_HALF_UP
from pathlib import Path

COLUMNS = ("日期", "开始时间", "距离km", "移动时长")
MIN_DISTANCE_KM = Decimal("0.1")
MIN_SECONDS_PER_KM = 3 * 60
MAX_SECONDS_PER_KM = 15 * 60
TARGET = Path("miscellaneous/half-marathon-training/training-data.js")


def seconds(text):
    parts = text.removesuffix("s").split(":")
    if not 1 <= len(parts) <= 3 or any(not part.isdigit() for part in parts):
        raise ValueError(f"Invalid moving time: {text}")
    duration = 0
    for index, part in enumerate(parts):
        if index and int(part) >= 60:
            raise ValueError(f"Invalid moving time: {text}")
        duration = duration * 60 + int(part)
    return duration


def read_runs(path):
    seen = set()
    with path.open(encoding="utf-8-sig", newline="") as stream:
        reader = csv.reader(stream)
        header = next((row for row in reader if set(COLUMNS).issubset(row)), None)
        if not header:
            raise ValueError("Missing columns: " + ", ".join(COLUMNS))
        indices = [header.index(column) for column in COLUMNS]
        for row in reader:
            if not any(row):
                continue
            day, start, distance, moving = (row[index].strip() for index in indices)
            kilometers = Decimal(distance)
            duration = seconds(moving)
            if not start or kilometers < 0:
                raise ValueError(f"Invalid activity at row {reader.line_num}")
            if kilometers < MIN_DISTANCE_KM:
                continue
            if not MIN_SECONDS_PER_KM <= duration / kilometers <= MAX_SECONDS_PER_KM:
                continue
            record = (date.fromisoformat(day), start, kilometers, duration)
            if record in seen:
                continue
            seen.add(record)
            yield record


def summarize(runs, weekly):
    totals = defaultdict(lambda: [Decimal(0), 0])
    for day, _, distance, duration in runs:
        start = day - timedelta(days=day.weekday()) if weekly else day.replace(day=1)
        totals[start][0] += distance
        totals[start][1] += duration

    start = min(totals)
    last = max(totals)
    while start <= last:
        distance, duration = totals[start]
        pace = int((duration / distance).to_integral_value(rounding=ROUND_HALF_UP)) if distance else None
        yield [start.isoformat(), float(distance), pace]
        if weekly:
            start += timedelta(days=7)
        else:
            start = (start + timedelta(days=32)).replace(day=1)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("csv", type=Path)
    parser.add_argument("--out", type=Path, default=TARGET)
    options = parser.parse_args()
    runs = sorted(read_runs(options.csv))
    if not runs:
        raise ValueError("No runs found")
    lines = [
        "export const training = {",
        f'  from: "{runs[0][0]}", through: "{runs[-1][0]}",',
        f'  count: {len(runs)}, distance: {sum(row[2] for row in runs)},',
    ]
    for interval in ("week", "month"):
        lines.append(f"  {interval}: [")
        for row in summarize(runs, interval == "week"):
            lines.append(f"    {json.dumps(row)},")
        lines.append("  ],")
    options.out.write_text("\n".join(lines) + "\n};\n", encoding="utf-8")


if __name__ == "__main__":
    main()
