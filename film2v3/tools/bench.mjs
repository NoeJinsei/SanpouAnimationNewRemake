// node film2v3/tools/bench.mjs <out.png> <w> <h> <scale> <#ground> "<js using E>" [js file ...]   draws one thing on a plain ground and shoots it
import { launch, BASE } from "../../tools/pw.mjs"; import path from "node:path"; import fs from "node:fs";
const [out, w, h, k, bg, js, ...files] = process.argv.slice(2), b = await launch(), p = await b.newPage({ viewport: { width: Math.ceil(w * k), height: Math.ceil(h * k) } });
p.on("pageerror", e => console.log("ERROR", e.stack.split("\n").slice(0, 4).join(" | "))); p.on("console", m => { if (m.type() === "error") console.log("console:", m.text()); });
await p.goto(BASE + "/film2v3/tools/bench.html"); for (const f of files) await p.addScriptTag({ url: "/" + f.replace(/\\/g, "/") });
await p.evaluate(([w, h, k, bg, js]) => bench(w, h, k, bg, new Function("E", js)), [+w, +h, +k, bg, js]); fs.mkdirSync(path.dirname(out), { recursive: true }); await p.locator("canvas").screenshot({ path: out }); await b.close();
