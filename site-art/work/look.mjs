// node site-art/work/look.mjs <outdir> name[@t],name,... [width]   quick looks while drawing
import fs from "node:fs"; import { launch, BASE } from "../../tools/pw.mjs";
const [out, names, w = "1200"] = process.argv.slice(2), b = await launch(), p = await b.newPage({ viewport: { width: 1300, height: 900 } }); fs.mkdirSync(out, { recursive: true });
p.on("pageerror", e => console.log("ERROR", (e.stack || e).split("\n").slice(0, 3).join(" | "))); p.on("console", m => m.type() === "error" && !/404/.test(m.text()) && console.log(m.text()));
await p.goto(`${BASE}/site-art/work/render.html`); await p.evaluate(() => Art.ready);
for (const n of names.split(",")) { const [q, t] = n.split("@"); const u = await p.evaluate(([q, w, t]) => { Art.draw(q, w, t); return document.getElementById("c").toDataURL("image/jpeg", .9); }, [q, +w, +(t || 0)]); fs.writeFileSync(`${out}/${q}${t ? "-" + t : ""}.jpg`, Buffer.from(u.split(",")[1], "base64")); }
await b.close();
