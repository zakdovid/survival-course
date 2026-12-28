#!/usr/bin/env python3
"""Turn a Daily Tech Brief page into News tab stories, keeping the email's structure and words.

  python3 tools/brief-to-feed.py brief.html 2026-12-28 '[["2.8x", "18 fixes make a Mac last longer on Linux"], ...]'

The last argument gives each deep story, in order, its big number and a short headline for the card.
Adds the day to feed-tech.js (replacing it if it is already there) and keeps the newest 14 days.
Needs beautifulsoup4.
"""
import html, json, re, sys
from pathlib import Path
from bs4 import BeautifulSoup, NavigableString

OUT = Path(__file__).resolve().parent.parent / "feed-tech.js"
KEEP_DAYS = 14
HEAD = "// Daily tech briefing for the News tab. Written by tools/brief-to-feed.py; don't edit by hand.\nwindow.FEED_TECH = "


def rich(el):
    """Inner HTML with only bold, italic, code and web links kept; everything else becomes plain text."""
    out = []
    for n in el.children:
        if isinstance(n, NavigableString):
            out.append(html.escape(str(n), quote=False))
        elif n.name in ("strong", "b", "em", "code"):
            out.append(f"<{n.name}>{rich(n)}</{n.name}>")
        elif n.name == "a" and re.match(r"https?://", n.get("href", "")):
            out.append(f'<a href="{html.escape(n["href"])}" target="_blank" rel="noopener">{rich(n)}</a>')
        else:
            out.append(rich(n))
    return re.sub(r"\s+", " ", "".join(out))


def text(el):
    return re.sub(r"\s+", " ", el.get_text()).strip()


def link(a):
    if not re.match(r"https?://", a.get("href", "")):
        sys.exit(f"Not a web link: {a}")
    return a["href"]


def story(art, date, big, short):
    sections = []
    for el in art.find_all(recursive=False):
        cls = el.get("class") or []
        if el.name == "h3":
            sections.append({"t": text(el)})
        elif not sections:
            continue
        elif el.name == "ol":
            sections[-1]["steps"] = [[text(li.select_one(".term")), rich(li.find("p"))] for li in el.find_all("li", recursive=False)]
        elif "stats" in cls:
            sections[-1]["stats"] = [[text(s.b), rich(s.span)] for s in el.select(".stat")]
        elif el.name == "ul":
            sections[-1]["list"] = [rich(li) for li in el.find_all("li", recursive=False)]
        elif el.name == "p":
            sections[-1].setdefault("p", []).append(rich(el))
    one = rich(art.select_one(".oneliner"))
    one = re.sub(r"\s*About \d+ minutes: [^.]*\.", "", one)  # that estimate is for the email, not this screen
    tag = (text(art.select_one(".kicker")).split("·") + [""])[1].strip()  # "Story 1 · AI · Model release" -> "AI"
    return {"id": art["data-story"], "c": "tech", "tag": tag, "d": date, "big": big, "h": short, "full": text(art.h2), "one": one.strip(),
            "sections": sections, "terms": [text(x) for x in art.select(".glossary span")],
            "s": [[text(x.a), link(x.a), text(x.select_one(".note")) if x.select_one(".note") else ""] for x in art.select(".source")]}


def quick(li):
    a = li.find_all("a")[-1]
    url = link(a)
    a.extract()
    tag, head = text(li.select_one(".tag")), rich(li.b)
    li.select_one(".tag").extract()
    li.b.extract()
    body = rich(li).strip().lstrip(":").strip()
    return [tag, head, body[:1].upper() + body[1:], url]


def main():
    if len(sys.argv) != 4 or not re.fullmatch(r"\d{4}-\d\d-\d\d", sys.argv[2]):
        sys.exit(__doc__)
    page, date, cards = Path(sys.argv[1]).read_text(encoding="utf-8"), sys.argv[2], json.loads(sys.argv[3])
    soup = BeautifulSoup(page, "html.parser")
    arts = soup.select("article[data-story]")
    if not arts or len(arts) != len(cards):
        sys.exit(f"The page has {len(arts)} deep stories but {len(cards)} card texts were given.")
    day = {"d": date, "stories": [story(a, date, *c) for a, c in zip(arts, cards)],
           "quick": [quick(li) for li in soup.select("#also li")]}
    days = json.loads(OUT.read_text(encoding="utf-8").split("window.FEED_TECH = ", 1)[1].rstrip().rstrip(";")) if OUT.exists() else []
    days = sorted([d for d in days if d["d"] != date] + [day], key=lambda d: d["d"], reverse=True)[:KEEP_DAYS]
    OUT.write_text(HEAD + json.dumps(days, ensure_ascii=False, indent=1) + ";\n", encoding="utf-8")
    print(f"{date}: {len(day['stories'])} stories, {len(day['quick'])} headlines; {len(days)} days in the feed")


if __name__ == "__main__":
    main()
