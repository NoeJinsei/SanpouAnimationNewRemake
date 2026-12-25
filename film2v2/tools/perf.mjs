// node film2v2/tools/perf.mjs [phone|desktop] [throttle=4] [--from=0 --to=45]   the real player in real time (45 s of film takes 45 s: split with --from/--to)
// per scene: frames a second, slow frames, script time, image draws; drawings that were baked while the film ran (each one is a hitch: its scene has no job for it in F2W); bitmaps
import { launch, BASE } from "../../tools/pw.mjs";
const fl = {}, pos = process.argv.slice(2).filter(x => { const m = /^--(\w+)=(.*)$/.exec(x); if (m) fl[m[1]] = m[2]; return !m; }), v = pos[0] || "phone", th = +(pos[1] || 4), A = +(fl.from || 0), Z = +(fl.to || 45), FILM = process.env.FILM || "film2v2";
const b = await launch({ channel: "chrome", headless: true, args: ["--headless=new", "--enable-gpu", "--ignore-gpu-blocklist", "--enable-gpu-rasterization", "--use-angle=d3d11"] });
const c = await b.newContext({ viewport: v === "phone" ? { width: 390, height: 844 } : { width: 1440, height: 900 }, deviceScaleFactor: 2 }), p = await c.newPage(), err = [];
p.on("console", m => { if (m.type() === "error") err.push(m.text()); }); p.on("pageerror", e => err.push(e.message)); const cdp = await c.newCDPSession(p); if (th > 1) await cdp.send("Emulation.setCPUThrottlingRate", { rate: th });
await p.goto(`${BASE}/${FILM}/hero.html`); if (!await p.evaluate(() => !!window.F2Player)) await p.reload(); if (A) { await p.evaluate(A => { F2Player.play(false); F2Player.t = A; }, A); await p.waitForFunction(() => !F2Player.baking.left, null, { timeout: 30000 }); }
const r = await p.evaluate(([A, Z]) => new Promise(done => {
  const L = [], d = Film2.draw, P = CanvasRenderingContext2D.prototype, di = P.drawImage, art = F2.art, known = new WeakSet(), hitch = [], bits = {}; let cost = 0, img = 0, inside = false, mb = 0;
  P.drawImage = function () { if (inside) img++; return di.apply(this, arguments); };
  /* E.art gives the same object back for as long as the drawing is kept, and a new one when it had to be made */
  F2.art = function (key, box, k, fn) { let ran = 0; const a = performance.now(), s = art.call(F2, key, box, k, g => { ran = 1; fn(g); }); if (ran && inside) hitch.push([F2Player.t, key, performance.now() - a]); bits[key] = [s.c.width, s.c.height]; return s; };
  Film2.draw = t => { const a = performance.now(); inside = true; d(t); inside = false; cost += performance.now() - a; const m = F2.mem(); mb = Math.max(mb, m.mb); };
  F2Player.play(true); let prev = 0; requestAnimationFrame(function f(n) { if (prev) L.push([F2Player.t, n - prev, cost, F2Player.q, img, mb]); prev = n; cost = 0; img = 0; mb = 0; F2Player.t > Z ? done({ L, hitch, wide: Object.entries(bits).filter(e => Math.max(...e[1]) > 4096) }) : requestAnimationFrame(f); }); }), [A, Z]);
const T = await p.evaluate(() => [F2T.s1, F2T.s2, F2T.s3, F2T.s4, F2T.s5, 1e9]); await b.close();
const q = (a, x) => [...a].sort((m, n) => m - n)[Math.floor(a.length * x)], L = r.L, max = v === "phone" ? 90 : 160;
console.log(`${v}, processor ${th}x slower, 2 pixels per point`); const row = (n, l) => { const g = l.map(x => x[1]), d = l.map(x => x[2]); console.log(`${n}  fps ${(1000 / (g.reduce((a, b) => a + b, 0) / g.length)).toFixed(1)}  over 18 ms ${(g.filter(x => x > 18).length / g.length * 100).toFixed(1)}%  worst ${Math.max(...g).toFixed(0)} ms  script ${q(d, .5).toFixed(1)} / p95 ${q(d, .95).toFixed(1)} ms (limit 6)  images ${q(l.map(x => x[4]), .5)} / most ${Math.max(...l.map(x => x[4]))} (limit 40)  bitmaps ${Math.max(...l.map(x => x[5]))} MB (limit ${max})  sharpness ${l.at(-1)[3]}`); };
for (let i = 0; i < 5; i++) { const l = L.filter(x => x[0] >= T[i] && x[0] < T[i + 1]); if (l.length) row("0" + (i + 1), l); } row("all", L);
console.log("long frames (s: gap / script)", L.filter(x => x[1] > 40).map(x => x[0].toFixed(2) + ": " + x[1].toFixed(0) + "/" + x[2].toFixed(0)).join("  ") || "none");
console.log("baked while the film ran", r.hitch.length ? r.hitch.map(h => `${h[0].toFixed(2)} ${h[1]} ${h[2].toFixed(0)} ms`).join("  ") : "none"); console.log("bitmaps wider than 4096", r.wide.map(e => e[0] + " " + e[1].join("x")).join(", ") || "none"); console.log("errors", err.length, err.slice(0, 3));
