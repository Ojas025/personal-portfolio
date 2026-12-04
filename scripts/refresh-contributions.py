"""Refresh a fixed-start GitHub calendar and its two SVG palettes."""

import json
import os
from datetime import date, timedelta
from pathlib import Path
from urllib.request import Request, urlopen
from xml.etree import ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "src/content/contribution-calendar.json"
FIRST = date(2025, 11, 30)
LEVELS = {"NONE": 0, "FIRST_QUARTILE": 1, "SECOND_QUARTILE": 2, "THIRD_QUARTILE": 3, "FOURTH_QUARTILE": 4}
PALETTES = {
    "github-contributions.svg": ("#eeeeee", "#d8a9ff", "#be8fff", "#8b5cf6", "#6f4ac5"),
    "github-contributions-green.svg": ("#eeeeee", "#c6e48b", "#7bc96f", "#239a3b", "#196127"),
}


def fetch_days(token: str, today: date) -> dict[str, int]:
    days = {}
    for year in range(FIRST.year, today.year + 1):
        start = max(FIRST, date(year, 1, 1))
        end = min(today, date(year, 12, 31))
        query = {
            "query": "query($from:DateTime!,$to:DateTime!){user(login:\"Ojas025\"){contributionsCollection(from:$from,to:$to){contributionCalendar{weeks{contributionDays{date contributionLevel}}}}}}",
            "variables": {"from": f"{start}T00:00:00Z", "to": f"{end}T23:59:59Z"},
        }
        request = Request(
            "https://api.github.com/graphql",
            data=json.dumps(query).encode(),
            headers={"Authorization": f"Bearer {token}", "Content-Type": "application/json", "User-Agent": "portfolio-contribution-timeline"},
        )
        with urlopen(request, timeout=30) as response:
            result = json.load(response)
        if result.get("errors") or not result.get("data", {}).get("user"):
            raise ValueError(f"GitHub calendar query failed: {result.get('errors')}")
        for week in result["data"]["user"]["contributionsCollection"]["contributionCalendar"]["weeks"]:
            for day in week["contributionDays"]:
                if str(start) <= day["date"] <= str(end):
                    days[day["date"]] = LEVELS[day["contributionLevel"]]
    return days


def calendar_svg(scores: list[int], palette: tuple[str, ...]) -> bytes:
    weeks = (len(scores) + 6) // 7
    width = 27 + 12 * weeks
    namespace = "http://www.w3.org/2000/svg"
    ET.register_namespace("", namespace)
    root = ET.Element(f"{{{namespace}}}svg", {"version": "1.1", "width": str(width), "height": "104", "viewBox": f"0 0 {width} 104"})
    for label, row in (("Mon", 1), ("Wed", 3), ("Fri", 5)):
        ET.SubElement(root, f"{{{namespace}}}text", {"x": "0", "y": str(28 + row * 12), "fill": "#767676", "font-size": "9"}).text = label
    previous_month = None
    for index, score in enumerate(scores):
        current = FIRST + timedelta(days=index)
        month = (current.year, current.month)
        if current.day <= 7 and month != previous_month and current >= date(2025, 12, 1):
            ET.SubElement(root, f"{{{namespace}}}text", {"x": str(27 + (index // 7) * 12), "y": "10", "fill": "#767676", "font-size": "9"}).text = current.strftime("%b")
            previous_month = month
        ET.SubElement(root, f"{{{namespace}}}rect", {
            "x": str(27 + (index // 7) * 12), "y": str(20 + (index % 7) * 12),
            "width": "10", "height": "10", "fill": palette[score],
            "data-date": str(current), "data-score": str(score),
        })
    return ET.tostring(root, encoding="utf-8", xml_declaration=True)


def main() -> None:
    token = os.getenv("GITHUB_TOKEN")
    if token:
        today = date.today()
        days = fetch_days(token, today)
        expected = (today - FIRST).days + 1
        if len(days) != expected:
            raise ValueError(f"Incomplete GitHub calendar: {len(days)} of {expected} days")
        scores = [days[str(FIRST + timedelta(days=i))] for i in range(expected)]
        DATA.write_text(json.dumps({"firstSunday": str(FIRST), "through": str(today), "scores": scores}, separators=(",", ":")) + "\n")
    else:
        saved = json.loads(DATA.read_text())
        if saved["firstSunday"] != str(FIRST):
            raise ValueError("Unexpected calendar start")
        scores = saved["scores"]
        if len(scores) != (date.fromisoformat(saved["through"]) - FIRST).days + 1:
            raise ValueError("Incomplete saved calendar")
    if not scores or any(score not in range(5) for score in scores):
        raise ValueError("Invalid contribution levels")
    for filename, palette in PALETTES.items():
        (ROOT / "public" / filename).write_bytes(calendar_svg(scores, palette))


if __name__ == "__main__":
    main()
