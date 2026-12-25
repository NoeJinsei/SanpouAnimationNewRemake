// node film2/tools/hero-shot.mjs <outDir> <t,t> [--view=site|phone]   the film under the site's overlay, as it plays at t
import fs from "node:fs"; import { launch, BASE } from "../../tools/pw.mjs";
const [out, ts] = process.argv.slice(2), v = (process.argv.find(a => a.startsWith("--view=")) || "--view=site").slice(7), b = await launch();
const p = await b.newPage({ viewport: v === "phone" ? { width: 390, height: 844 } : { width: 1440, height: 900 }, deviceScaleFactor: v === "phone" ? 2 : 1 }); p.on("console", m => { if (m.type() !== "log") console.log(m.type(), m.text()); }); p.on("pageerror", e => console.log("ERROR", e.message));
await p.goto(`${BASE}/film2/hero.html`); await p.evaluate(() => document.fonts.ready); fs.mkdirSync(out, { recursive: true });
for (const t of ts.split(",")) { await p.evaluate(t => F2Player.seek(t), +t); await p.waitForTimeout(900); const el = p.locator("#sanpou-journey"); console.log(t, JSON.stringify(await el.boundingBox())); await el.screenshot({ path: `${out}/${v}-${t}.jpg`, type: "jpeg", quality: 88 }); }
await b.close();
