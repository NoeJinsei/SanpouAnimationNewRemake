// node hero-final/tools/stills.mjs     the stills of assets/img, taken from the film itself (film2v3/index.html, served on 8791). Needs ffmpeg with libaom and libwebp.
// Browsers keep them for a year (their names carry a number): after a change of the film's first picture raise V here, in src/hero.html and build again.
import { launch, BASE } from "../../tools/pw.mjs"; import { execFileSync } from "node:child_process"; import fs from "node:fs"; import os from "node:os"; import path from "node:path"; import { fileURLToPath } from "node:url";
const V = 1, out = fileURLToPath(new URL("../assets/img/", import.meta.url)), b = await launch(), tmp = fs.mkdtempSync(path.join(os.tmpdir(), "still-"));
// name, hero in css px, film time, width of the file; the last three are the resting pictures of reduced motion (rest(4) in player.js)
for (const [n, w, h, t, px] of [["phone", 480, 680, 0, 960], ["tablet", 1024, 820, 0, 1024], ["land", 1254, 720, 0, 1254], ["desk", 1440, 720, 0, 1440], ["wide", 1845, 820, 0, 1845], ["ultra", 3440, 820, 0, 2560], ["rest-phone", 480, 680, 45.5, 960], ["rest-tablet", 1024, 820, 45.9, 1024], ["rest-wide", 3440, 820, 46.2, 2560]]) {
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 2 }), png = path.join(tmp, n + ".png"), f = path.join(out, `hero-${V}-${n}`); await p.goto(`${BASE}/film2v3/index.html?t=${t}`); await p.waitForFunction(() => window.Film2 && Film2.ctx); await p.waitForTimeout(400); await p.screenshot({ path: png }); await p.close();
  const go = (...a) => execFileSync("ffmpeg", ["-y", "-v", "error", "-i", png, "-vf", `scale=${px}:-2:flags=lanczos`, "-frames:v", "1", ...a]);
  go("-c:v", "libaom-av1", "-still-picture", "1", "-crf", "30", "-cpu-used", "3", "-pix_fmt", "yuv444p", f + ".avif"); if (!/rest/.test(n)) go("-c:v", "libwebp", "-preset", "drawing", "-quality", "72", "-compression_level", "6", f + ".webp");
  console.log(n, [".avif", ".webp"].filter(e => fs.existsSync(f + e)).map(e => e + " " + (fs.statSync(f + e).size / 1024).toFixed(0) + " KB").join("  "));
}
await b.close(); fs.rmSync(tmp, { recursive: true });
