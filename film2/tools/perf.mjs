// node film2/tools/perf.mjs [phone|desktop] [throttle] [from] [to]  the real player in real time; per scene: frames a second, slow frames, drawing time
import { launch, BASE } from "../../tools/pw.mjs";
const v = process.argv[2] || "phone", th = +(process.argv[3] || 4), A = +(process.argv[4] || 0), Z = +(process.argv[5] || 47), b = await launch({ channel: "chrome", headless: true, args: ["--headless=new", "--enable-gpu", "--ignore-gpu-blocklist", "--enable-gpu-rasterization", "--use-angle=d3d11"] });
const c = await b.newContext({ viewport: v === "phone" ? { width: 390, height: 844 } : { width: 1440, height: 900 }, deviceScaleFactor: 2 }), p = await c.newPage(), err = [];
p.on("console", m => { if (m.type() === "error") err.push(m.text()); }); p.on("pageerror", e => err.push(e.message));
const cdp = await c.newCDPSession(p); if (th > 1) await cdp.send("Emulation.setCPUThrottlingRate", { rate: th });
await p.goto(`${BASE}/film2/hero.html`);
const r = await p.evaluate(([A, Z]) => new Promise(done => { if (A) F2Player.t = A; const L = [], d = Film2.draw; let cost = 0; Film2.draw = t => { const a = performance.now(); d(t); cost += performance.now() - a; }; let prev = 0; requestAnimationFrame(function f(n) { if (prev) L.push([F2Player.t, n - prev, cost, F2Player.q]); prev = n; cost = 0; F2Player.t > Z ? done(L) : requestAnimationFrame(f); }); }), [A, Z]);
const T = await p.evaluate(() => [F2T.s1, F2T.s2, F2T.s3, F2T.s4, F2T.s5, 99]); await b.close();
const q = (a, x) => [...a].sort((m, n) => m - n)[Math.floor(a.length * x)];
console.log(`${v}, processor ${th}x slower, 2 pixels per point`); const row = (n, l) => { const g = l.map(x => x[1]), d = l.map(x => x[2]); console.log(`${n}  fps ${(1000 / (g.reduce((a, b) => a + b, 0) / g.length)).toFixed(1)}  over 18 ms ${(g.filter(x => x > 18).length / g.length * 100).toFixed(1)}%  worst ${Math.max(...g).toFixed(0)} ms  draw ${q(d, .5).toFixed(1)} / p95 ${q(d, .95).toFixed(1)} ms  sharpness ${l.at(-1)[3]}`); };
for (let i = 0; i < 5; i++) { const l = r.filter(x => x[0] >= T[i] && x[0] < T[i + 1]); if (l.length) row("0" + (i + 1), l); } row("all", r); console.log("long frames (s: gap / drawing)", r.filter(x => x[1] > 40).map(x => x[0].toFixed(2) + ": " + x[1].toFixed(0) + "/" + x[2].toFixed(0)).join("  ")); console.log("errors", err.length, err.slice(0, 3));
