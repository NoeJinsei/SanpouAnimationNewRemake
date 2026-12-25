// node film2v2/tools/stage-check.mjs [from] [to] [--view=site|phone] [--step=0.05]
// Reads what the scenes tag (E.tag) and lists: movers that appear, vanish or jump inside the frame; movers of one slot that touch; anything in front of a "keep" thing.
import { launch, BASE } from "../../tools/pw.mjs";
const a = process.argv.slice(2), fl = {}, pos = a.filter(x => { const m = /^--(\w+)=(.*)$/.exec(x); if (m) fl[m[1]] = m[2]; return !m; }), from = +(pos[0] || 0), to = +(pos[1] || 75.8), step = +(fl.step || .05);
const [w, h] = fl.view === "phone" ? [390, 680] : [1440, 720], b = await launch(), p = await b.newPage({ viewport: { width: w, height: h } }); p.on("pageerror", e => console.log("ERROR", e.message));
await p.goto(`${BASE}/film2v2/index.html?t=${from}`);
const R = await p.evaluate(([from, to, step]) => {
  const E = F2, out = [], seen = {}; let prev = null, W = E.V.W; const add = (k, t, s) => { const q = seen[k]; if (q && t - q.to < .3) { q.to = t; return; } const n = { from: t, to: t, s }; seen[k] = n; out.push(n); };
  for (let t = from; t <= to; t = +(t + step).toFixed(4)) {
    E.tags = []; Film2.draw(t); const tg = E.tags, m = new Map(); tg.forEach(q => m.set(q.id, q));
    const inside = q => q.x > 4 && q.x + q.w < W - 4 && q.y > 4 && q.y + q.h < 1076;
    if (prev) { for (const [id, q] of m) if (q.kind === "move" && !prev.has(id) && inside(q)) add("a" + id, t, `${id} appears inside the frame at x ${q.x | 0} y ${q.y | 0}`);
      for (const [id, q] of prev) if (q.kind === "move" && !m.has(id) && inside(q)) add("v" + id, t, `${id} vanishes inside the frame at x ${q.x | 0} y ${q.y | 0}`);
      for (const [id, q] of m) { const o = prev.get(id); if (o && q.kind === "move" && (inside(q) || inside(o)) && Math.hypot(q.x - o.x, q.y - o.y) > 4000 * step + 30) add("j" + id, t, `${id} jumps ${Math.hypot(q.x - o.x, q.y - o.y) | 0} units`); } }
    const mv = tg.filter(q => q.kind === "move"), hit = (A, B, pad) => A.x + pad < B.x + B.w && B.x + pad < A.x + A.w && A.y + pad < B.y + B.h && B.y + pad < A.y + A.h;
    for (let i = 0; i < mv.length; i++) for (let j = i + 1; j < mv.length; j++) if (mv[i].slot && mv[i].slot === mv[j].slot && hit(mv[i], mv[j], 2)) add("h" + mv[i].id + mv[j].id, t, `${mv[i].id} touches ${mv[j].id} (slot ${mv[i].slot})`);
    tg.forEach((k, i) => { if (k.kind === "keep") tg.slice(i + 1).forEach(q => { if (q.kind === "move" && hit(k, q, 3)) add("k" + k.id + q.id, t, `${q.id} passes in front of ${k.id}`); }); });
    prev = m; } return out; }, [from, to, step]);
R.forEach(q => console.log(`${q.from.toFixed(2)}-${q.to.toFixed(2)}  ${q.s}`)); console.log(R.length ? R.length + " problems" : "ok: nothing appears, vanishes, jumps or collides"); await b.close();
