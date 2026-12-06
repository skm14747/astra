#!/usr/bin/env python3
"""Per-language and per-cluster Search Console report.

Reads a GSC "Performance on Search" export folder (Pages.csv, Queries.csv,
Countries.csv, Chart.csv) and writes seo/gsc-<date>.md with clicks,
impressions, CTR and impression-weighted position per locale and per
topic cluster, compared against the baseline below.

Usage:
  npm run seo:gsc -- ~/Downloads/https___astradestiny.com_-Performance-on-Search-2026-12-06
  python3 scripts/seo/gsc-by-locale.py <export-dir> [--out seo/gsc-YYYY-MM-DD.md]

Clusters come from src/lib/seo/page-graph/clusters.ts via export-clusters.mjs,
so the report never drifts from the link graph.
"""

from __future__ import annotations

import argparse
import csv
import datetime as dt
import json
import re
import subprocess
import sys
from dataclasses import dataclass
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parents[2]

# Baseline from the 3-month export dated 2026-12-06 (Pages.csv, top 1000 rows).
# Update only when re-baselining at a plan milestone.
BASELINE_DATE = "2026-12-06"
# locale -> (clicks, impressions); regenerate with --write-baseline.
BASELINE: dict[str, tuple[int, int]] = {
    "en": (69, 4046),
    "hi": (3, 568),
    "ne": (3, 621),
    "pt": (10, 580),
    "es": (20, 688),
    "ja": (15, 195),
    "fr": (8, 211),
    "ko": (19, 231),
}


@dataclass
class Row:
    clicks: int = 0
    impressions: int = 0
    weighted_pos: float = 0.0
    pages: int = 0

    def add(self, clicks: int, impressions: int, position: float) -> None:
        self.clicks += clicks
        self.impressions += impressions
        self.weighted_pos += position * impressions
        self.pages += 1

    @property
    def ctr(self) -> float:
        return self.clicks / self.impressions if self.impressions else 0.0

    @property
    def position(self) -> float:
        return self.weighted_pos / self.impressions if self.impressions else 0.0


def load_graph() -> dict:
    out = subprocess.run(
        ["node", str(ROOT / "scripts/seo/export-clusters.mjs")],
        cwd=ROOT, check=True, capture_output=True, text=True,
    )
    return json.loads(out.stdout)


def read_csv(path: Path) -> list[dict[str, str]]:
    if not path.exists():
        return []
    with path.open(newline="", encoding="utf-8-sig") as f:
        return list(csv.DictReader(f))


def num(value: str) -> float:
    value = (value or "").strip().rstrip("%").replace(",", "")
    try:
        return float(value)
    except ValueError:
        return 0.0


def split_locale(path: str, locales: list[str]) -> tuple[str, str]:
    parts = path.split("/")
    if len(parts) > 1 and parts[1] in locales and parts[1] != "en":
        rest = "/" + "/".join(parts[2:])
        return parts[1], rest if rest.endswith("/") else rest + "/"
    return "en", path if path.endswith("/") else path + "/"


def cluster_for(path: str, clusters: dict) -> str:
    for cid, c in clusters.items():
        if path == c["hub"] or path in c["tools"] or path in c["articles"]:
            return cid
    for cid, c in clusters.items():
        if any(path.startswith(p) and path != p for p in c["programmaticPrefixes"]):
            return cid
    if path.startswith("/vedic/panchang/"):
        return "panchang-muhurta"
    return "(unclustered)"


SCRIPT_PATTERNS = [
    ("devanagari", re.compile(r"[\u0900-\u097F]")),
    ("hangul", re.compile(r"[\uAC00-\uD7AF]")),
    ("japanese", re.compile(r"[\u3040-\u30FF\u4E00-\u9FFF]")),
    ("latin-accented", re.compile(r"[áéíóúâêôãõçàèñü]", re.I)),
]


def query_script(q: str) -> str:
    for name, pat in SCRIPT_PATTERNS:
        if pat.search(q):
            return name
    return "latin"


# Day-60 Western-tools gate (see seo/western-gate.md). A language passes when its
# Western-intent queries clear both thresholds in an export covering >= 8 weeks
# after the localization deploy.
WESTERN_GATE_MIN_IMPRESSIONS = 500
WESTERN_GATE_MIN_SHARE = 0.30

VEDIC_MARKERS = re.compile(
    r"vedic|v[ée]dic|jyotish|kundl|kundal|nakshatra|naksatra|dasha|dasa|panchang|choghadiya|"
    r"rashi|lagna|navamsa|varga|shadbala|ashtakavarga|jaimini|karaka|upapada|manglik|mangal|sade ?sati|"
    r"sideral|sid[ée]r|ayanamsa|"
    r"[\u0900-\u097F]|インド占星術|シャドバラ|ジャイミニ|ナクシャトラ|베딕|인도 점성|샤드발라|자이미니|다샤|낙샤트라",
    re.I,
)

MATRIX_MARKERS = re.compile(r"matri[xz]|matrice|destiny matrix|マトリックス|매트릭스", re.I)

# Order matters: the first matching language wins (pt before es, en before fr).
WESTERN_MARKERS: dict[str, re.Pattern[str]] = {
    "pt": re.compile(r"mapa astral|signo (lunar|solar)|compatibilidade|sinastria|hor[óo]scopo (do dia|de hoje)|\bsignos\b", re.I),
    "es": re.compile(r"carta (natal|astral)|signo (lunar|solar|ascendente)|\bascendente\b|compatibilidad\b|hor[óo]scopo|signos? zodiacal", re.I),
    "en": re.compile(r"birth chart|natal chart|moon sign|rising sign|\bascendant\b|zodiac compatib|synastry|horoscope|sun sign", re.I),
    "fr": re.compile(r"th[èe]me astral|carte du ciel|signe (lunaire|solaire|astrologique)|compatibilit[ée]|synastrie|horoscope (du|de|gratuit)|zodiaque", re.I),
    "ja": re.compile(r"星座|ホロスコープ|アセンダント|相性占い|今日の占い"),
    "ko": re.compile(r"별자리|호로스코프|오늘의 운세|궁합|상승궁"),
}


def western_gate(queries: list[dict[str, str]]) -> list[str]:
    western: dict[str, Row] = {l: Row() for l in WESTERN_MARKERS}
    vedic: dict[str, Row] = {l: Row() for l in WESTERN_MARKERS}
    samples: dict[str, list[tuple[str, int]]] = {l: [] for l in WESTERN_MARKERS}
    for q in queries:
        text = q.get("Top queries") or q.get("Query") or ""
        c, i, p = int(num(q["Clicks"])), int(num(q["Impressions"])), num(q["Position"])
        if MATRIX_MARKERS.search(text):
            continue
        for lang, pat in WESTERN_MARKERS.items():
            if not pat.search(text):
                continue
            if VEDIC_MARKERS.search(text):
                vedic[lang].add(c, i, p)
            else:
                western[lang].add(c, i, p)
                samples[lang].append((text, i))
            break
    lines = [
        "| Language | Western-intent impressions | Clicks | Avg position | Share of astrology-term impressions | Verdict | Top Western queries |",
        "|---|---:|---:|---:|---:|---|---|",
    ]
    for lang in WESTERN_MARKERS:
        w, v = western[lang], vedic[lang]
        total = w.impressions + v.impressions
        share = w.impressions / total if total else 0.0
        verdict = "APPROVE" if w.impressions >= WESTERN_GATE_MIN_IMPRESSIONS and share >= WESTERN_GATE_MIN_SHARE else "HOLD"
        top = ", ".join(f"{t} ({n})" for t, n in sorted(samples[lang], key=lambda x: -x[1])[:4]) or "—"
        lines.append(f"| {lang} | {w.impressions} | {w.clicks} | {w.position:.1f} | {pct(share)} | {verdict} | {top} |")
    return lines


def pct(x: float) -> str:
    return f"{x * 100:.2f}%"


def table(rows: list[tuple[str, Row]], label: str, baseline: dict[str, tuple[int, int]] | None = None) -> list[str]:
    head = f"| {label} | Pages | Clicks | Impressions | CTR | Avg position |"
    sep = "|---|---:|---:|---:|---:|---:|"
    if baseline is not None:
        head += " Δ clicks vs baseline | Δ impressions vs baseline |"
        sep += "---:|---:|"
    lines = [head, sep]
    for key, r in rows:
        line = f"| {key} | {r.pages} | {r.clicks} | {r.impressions} | {pct(r.ctr)} | {r.position:.1f} |"
        if baseline is not None:
            b = baseline.get(key)
            line += f" {r.clicks - b[0]:+d} | {r.impressions - b[1]:+d} |" if b else " n/a | n/a |"
        lines.append(line)
    return lines


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("export_dir", type=Path)
    ap.add_argument("--out", type=Path)
    ap.add_argument("--write-baseline", action="store_true", help="Print a BASELINE dict for this export and exit")
    args = ap.parse_args()

    export = args.export_dir.expanduser()
    pages = read_csv(export / "Pages.csv")
    if not pages:
        print(f"No Pages.csv in {export}", file=sys.stderr)
        return 1

    graph = load_graph()
    locales: list[str] = graph["locales"]
    clusters: dict = graph["clusters"]

    by_locale: dict[str, Row] = {l: Row() for l in locales}
    by_cluster: dict[str, Row] = {}
    by_locale_cluster: dict[tuple[str, str], Row] = {}
    locale_pages: list[tuple[str, str, int, int, float, float]] = []

    for row in pages:
        url = row.get("Top pages") or row.get("Page") or ""
        path = urlparse(url).path or "/"
        clicks, impressions, position = int(num(row["Clicks"])), int(num(row["Impressions"])), num(row["Position"])
        locale, bare = split_locale(path, locales)
        cluster = cluster_for(bare, clusters)
        by_locale[locale].add(clicks, impressions, position)
        by_cluster.setdefault(cluster, Row()).add(clicks, impressions, position)
        by_locale_cluster.setdefault((locale, cluster), Row()).add(clicks, impressions, position)
        if locale != "en":
            locale_pages.append((locale, path, clicks, impressions, num(row["CTR"]) / 100, position))

    if args.write_baseline:
        print("BASELINE: dict[str, tuple[int, int]] = {")
        for l, r in by_locale.items():
            print(f'    "{l}": ({r.clicks}, {r.impressions}),')
        print("}")
        return 0

    queries = read_csv(export / "Queries.csv")
    by_script: dict[str, Row] = {}
    for q in queries:
        text = q.get("Top queries") or q.get("Query") or ""
        by_script.setdefault(query_script(text), Row()).add(int(num(q["Clicks"])), int(num(q["Impressions"])), num(q["Position"]))

    countries = read_csv(export / "Countries.csv")
    countries.sort(key=lambda c: -num(c["Impressions"]))

    chart = read_csv(export / "Chart.csv")
    span = f"{chart[0]['Date']} → {chart[-1]['Date']}" if chart else "unknown"

    date = dt.date.today().isoformat()
    out = args.out or ROOT / f"seo/gsc-{date}.md"
    lines = [
        f"# Search Console by locale — {date}",
        "",
        f"Source: `{export}` ({span}, {len(pages)} page rows, {len(queries)} query rows).",
        f"Baseline: {BASELINE_DATE} export." if BASELINE else "Baseline: not set (run with --write-baseline to capture one).",
        "",
        "## Per locale",
        "",
        *table([(l, r) for l, r in by_locale.items()], "Locale", BASELINE or None),
        "",
        "## Per cluster (all locales)",
        "",
        *table(sorted(by_cluster.items(), key=lambda kv: -kv[1].impressions), "Cluster"),
        "",
        "## Locale × cluster (non-English, impressions > 0)",
        "",
        *table(
            sorted(((f"{l} / {c}", r) for (l, c), r in by_locale_cluster.items() if l != "en" and r.impressions),
                   key=lambda kv: -kv[1].impressions),
            "Locale / cluster",
        ),
        "",
        "## Non-English pages by clicks",
        "",
        "| Locale | Page | Clicks | Impressions | CTR | Position |",
        "|---|---|---:|---:|---:|---:|",
        *[f"| {l} | `{p}` | {c} | {i} | {pct(ctr)} | {pos:.1f} |"
          for l, p, c, i, ctr, pos in sorted(locale_pages, key=lambda t: (-t[2], -t[3]))[:40]],
        "",
        "## Queries by script (proxy for query language)",
        "",
        *table(sorted(by_script.items(), key=lambda kv: -kv[1].impressions), "Script"),
        "",
        "## Top countries",
        "",
        "| Country | Clicks | Impressions | CTR | Position |",
        "|---|---:|---:|---:|---:|",
        *[f"| {c['Country']} | {c['Clicks']} | {c['Impressions']} | {c['CTR']} | {c['Position']} |" for c in countries[:15]],
        "",
        "## High-impression, low-CTR pages (title rewrite candidates)",
        "",
        "| Page | Impressions | CTR | Position |",
        "|---|---:|---:|---:|",
    ]
    candidates = [
        r for r in pages
        if num(r["Impressions"]) >= 50 and num(r["CTR"]) < 2 and num(r["Position"]) <= 30
    ]
    candidates.sort(key=lambda r: -num(r["Impressions"]))
    lines += [f"| `{urlparse(r.get('Top pages', '')).path}` | {r['Impressions']} | {r['CTR']} | {r['Position']} |" for r in candidates[:25]]
    lines.append("")

    lines += [
        "## Western-tools gate (day-60 decision)",
        "",
        f"APPROVE needs ≥ {WESTERN_GATE_MIN_IMPRESSIONS} Western-intent impressions and ≥ {pct(WESTERN_GATE_MIN_SHARE)} of that "
        "language's astrology-term impressions. Queries that also contain a Vedic marker count as Vedic. "
        "Only decide on an export covering at least 8 weeks after the localization deploy.",
        "",
        *western_gate(queries),
        "",
    ]

    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text("\n".join(lines), encoding="utf-8")
    print(f"Wrote {out}")
    for l, r in by_locale.items():
        print(f"  {l}: clicks={r.clicks} impressions={r.impressions} ctr={pct(r.ctr)} pos={r.position:.1f}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
