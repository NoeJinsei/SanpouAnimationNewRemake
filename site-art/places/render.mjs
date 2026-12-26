/* node site-art/places/render.mjs stills|loops|encode|test|contrast [only name]      writes to website-final/assets/img/film/place-*
   stills    <name>-1920, -1200, -640 (.webp and .jpg); headings also <name>-phone (780 x 780, twice 390); og: one 1200 x 630 .jpg
   loops     .mp4 (H.264) and .webm (AV1) beside the still of the same name, which is the loop's first picture (assets/js/film-loop.js)
   test      picture L against picture 0, pixel by pixel        contrast  navy words on the quiet part of every heading */
import fs from "node:fs"; import { spawn, spawnSync } from "node:child_process"; import { launch, BASE } from "../../tools/pw.mjs";
const what = process.argv[2] || "stills", only = process.argv[3], OUT = "website-final/assets/img/film", TMP = "shots/web/places", NAVY = "#182c58";
const FPS = { band: 60, recruit: 60, "area-loop": 30 }, CRF = { band: [25, 45], recruit: [27, 42], "area-loop": [25, 38] };
const b = await launch(), p = await b.newPage({ viewport: { width: 1000, height: 700 } });
p.on("pageerror", e => { console.log("ERROR", String(e.stack).split("\n").slice(0, 3).join(" | ")); process.exitCode = 1; });
await p.goto(`${BASE}/site-art/places/page.html`); await p.waitForFunction(() => window.READY, null, { timeout: 20000 }); await p.evaluate(() => { window.CV = document.createElement("canvas"); });
const all = await p.evaluate(() => Object.entries(PLACES.all).map(([n, o]) => ({ n, cuts: Object.keys(o.cuts) }))), loops = await p.evaluate(() => PLACES.loops), mine = n => !only || n === only;
const shot = async (n, c, w, t) => Buffer.from((await p.evaluate(([n, c, w, t]) => { PLACES.paint(CV, n, c, w, t); return CV.toDataURL("image/png"); }, [n, c, w, t || 0])).split(",")[1], "base64");
const PY = `import sys,io
from PIL import Image
im=Image.open(io.BytesIO(sys.stdin.buffer.read())).convert("RGB")
for a in sys.argv[1:]:
    f,w,k=a.rsplit("|",2); w=int(w); s=im.resize((w,round(im.height*w/im.width)),Image.LANCZOS)
    if "w" in k: s.save(f+".webp",quality=80 if w>=1900 else 82,method=6)
    s.save(f+".jpg",quality=88 if k=="j" else 78,optimize=True,progressive=True,subsampling=0 if k=="j" else 2)`;
const save = (buf, l) => { const r = spawnSync("python", ["-c", PY, ...l], { input: buf, maxBuffer: 1e9 }); if (r.status) { console.log(String(r.stderr)); process.exitCode = 1; } };
if (what === "stills") for (const q of all.filter(q => mine(q.n))) for (const c of q.cuts) {
  const f = `${OUT}/place-${q.n}`;
  if (c === "og") save(await shot(q.n, c, 2400), [`${OUT}/place-og-image|1200|j`]);
  else if (c === "phone") save(await shot(q.n, c, 1560), [`${f}-phone|780|wj`]);
  else save(await shot(q.n, c, 3840), [1920, 1200, 640].map(w => `${f}${c === q.cuts[0] ? "" : "-" + c}-${w}|${w}|wj`));
}
if (what === "test") for (const [n, o] of Object.entries(loops).filter(q => mine(q[0]))) console.log(n, await p.evaluate(([o, F]) => {
  PLACES.loop = true; const get = t => { PLACES.paint(CV, o.pic, o.cut, o.px, t); return CV.getContext("2d").getImageData(0, 0, CV.width, CV.height).data; }, N = Math.round(o.L * F), s = o.L / N;
  const d = (a, b) => { let m = 0, k = 0; for (let i = 0; i < a.length; i++) { const v = Math.abs(a[i] - b[i]); if (v) k++; if (v > m) m = v; } return `most ${m}, values that differ ${k}`; };
  get(0); const a = get(0), z = get(o.L), l = get(o.L - s), f = get(s); return JSON.stringify({ pictures: N, "end against beginning": d(z, a), "last step": d(l, a), "first step": d(a, f), "most values changed in one step, and when": big(o, N, s) }, null, 1);
  function big(o, N, s) { let was, m = [0], all = []; for (let i = 0; i <= N; i++) { PLACES.paint(CV, o.pic, o.cut, 480, i * s); const x = CV.getContext("2d").getImageData(0, 0, CV.width, CV.height).data; if (was) { let k = 0; for (let j = 0; j < x.length; j += 4) if (Math.abs(x[j] - was[j]) > 12) k++; all.push([k, +(i * s).toFixed(2)]); } was = x; } all.sort((a, b) => b[0] - a[0]); return [all[0], all[1], all[2], "middle", all[N >> 1][0]]; }
}, [o, FPS[n]]));
if (what === "contrast") for (const q of all.filter(q => q.n.startsWith("head-") && mine(q.n))) for (const c of ["wide", "phone"]) console.log(q.n, c, await p.evaluate(([n, c, navy]) => {
  PLACES.paint(CV, n, c, c === "wide" ? 1920 : 800, 0); const z = c === "wide" ? [0, 0, 1000, 300] : [0, 0, 800, 340], d = CV.getContext("2d").getImageData(...z).data, li = v => { v /= 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }, L = (r, g, b) => .2126 * li(r) + .7152 * li(g) + .0722 * li(b);
  const N = L(...[1, 3, 5].map(i => parseInt(navy.slice(i, i + 2), 16))); let lo = 99; for (let i = 0; i < d.length; i += 4) lo = Math.min(lo, (L(d[i], d[i + 1], d[i + 2]) + .05) / (N + .05)); return "lowest " + lo.toFixed(2);
}, [q.n, c, NAVY]));
if (what === "loops" || what === "encode") for (const [n, o] of Object.entries(loops).filter(q => mine(q[0]))) {
  const F = FPS[n], N = Math.round(o.L * F), tmp = `${TMP}/${n}.mkv`;
  if (what === "loops") {
    await p.evaluate(() => { PLACES.loop = true; });
    const ff = spawn("ffmpeg", ["-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", String(F), "-c:v", "png", "-i", "-", "-c:v", "libx264rgb", "-qp", "0", "-preset", "ultrafast", tmp], { stdio: ["pipe", "inherit", "inherit"] });
    for (let i = 0; i < N; i++) { const f = await shot(o.pic, o.cut, o.px, i * o.L / N); if (!ff.stdin.write(f)) await new Promise(r => ff.stdin.once("drain", r)); }
    ff.stdin.end(); await new Promise(r => ff.on("close", r));
  }
  const col = ["-vf", "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv", "-an"], run = a => { const r = spawnSync("ffmpeg", ["-y", "-loglevel", "error", "-i", tmp, ...col, ...a]); if (r.status) { console.log(String(r.stderr)); process.exitCode = 1; } };
  run(["-c:v", "libx264", "-preset", "veryslow", "-crf", String(CRF[n][0]), "-tune", "animation", "-profile:v", "high", "-level", "4.2", "-movflags", "+faststart", `${OUT}/place-${n}.mp4`]);
  run(["-c:v", "libsvtav1", "-preset", "3", "-crf", String(CRF[n][1]), "-g", "300", `${OUT}/place-${n}.webm`]);
  console.log(n, N, "pictures", (N / F).toFixed(2) + " s", ["mp4", "webm"].map(e => e + " " + Math.round(fs.statSync(`${OUT}/place-${n}.${e}`).size / 1024) + " KB").join("  "));
}
await b.close();
