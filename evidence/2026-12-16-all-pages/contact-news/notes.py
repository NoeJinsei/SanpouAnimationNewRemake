# Writes build-notes.md: what was built, the checks, and a unified diff (lines) of current vs draft4 per page touched.
import json, difflib, io, sys
from pathlib import Path
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')
HERE = Path(__file__).resolve().parent
MOCK = HERE.parents[2] / 'shots' / 'site-mock'
rows = json.loads((HERE / 'rows.json').read_text(encoding='utf-8'))
PAGES = ['contact', 'news-20260401', 'news-20260515', 'news-20260620', '404']

out = []
w = out.append
w('# Contact, news and 404: build notes (draft 4, 2026-12-16)\n')
w('Built by `build.py` (idempotent: a second run reports `already` for every row) into `shots/site-mock/draft4`.')
w('Only contact.html, news-20260401.html, news-20260515.html, news-20260620.html and 404.html were changed.')
w('news.html had no accepted row (news-01 and news-02 were rejected), so it is untouched by this build.\n')
w('## Rows\n')
w('| row | page | status | built | company OK needed |')
w('|---|---|---|---|---|')
for r in rows:
    w(f"| {r['id']} | {r['page']} | {r['status']} | {'yes' if r.get('built') else 'no'} | {'yes' if r.get('needs_company_ok') else ''} |")
w('')
w('Every row marked accepted or revised was built (10 of 10). The rows not built are the ones the review rejected')
w('(contact-01, contact-06, news-01, news-02, news-20260401-02, news-20260620-01); nothing accepted was left out.\n')
w('## Notes for the integration task\n')
w('- **contact-04 and contact-05 live in a shared partial on the real site** (`partials/form-contact.html`, synced into')
w('  `contact.html`). The mock has no partial step, so only `contact.html` was edited here; when this goes to the site,')
w('  change the partial and `docs/FORMS.md` §3 (which prints 「着地（お届け先）」). `private/form/app.php` prints only')
w('  「着地」, so the mail and the confirmation table need nothing. The B-9 question in `CLIENT-QUESTIONS-ja.md` quotes')
w('  the old 案9 wording and should be updated with it.')
w('- **The pager rows (news-20260401-03, news-20260515-01, news-20260620-02)** replace `<nav class="ns-pager">` with a')
w('  `<div class="ns-pager">` holding only the back button. Make the same change in `templates/news-detail.html` in the')
w('  same commit. The CSS for `.ns-pager-list` is now unused on these pages; it was left in place (shared CSS).')
w('- **contact-03 and contact-07 change the company\'s returned wording**: proposals, `needs_company_ok`.')
w('- **404.html uses root paths** (`/assets/...`), which do not load from the mock\'s subfolder. Its wraps and its')
w('  styled pictures were taken from a temporary copy with the paths made relative (`after/404-styled/`), deleted')
w('  afterwards. On the real domain the root paths are correct and must stay.\n')
w('## Checks\n')
w('- `wraps.mjs draft4 wraps.json` (every changed text) at 390 and 1440 px: no word split, no line starting with a')
w('  particle, no 1-3 character last line; overflow 0 and console errors 0 on contact and all three notices and news.')
w('  404 checked from the styled copy: overflow 0, console errors 0, 390 px reads')
w('  「お手数ですが、トップページまたは／サイトマップから、目的のページを／お探しください。」 (the split 「サイトマッ｜プ」 is gone).')
w('- `linkcheck.py`: 451 local links and sources on the six pages, 0 broken (every file exists in draft4, every #id exists;')
w('  the new chip `#recruit-note` resolves).')
w('- Line endings kept as CRLF.')
w('- Pictures: `before/` (draft 4 before this build), `after/*-draft4-*` (after), `after/404-styled/`.')
w('  `after/*-cn-trial-*` are the reviewer\'s trial shots, kept.\n')
w('## Diffs, current vs draft4 (lines only)\n')
w('These diffs are current against draft4, so they also show the one change that was already in draft4 before this build: the FAQ links moved from reasons.html#faq to business.html#faq (2026-12-16; the footer on every page and the contact note). Everything else in them is this build.\n')
for pg in PAGES:
    a = (MOCK / 'current' / (pg + '.html')).read_text(encoding='utf-8').splitlines()
    b = (MOCK / 'draft4' / (pg + '.html')).read_text(encoding='utf-8').splitlines()
    d = list(difflib.unified_diff(a, b, f'current/{pg}.html', f'draft4/{pg}.html', lineterm='', n=1))
    w(f'### {pg}.html\n')
    w('```diff')
    w('\n'.join(d) if d else '(no difference)')
    w('```\n')
(HERE / 'build-notes.md').write_text('\n'.join(out), encoding='utf-8')
print('written', len(out), 'lines')
