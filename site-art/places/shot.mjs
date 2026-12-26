// node site-art/places/shot.mjs <out.jpg> <name[:cut][@t],...> [--px=1400] [--cols=1] : proofs of pictures, on one sheet
import fs from "node:fs"; import { launch, BASE } from "../../tools/pw.mjs";
const a = process.argv.slice(2), px = +(a.find(x => x.startsWith("--px=")) || "--px=1400").slice(5), cols = +(a.find(x => x.startsWith("--cols=")) || "--cols=1").slice(7);
const b = await launch(), p = await b.newPage({ viewport: { width: 800, height: 600 } });
p.on("console", m => { if (m.type() === "error") console.log("console:", m.text()); }); p.on("pageerror", e => console.log("ERROR", e.stack.split("\n").slice(0, 4).join(" | ")));
await p.goto(BASE + "/site-art/places/page.html"); await p.waitForFunction(() => window.READY, null, { timeout: 20000 });
const d = await p.evaluate(({ l, px, cols }) => PLACES.sheet(l.split(","), px, cols, new URLSearchParams("").get("x")), { l: a[1], px, cols });
fs.writeFileSync(a[0], Buffer.from(d.split(",")[1], "base64")); await b.close();
