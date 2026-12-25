// node film2v2/tools/still.mjs <out dir or file.jpg> <t,t,...> [--view=wide|site|phone|all] [--sheet=cols] [--hook=<js to run first>]
import fs from "node:fs"; import path from "node:path"; import { launch, BASE } from "../../tools/pw.mjs";
const a = process.argv.slice(2), fl = {}, pos = a.filter(x => { const m = /^--(\w+)=(.*)$/.exec(x); if (m) fl[m[1]] = m[2]; return !m; });
const views = { wide: [1920, 1080], site: [1440, 720], phone: [390, 680] }, use = fl.view === "all" ? ["wide", "phone"] : [fl.view || "wide"], b = await launch();
for (const v of use) { const [w, h] = views[v], p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: v === "phone" ? 2 : 1 });
  p.on("console", m => { if (m.type() === "error") console.log("console:", m.text()); }); p.on("pageerror", e => console.log("ERROR", e.stack.split("\n").slice(0, 3).join(" | ")));
  await p.goto(`${BASE}/film2v2/index.html?t=0`); if (fl.hook) await p.evaluate(fl.hook);
  for (const t of pos[1].split(",")) { const ms = await p.evaluate(x => { seek(x); let s = 0; for (let i = 0; i < 5; i++) s += seek(x + i * .0001); return s / 5; }, +t);
    const f = path.join(pos[0], `${v}-${String((+t).toFixed(2)).padStart(6, "0")}.jpg`); fs.mkdirSync(path.dirname(f), { recursive: true }); await p.screenshot({ path: f, type: "jpeg", quality: 88 }); console.log(f, ms.toFixed(1) + " ms"); }
  await p.close(); } await b.close();
