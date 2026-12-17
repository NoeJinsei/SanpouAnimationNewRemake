# Builder X: the site.css entries of confirmed.json, applied to draft7 (run once on draft7's site.css).
# Each replacement asserts its anchor occurs exactly once, so a second run fails instead of doubling rules.
import pathlib, sys

CSS = pathlib.Path(__file__).resolve().parents[2] / "shots/site-mock/draft7/assets/css/site.css"
raw = CSS.read_bytes()
crlf = b"\r\n" in raw
s = raw.decode("utf-8").replace("\r\n", "\n")

def rep(old, new, tag):
    global s
    n = s.count(old)
    if n != 1:
        sys.exit(f"{tag}: anchor found {n} times")
    s = s.replace(old, new)
    print("applied", tag)

# home-hero-06-css (45-home, next to the 選ばれる理由 rule)
rep(".page-home :is(#reasons, #service) .more-row + .more-row { margin-top: 12px; }\n",
    ".page-home :is(#reasons, #service) .more-row + .more-row { margin-top: 12px; }\n"
    "/* the 選ばれる理由 button comes after the four POINT cards (layout review 2026-12-17, home-hero-06) */\n"
    ".page-home #reasons .points { grid-column: 5 / span 8; }\n"
    ".page-home #reasons .split > .more-row { grid-column: 5 / span 8; margin-top: 0; }\n"
    "@media (max-width: 1023.98px) { .page-home #reasons .points, .page-home #reasons .split > .more-row { grid-column: 1 / -1; } }\n",
    "home-hero-06-css")

# home-hero-02 + home-hero-05 (one rule, replaced whole) and home-hero-04 (recruit picture on the right on PC)
rep("/* tablets and phones: the split stacks, and the heading with its text comes before the map / picture */\n"
    "@media (max-width: 1023.98px) { .home-net > .home-net-body, .home-recruit > :last-child { order: -1; } }\n",
    "/* PC: the recruit picture stands on the right, so the home page's pictures alternate sides (home-hero-04) */\n"
    "@media (min-width: 1024px) {\n"
    "  .home-recruit.split-6-6 > figure { grid-column: 7 / span 6; grid-row: 1; }\n"
    "  .home-recruit.split-6-6 > div { grid-column: 1 / span 6; grid-row: 1; }\n"
    "}\n"
    "/* tablets and phones: heading, then the map, then the text, then the button (home-hero-02); the recruit\n"
    "   picture keeps its DOM place, first, so the section ends on its buttons (home-hero-05) */\n"
    "@media (max-width: 1023.98px) {\n"
    "  .home-net { row-gap: 24px; }\n"
    "  .home-net > .home-net-body { display: contents; }\n"
    "  .home-net > .home-net-body > * { grid-column: 1 / -1; }\n"
    "  .home-net .sec-head { order: -3; }\n"
    "  .home-net .covmap-fig { order: -2; }\n"
    "  .home-net .more-row { order: 1; margin-top: 0; }\n"
    "}\n",
    "home-hero-02/05/04")

# service-10-css (60-company, next to the .co-map rules)
rep(".co-map-credit { display: block; margin-top: 2px; font-size: 13px; color: var(--ink-3); }\n",
    ".co-map-credit { display: block; margin-top: 2px; font-size: 13px; color: var(--ink-3); }\n"
    "/* the three-base map sits under 拠点一覧, centred, on the band colour of #bases (service-10) */\n"
    ".page-company #bases .co-map { max-width: 720px; margin: 0 auto 40px; }\n"
    ".page-company #bases .co-map-well { background: var(--paper); }\n",
    "service-10-css")

# rest-05 (62-legal): privacy's long sections keep their heading in view
rep("/* every legal section is a .split-4-8 with the plain .sec-head as its left column and the text on the right\n"
    "   (SPEC §5.1: legal and utility pages carry no pictures) */\n",
    "/* every legal section is a .split-4-8 with the plain .sec-head as its left column and the text on the right\n"
    "   (SPEC §5.1: legal and utility pages carry no pictures) */\n"
    "/* the heading stays in view beside a long text column (privacy #handling is four screens; rest-05) */\n"
    "@media (min-width: 1024px) and (min-height: 760px) { .lg-sec .split-4-8 > .sec-head { position: sticky; top: calc(var(--hd-h-compact) + 32px); } }\n",
    "rest-05")

# rest-03 (62-legal, end of the block): a shorter sitemap
SITEMAP = (
    "\n/* sitemap: groups as full-width rows of three cards on PC, tighter sections on phones (rest-03) */\n"
    "@media (min-width: 1100px) {\n"
    "  .page-sitemap main .section:not(.sm-home) { padding-block: 56px; }\n"
    "  .page-sitemap main .section > .split-4-8 { display: block; }\n"
    "  .page-sitemap main .section > .split-4-8 > .sec-head { margin-bottom: 24px; }\n"
    "  .page-sitemap main .section > .split-4-8 > .sec-head h2 { font-size: 28px; }\n"
    "  .page-sitemap .lg-sm-pages { grid-template-columns: repeat(3, minmax(0, 1fr)); }\n"
    "  .page-sitemap .lg-sm-page.is-wide { grid-column: auto; }\n"
    "  .page-sitemap .sm-home .lg-sm-pages { grid-template-columns: 1fr; }\n"
    "  .page-sitemap .sm-home .lg-sm-page.is-wide { grid-column: 1 / -1; }\n"
    "}\n"
    "@media (max-width: 767.98px) {\n"
    "  .page-sitemap main .section:not(.sm-home) { padding-block: 40px; }\n"
    "  .page-sitemap .lg-sm-sub { grid-template-columns: repeat(2, minmax(0, 1fr)); }\n"
    "}\n"
)
rep("\n/* ==== css-src/65-recruit.css ==== */", SITEMAP + "\n/* ==== css-src/65-recruit.css ==== */", "rest-03")

out = s.replace("\n", "\r\n") if crlf else s
CSS.write_bytes(out.encode("utf-8"))
print("written", CSS, "crlf" if crlf else "lf")
