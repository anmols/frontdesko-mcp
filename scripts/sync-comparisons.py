#!/usr/bin/env python3
"""Rewrite the comparison rows in src/data/competitors.ts from the live site pages.

The tables on https://frontdesko.app/frontdesko-vs-<competitor> are the source of
truth. Run this after they change:  python3 scripts/sync-comparisons.py
"""
import html
import json
import re
import urllib.request
from pathlib import Path

TARGET = Path(__file__).resolve().parent.parent / "src/data/competitors.ts"
IDS = ["cloudbeds", "ezee", "hotelogix", "little-hotelier", "mews"]


def cells(row: str) -> list[str]:
    found = re.findall(r"<t[hd].*?</t[hd]>", row, re.S)
    return [html.unescape(re.sub(r"\s+", " ", re.sub(r"<[^>]+>", "", c))).strip() for c in found]


def rows(competitor: str) -> list[list[str]]:
    req = urllib.request.Request(
        f"https://frontdesko.app/frontdesko-vs-{competitor}",
        headers={"User-Agent": "frontdesko-mcp-sync"},
    )
    page = urllib.request.urlopen(req, timeout=30).read().decode()
    for table in re.findall(r"<table.*?</table>", page, re.S):
        parsed = [cells(r) for r in re.findall(r"<tr.*?</tr>", table, re.S)]
        if parsed and parsed[0][0] == "Feature":
            return [r for r in parsed[1:] if len(r) == 3]
    raise SystemExit(f"{competitor}: comparison table not found")


source = TARGET.read_text()
for cid in IDS:
    body = "".join(
        "      { feature: %s, frontdesko: %s, competitor: %s },\n"
        % tuple(json.dumps(c, ensure_ascii=False) for c in r)
        for r in rows(cid)
    )
    pattern = re.compile(r'(  "%s": \{.*?rows: \[\n).*?(    \]\n)' % re.escape(cid), re.S)
    source, n = pattern.subn(lambda m: m.group(1) + body + m.group(2), source, count=1)
    if n != 1:
        raise SystemExit(f"{cid}: block not found in {TARGET.name}")
    print(f"{cid}: {body.count('feature:')} rows")
TARGET.write_text(source)
