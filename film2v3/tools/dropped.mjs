// node film2v3/tools/dropped.mjs [phone|desktop] [throttle=4] [from=0] [to=12]   what perf.mjs cannot see: pictures the browser itself counts as dropped, and programs the graphics card had to make while the film ran
// (a new kind of fill, clip or fading layer: 10 to 30 ms on a desktop, several times that on a phone; the cure is prime() or primePage() in player.js, which ask for it under the first picture).
// From the page start only: a jump into the middle has its own first pictures. A programs line of 1 or 2 ms does not matter.
import { launch, BASE } from "../../tools/pw.mjs";
const [v = "phone", th = 4, A = 0, Z = 12] = process.argv.slice(2), FILM = process.env.FILM || "film2v3", ev = [];
const b = await launch({ channel: "chrome", headless: true, args: ["--headless=new", "--enable-gpu", "--ignore-gpu-blocklist", "--enable-gpu-rasterization", "--use-angle=d3d11"] });
const c = await b.newContext({ viewport: v === "phone" ? { width: 390, height: 844 } : { width: 1440, height: 900 }, deviceScaleFactor: 2 }), p = await c.newPage(), bs = await b.newBrowserCDPSession();
if (+th > 1) await (await c.newCDPSession(p)).send("Emulation.setCPUThrottlingRate", { rate: +th });
bs.on("Tracing.dataCollected", e => ev.push(...e.value)); await bs.send("Tracing.start", { transferMode: "ReportEvents", traceConfig: { includedCategories: ["cc", "benchmark", "blink.user_timing", "gpu", "gpu.dawn", "skia.gpu"] } });
await p.goto(`${BASE}/${FILM}/hero.html`); for (let i = 0; i < 5 && !await p.evaluate(() => !!window.F2Player); i++) { await p.waitForTimeout(500); await p.reload(); }   /* a busy server refuses a file now and then */ if (+A) await p.evaluate(A => { F2Player.t = A; }, +A);
await p.evaluate(Z => new Promise(d => { let on = 0; const f = () => { if (!on && F2Player.t > 0) { on = 1; performance.mark("film-go"); } F2Player.t > Z ? (performance.mark("film-end"), d()) : requestAnimationFrame(f); }; f(); }), +Z);
const end = new Promise(r => bs.on("Tracing.tracingComplete", r)); await bs.send("Tracing.end"); await end; await b.close();
const g = ev.find(e => e.name === "film-go").ts, z = ev.find(e => e.name === "film-end").ts, at = e => ((e.ts - g) / 1e6 + +A).toFixed(2), run = ev.filter(e => e.ts > g + (+A ? 1.5e6 : 0) && e.ts < z).sort((x, y) => x.ts - y.ts);
const f = run.filter(e => e.name === "PipelineReporter" && e.ph === "b").map(e => [at(e), e.args.frame_reporter || {}]), bad = f.filter(x => x[1].state === "STATE_DROPPED" && x[1].affects_smoothness);
console.log(`${v}, processor ${th}x slower, ${A} to ${Z} s: ${f.filter(x => x[1].state === "STATE_PRESENTED_ALL").length} pictures shown, ${bad.length} dropped${bad.length ? " at " + bad.map(x => x[0]).join(" ") : ""}`);
let kind = ""; const made = []; run.forEach(e => { if (/CreateRenderPipelineAsync/.test(e.name)) kind = e.args.label; else if (e.name === "CompileShaderFXC") made.push(`${at(e)} s  ${(e.dur / 1000).toFixed(0)} ms  ${kind}`); });
console.log("programs made while it ran" + (made.length ? "\n  " + made.join("\n  ") : ": none"));
