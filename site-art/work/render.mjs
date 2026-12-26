/* node site-art/work/render.mjs [stills|vehicles|loops|test] [only name]      writes to website-final/assets/img/film/
   stills    1600, 960, 480 wide: .webp and .jpg. The loops' posters are stills too (their "poster" moment).   vehicles  .webp and .png on a clear ground, 2 px and 3 px a unit
   loops     1200 x 800, 30 pictures a second: .mp4 (H.264, every browser) and .webm (AV1, smaller)              test      picture T = picture 0, pixel by pixel
   Python (Pillow) writes the pictures, ffmpeg the loops; both read raw frames, nothing is kept. */
import fs from "node:fs"; import path from "node:path"; import { spawn, spawnSync } from "node:child_process"; import { launch, BASE } from "../../tools/pw.mjs";
const what = process.argv[2] || "stills", only = process.argv[3], OUT = "website-final/assets/img/film", FPS = 30, b = await launch(), p = await b.newPage({ viewport: { width: 1300, height: 900 } });
p.on("pageerror", e => { console.log("ERROR", String(e.stack).split("\n").slice(0, 3).join(" | ")); process.exitCode = 1; }); fs.mkdirSync(OUT, { recursive: true });
await p.goto(`${BASE}/site-art/work/render.html`); await p.evaluate(() => Art.ready);
const pics = (await p.evaluate(() => Object.entries(Art.pics).map(([n, o]) => ({ n, T: o.T, poster: o.poster, alpha: o.alpha, w: o.w, h: o.h })))).filter(q => q.n[0] !== "_" && (!only || q.n === only));
const shot = async (n, w, t, type = "image/png", q) => Buffer.from((await p.evaluate(([n, w, t, type, q]) => { Art.draw(n, w, t); return document.getElementById("c").toDataURL(type, q); }, [n, w, t, type, q])).split(",")[1], "base64");
const PY = `import sys,io
from PIL import Image
f,mode=sys.argv[1],sys.argv[2]; im=Image.open(io.BytesIO(sys.stdin.buffer.read()))
if mode=="alpha":
    q=im.convert("RGBA").quantize(200,method=Image.Quantize.FASTOCTREE); q.save(f+".png",optimize=True); q.convert("RGBA").save(f+".webp",lossless=True,quality=100,method=6)
else:
    im=im.convert("RGB"); q={"1600":(76,74),"960":(78,76),"480":(80,78)}[mode]; im.save(f+".webp",quality=q[0],method=6); im.save(f+".jpg",quality=q[1],optimize=True,progressive=True)`;
const save = (buf, f, mode) => { const r = spawnSync("python", ["-c", PY, f, mode], { input: buf }); if (r.status) console.log(String(r.stderr)); };
if (what === "stills") for (const q of pics.filter(q => !q.alpha)) for (const w of [1600, 960, 480]) save(await shot(q.n, w, q.poster || 0), `${OUT}/${q.n}-${w}`, String(w));
if (what === "vehicles") for (const q of pics.filter(q => q.alpha)) for (const [k, s] of [[2, ""], [3, "-3x"]]) save(await shot(q.n, q.w * k, 0), `${OUT}/${q.n}${s}`, "alpha");
if (what === "test") for (const q of pics.filter(q => q.T)) console.log(q.n, await p.evaluate(([n, T]) => {
  const get = t => { Art.draw(n, 960, t); const c = document.getElementById("c"); return c.getContext("2d").getImageData(0, 0, c.width, c.height).data; };
  const d = (a, b) => { let m = 0, k = 0; for (let i = 0; i < a.length; i++) { const v = Math.abs(a[i] - b[i]); if (v) k++; if (v > m) m = v; } return { most: m, differ: k }; };
  const a = get(0), z = get(T), l = get(T - 1 / 30), f = get(1 / 30); return JSON.stringify({ "last+1 against first": d(z, a), "last against first (one step)": d(l, a), "first against second (one step)": d(a, f) });
}, [q.n, q.T]));
if (what === "loops") for (const q of pics.filter(q => q.T)) {
  const N = q.T * FPS, tmp = `shots/web/work/${q.n}.mkv`; fs.mkdirSync(path.dirname(tmp), { recursive: true });
  const ff = spawn("ffmpeg", ["-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", String(FPS), "-c:v", "png", "-i", "-", "-c:v", "libx264rgb", "-qp", "0", "-preset", "ultrafast", tmp], { stdio: ["pipe", "inherit", "inherit"] });
  for (let i = 0; i < N; i++) { const f = await shot(q.n, 1200, ((q.poster || 0) + i / FPS) % q.T); if (!ff.stdin.write(f)) await new Promise(r => ff.stdin.once("drain", r)); }
  ff.stdin.end(); await new Promise(r => ff.on("close", r)); encode(q.n);
}
if (what === "encode") for (const q of pics.filter(q => q.T)) encode(q.n);
function encode(n) {
  const tmp = `shots/web/work/${n}.mkv`, col = ["-vf", "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv", "-an"], run = a => { const r = spawnSync("ffmpeg", ["-y", "-loglevel", "error", "-i", tmp, ...col, ...a]); if (r.status) console.log(String(r.stderr)); };
  run(["-c:v", "libx264", "-preset", "veryslow", "-crf", "25", "-tune", "animation", "-profile:v", "high", "-level", "4.0", "-movflags", "+faststart", `${OUT}/${n}.mp4`]);
  run(["-c:v", "libsvtav1", "-preset", "3", "-crf", "36", "-g", "300", `${OUT}/${n}.webm`]);
  console.log(n, ["mp4", "webm"].map(e => e + " " + Math.round(fs.statSync(`${OUT}/${n}.${e}`).size / 1024) + " KB").join("  "));
}
await b.close();
