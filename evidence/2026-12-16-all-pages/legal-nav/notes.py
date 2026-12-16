# Writes build-notes.md: unified diffs (lines only) of current vs draft4 for the four pages, plus this build's own
# diff (draft4 before the build, kept in shots/legal-nav/draft4-before-build, vs draft4 now), and the rows not built.
import difflib, json, sys
from pathlib import Path
sys.stdout.reconfigure(encoding='utf-8')
HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
M = ROOT / 'shots' / 'site-mock'
PRE = ROOT / 'shots' / 'legal-nav' / 'draft4-before-build'
PAGES = ['privacy', 'sitepolicy', 'terms', 'sitemap']
rows = json.loads((HERE / 'rows.json').read_text(encoding='utf-8'))
lines = lambda f: f.read_text(encoding='utf-8').replace('\r\n', '\n').split('\n')

def diff(a, b, an, bn):
    return '\n'.join(difflib.unified_diff(lines(a), lines(b), an, bn, n=1, lineterm=''))

out = ['# Legal and navigation pages: build notes (draft4, 2026-12-16)', '',
       'Built by `build.py` (this folder) into `shots/site-mock/draft4`: privacy.html, sitepolicy.html, terms.html, '
       'sitemap.html only. The site (`sanpou-site-v2`) was not touched.', '']
built = [r['id'] for r in rows if r.get('built')]
out += [f'**Rows built: {len(built)} of {len(rows)}.** Every built row\'s anchor occurred exactly once in draft4; '
        'no layout row changes a visible character (checked by build.py). The four pages after the build are identical '
        '(line endings aside) to the verifier\'s scratch copy `shots/site-mock/legal-verify`.', '',
        '## Rows not built', '']
for r in rows:
    if not r.get('built'):
        out.append(f"- **{r['id']}** ({r['page']}): {r.get('build_note', '')}")
out += ['', '## Checks', '',
        '- `node shots/copy/wraps.mjs draft4 evidence/2026-12-16-all-pages/legal-nav/wraps-input.json` (every changed text, '
        'plus the sitemap cards whose group lead was removed): output in `wraps-draft4.txt`. 390 and 1440 px, all four pages: '
        'overflow 0 px, console errors 0, no line splits a word, no line starts with a particle, no line of 1 to 3 '
        'characters left alone.',
        '- `python links.py`: 345 internal links and in-page anchors on the four pages, 0 broken (61 external links not fetched). '
        'The new `privacy.html#desk`, `contact.html#tel` and `contact.html#form` resolve.',
        '- The privacy body between the verbatim:privacy markers: the visible text of all 140 blocks is identical before and '
        'after the build (only spans, wbr and `id="desk"` were added), so the site\'s `check_verbatim.py` gate still holds.',
        '- Screenshots: `before/` (draft4 before the build) and `after/*-draft4-*` (after). The `after/*-legal-try-*` shots are the '
        'reviewer\'s trial copy from before the verifier\'s revisions.', '',
        '## Follow-ups carried from the review (not done here: outside these four pages)', '',
        '- If sitepolicy-16 ships, drop 「仕様（RFC 9116）」 from COPY-STYLE §2.',
        '- CLIENT-QUESTIONS B-4\'s 制作メモ still points at one 「営業時間・休業日」 row on terms.html; it is now two rows (terms-03). '
        'Show the company the two-row form under B-2/B-4.',
        '- privacy-07 is a question to add to A-3 7 (needs_company_ok).',
        '- The privacy body came from `check_verbatim.py --emit-privacy`: if regenerated, re-apply `id="desk"` and the nw spans.',
        '- CSS (shared, not touched): ledger tables on phones could stack th above td (review.md, "CSS needs").', '']
out += ['## This build only: draft4 before vs after', '']
for p in PAGES:
    out += [f'### {p}.html', '', '```diff', diff(PRE / f'{p}.html', M / 'draft4' / f'{p}.html',
                                                  f'draft4-before/{p}.html', f'draft4/{p}.html'), '```', '']
out += ['## current vs draft4 (everything that differs from the untouched copy)', '',
        'This includes the earlier draft 3 changes that draft4 already carried (shared header, footer, FAQ links), '
        'not only this build.', '']
for p in PAGES:
    out += [f'### {p}.html', '', '```diff', diff(M / 'current' / f'{p}.html', M / 'draft4' / f'{p}.html',
                                                  f'current/{p}.html', f'draft4/{p}.html'), '```', '']
(HERE / 'build-notes.md').write_text('\n'.join(out), encoding='utf-8')
print('build-notes.md', sum(len(x) for x in out), 'chars')
