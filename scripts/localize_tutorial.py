#!/usr/bin/env python3
"""Add bilingual navigation, search and chapter text to the copied tutorial."""

import argparse
import json
from pathlib import Path


SCRIPTS = Path(__file__).resolve().parent
START = "/* BEGIN generated tutorial translations */\n"
END = "/* END generated tutorial translations */\n"


def read_json(path):
    return json.loads(path.read_text(encoding="utf-8"))


def inline(data):
    return json.dumps(data, ensure_ascii=False, separators=(",", ":"))


def localize_redirects(docs):
    # Older numbered chapters map some anchors to new IDs. Keep the chosen
    # language and any other query parameters in front of the final fragment.
    old = "next=map[old]||fallback;location.replace(target+"
    new = "next=map[old]||old||fallback;location.replace(target+location.search+"
    for page in docs.glob("*/[0-9]*-*.html"):
        html = page.read_text(encoding="utf-8")
        if 'http-equiv="refresh"' not in html or new in html:
            continue
        if html.count(old) != 1:
            raise ValueError(f"Unexpected tutorial redirect: {page}")
        page.write_text(html.replace(old, new), encoding="utf-8")


def localize(public):
    assets = public / "blogs/ai-architecture-system/docs/assets"
    site = assets / "site.js"
    original = site.read_text(encoding="utf-8")
    script = original.split(END, 1)[-1]
    ui = read_json(SCRIPTS / "tutorial_ui_zh.json")
    chapters = {}
    for path in sorted((SCRIPTS / "tutorial-zh").glob("*.json")):
        chapter = read_json(path)
        for english, chinese in chapter.items():
            if english.count("@") != chinese.count("@"):
                raise ValueError(f"Unmatched markup in {path.name}: {english[:50]}")
        chapters[path.stem] = chapter

    # Fail explicitly on upstream changes to the search code or outline.
    for row in read_json(assets / "search.json"):
        if row["t"] not in ui or row["m"] not in ui:
            raise ValueError(f"Missing tutorial heading: {row['t']}")
        if row["k"] == "section" and Path(row["u"].split("#")[0]).stem not in chapters:
            raise ValueError(f"Missing tutorial translation: {row['u']}")

    replacements = (
        ("entries = data;", "entries = tutorial.searchIndex(data);"),
        ("e.t.toLowerCase().indexOf(needle)", "e.keywords.indexOf(needle)"),
        ('(entries ? "No matching topic." : "Loading index…")',
         'tutorial.translate(entries ? "No matching topic." : "Loading index…")'),
    )
    for old, new in replacements:
        if new not in script:
            if script.count(old) != 1:
                raise ValueError(f"Unexpected search script, missing {old!r}")
            script = script.replace(old, new)

    runtime = (SCRIPTS / "tutorial_language.js").read_text(encoding="utf-8")
    runtime = runtime.replace("/* UI_DICTIONARY */ {}", inline(ui))
    runtime = runtime.replace("/* CHAPTER_DICTIONARIES */ {}", inline(chapters))
    output = START + runtime + END + script
    if output != original:
        site.write_text(output, encoding="utf-8")
    localize_redirects(assets.parent)
    print(f"Localized tutorial navigation, search and {len(chapters)} chapters")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("public", type=Path, help="Generated public directory")
    localize(parser.parse_args().public)
