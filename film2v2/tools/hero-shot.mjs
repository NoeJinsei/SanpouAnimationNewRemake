// node film2v2/tools/hero-shot.mjs <outDir> <t,t> [--view=site|short|big|phone|tablet] [--paused]   the film under the site's overlay, as it plays at t (--paused: as it looks when paused there, words back)
import fs from "node:fs"; import { launch, BASE } from "../../tools/pw.mjs";
const [out, ts] = process.argv.slice(2), v = (process.argv.find(a => a.startsWith("--view=")) || "--view=site").slice(7), paused = process.argv.includes("--paused"), FILM = process.env.FILM || "film2v2", b = await launch();
const [w, h, d] = { site: [1440, 900, 1], short: [1366, 768, 1], big: [2560, 1440, 1], phone: [390, 844, 2], tablet: [820, 1180, 1] }[v], p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: d }); p.on("console", m => { if (m.type() === "error") console.log("console:", m.text()); }); p.on("pageerror", e => console.log("ERROR", e.message));
await p.goto(`${BASE}/${FILM}/hero.html`); await p.evaluate(() => document.fonts.ready); fs.mkdirSync(out, { recursive: true });
for (const t of ts.split(",")) { await p.evaluate(([t, paused]) => { if (paused) { F2Player.play(false); F2Player.t = t; } else F2Player.seek(t); }, [+t, paused]); await p.waitForTimeout(1600); const f = `${out}/${v}${paused ? "-paused" : ""}-${t}.jpg`; await p.locator("#sanpou-journey").screenshot({ path: f, type: "jpeg", quality: 88 }); console.log(f); }
await b.close();
