# tech audit of draft5 (21 pages)

Checked on every page: all internal links and fragments resolve (59 distinct page#anchor links opened at 390 and 1440 and landed with the target below the sticky header), ids unique, one h1, no heading skips, HTML parsed with a tag-balance parser (0 unclosed/misnested tags including spans; parser verified against a deliberately broken file), JSON-LD parses and matches the visible breadcrumb names and hierarchy (20 BreadcrumbList; index has WebSite+Organization matching the footer address/phones), title/description/og:title/canonical/og:url consistent (og:description is intentionally the shorter form), images have alt (informative ones text, decorative empty, all files exist and 1200x630 og image), 0 console errors, 0 horizontal overflow at 320/390/768/1024/1440 (scrollWidth == clientWidth everywhere; 404 tested from a relative-path copy), reduced motion respected (hero stops, no running CSS animation; only <=0.55s opacity transitions), focus ring visible on 45 tab stops each on index, business, contact, recruit-entry, news (radios/checkboxes show the ring on their label), skip link works, drawer menu traps focus and Esc closes it, form presets (?type=transport|warehouse|processing|3pl|recruit, #type=, Japanese value, &area=, ?job=driver|warehouse|undecided, #job=) all select the right radio, unknown values select nothing, empty submit shows the error summary with working links and sends no request, form field names identical to the current site, hidden slots stay hidden, no inline style/handler/script added.

Result: no high or medium defects. Five low items (tech.json), all launch/integration housekeeping.

## Per page
- 404: clean (root-absolute /assets paths, so it only loads from a real root or a relative copy; relative copy: 0 errors, 0 overflow, no canonical/og by design)
- index: clean
- business: clean
- reasons: clean
- fleet: clean (description length, tech-04)
- network: clean
- receiving: clean (description length, tech-04)
- safety: clean (hidden placeholders, tech-05)
- company: clean
- terms: clean
- recruit: clean (hidden placeholders, tech-05)
- recruit-requirements: clean (hidden placeholders, tech-05)
- recruit-entry: clean (presets and validation verified)
- news: clean
- news-20260620: clean
- news-20260515: clean
- news-20260401: clean
- contact: clean (presets and validation verified)
- privacy: clean
- sitepolicy: clean
- sitemap: clean
