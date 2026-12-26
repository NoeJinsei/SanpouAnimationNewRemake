// node film2v3/tools/record.mjs <out.mp4> [--view=desktop|phone] [--from=0] [--to=12] [--parts=5] [--dpr=2] [--crf=19]     one piece (kept in shots/v3/rec-<view>/; out is written only by --join)
// node film2v3/tools/record.mjs <out.mp4> --join [--view=desktop|phone]                                 all pieces in a row become the film
// The film inside the site's hero, frame by frame on its own clock at 60 fps; the page's fades and timers are stepped on the same clock.
import { spawn, spawnSync } from "node:child_process"; import fs from "node:fs"; import path from "node:path"; import { launch, BASE } from "../../tools/pw.mjs";
const arg = (k, d) => { const m = process.argv.find(a => a.startsWith("--" + k + "=")); return m ? m.split("=")[1] : d; }, out = process.argv[2], view = arg("view", "desktop"), from = +arg("from", 0), to = +arg("to", 12), P = +arg("parts", 5), FPS = 60, FILM = process.env.FILM || "film2v3";
const F0 = Math.round(from * FPS), F1 = Math.round(to * FPS), dir = path.join("shots", "v3", "rec-" + view), errs = [], num = n => String(n).padStart(6, "0"); fs.mkdirSync(dir, { recursive: true });
const cat = (files, to) => { const l = path.join(dir, "list.txt"); fs.writeFileSync(l, files.map(f => `file '${path.basename(f)}'`).join("\n")); const r = spawnSync("ffmpeg", ["-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", l, "-c", "copy", "-movflags", "+faststart", to], { stdio: "inherit" }); if (r.status) process.exit(1); };
if (process.argv.includes("--join")) {
  const f = fs.readdirSync(dir).filter(f => /^\d{6}-\d{6}\.mp4$/.test(f)).sort(), gap = f.findIndex((x, i) => i && x.slice(0, 6) !== f[i - 1].slice(7, 13)); if (!f.length || gap > 0) { console.log(f.length ? `pieces do not follow each other: ${f[gap - 1]} then ${f[gap]} (frame numbers)` : "no pieces"); process.exit(1); }
  fs.mkdirSync(path.dirname(out), { recursive: true }); cat(f.map(x => path.join(dir, x)), out); console.log(out, (fs.statSync(out).size / 1048576).toFixed(1) + " MB, " + f.length + " pieces, " + f[0].slice(0, 6) / 60 + " to " + f.at(-1).slice(7, 13) / 60 + " s"); process.exit(0);
}
async function part(k) {
  const a = Math.round(F0 + (F1 - F0) * k / P), z = Math.round(F0 + (F1 - F0) * (k + 1) / P), b = await launch(), p = await b.newPage({ viewport: view === "phone" ? { width: 390, height: 844 } : { width: 1440, height: 900 }, deviceScaleFactor: +arg("dpr", 2) });
  p.on("pageerror", e => errs.push(e.message)); p.on("console", m => { if (m.type() === "error") errs.push(m.text()); });
  await p.addInitScript(() => { const Q = []; let now = 0, id = 1e6; window.setTimeout = (f, d = 0) => { Q.push({ f, at: now + d, id: ++id }); return id; }; window.clearTimeout = i => { const n = Q.findIndex(q => q.id === i); if (n >= 0) Q.splice(n, 1); }; window.__step = ms => { now += ms; for (const q of Q.filter(q => q.at <= now)) { Q.splice(Q.indexOf(q), 1); q.f(); } for (const a of document.getAnimations()) { a.pause(); a.currentTime = (a.currentTime || 0) + ms; const e = a.effect.getComputedTiming().endTime; if (a.currentTime >= e && isFinite(e)) a.finish(); } }; });
  await p.goto(`${BASE}/${FILM}/hero.html`); await p.evaluate(() => document.fonts.ready); const box = await p.locator("#sanpou-journey").boundingBox(), file = path.join(dir, `part${k}.mp4`);
  const ff = spawn("ffmpeg", ["-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", "60", "-i", "-", "-vf", "scale=trunc(iw/2)*2:trunc(ih/2)*2", "-c:v", "libx264", "-preset", "medium", "-crf", arg("crf", "19"), "-pix_fmt", "yuv420p", "-threads", "3", file], { stdio: ["pipe", "inherit", "inherit"] });
  for (let i = Math.max(0, a - 110); i < z; i++) { await p.evaluate(t => { F2Player.seek(t); __step(1000 / 60); }, i / FPS); if (i < a) continue; const s = await p.screenshot({ type: "jpeg", quality: 97, clip: box }); if (!ff.stdin.write(s)) await new Promise(r => ff.stdin.once("drain", r)); }
  ff.stdin.end(); await new Promise(r => ff.on("close", r)); await b.close(); return file;
}
const t0 = Date.now(), files = await Promise.all([...Array(P).keys()].map(part)), piece = path.join(dir, `${num(F0)}-${num(F1)}.mp4`); cat(files, piece); files.forEach(f => fs.rmSync(f));
console.log(piece, F1 - F0, "frames in", ((Date.now() - t0) / 1000).toFixed(0), "s; errors", errs.length, errs[0] || "");
