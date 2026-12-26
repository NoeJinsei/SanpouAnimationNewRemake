# Hero animation, latest / probably final version, 2026-12-27

Film 2, version 3, round 4, approved by the owner. Taken from `film2v3/` (commit d898266).

## What is inside
- `index.html`: open it (through a server: `http://127.0.0.1:8791/hero-final/index.html`) and the hero plays, with words, buttons and scene bar.
- `assets/js/hero-film.js`: the whole film and its player in one file. No library. Same program as `film2v3/js` (comments and white space removed), with two additions for a real page: the still is painted before the film starts, and the film rests under the site's full-screen menu.
- `assets/css/hero.css`: everything the hero needs. It uses the site's colours and its `.btn`, `.btn-row`, `.nw`. `page.css` stands in for the site in `index.html` only.
- `assets/img/hero-1-*`: stills of the first picture for each window shape (AVIF, with WebP for older browsers); `hero-1-rest-*` for visitors who asked for less motion.
- `assets/fonts/hero-*`: three small font files with the characters of hero and header (the site's own fonts, SIL Open Font License, `OFL-*.txt`).
- `src/`: the markup and the few rules added here. `tools/`: stills, fonts, the checks.

## Put it into a page
`node hero-final/build.mjs --site=website-final` writes the markup between the two `shared:hero` comments of that folder's `index.html` and copies script, styles, stills and fonts. The head of the page needs, after `fonts.css` and `site.css`:

    <link rel="stylesheet" href="assets/css/hero.css">
    <link rel="preload" href="assets/fonts/hero-mincho-700.woff2" as="font" type="font/woff2" crossorigin>
    (the same for hero-sans-400 and hero-sans-700)
    <script src="assets/js/hero-film.js" defer></script>

Without JavaScript, or if the film cannot load or draw, the still stays with the words and the two buttons.

## Build again after a change of film2v3
1. `node hero-final/build.mjs` (stops if the film's files have another shape than expected).
2. If the first picture changed: raise `V` in `tools/stills.mjs` and the number in `src/hero.html`, `node hero-final/tools/stills.mjs`, build again.
3. If the words changed: `python hero-final/tools/fonts.py website-final/assets/fonts website-final/index.html` (Python with fontTools), build again.
4. `node hero-final/tools/compare.mjs` (point for point against `film2v3/hero.html`), then `tools/site-check.mjs` for the page. Each tool says at its top how to start it.

Edit nothing in `assets/`: it is built.
