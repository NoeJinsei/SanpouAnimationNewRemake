// The frames the tools look at, one list for all of them. hero = the browser window [width, height, pixels per point] the hero is opened in; bare = the picture alone, as large as it is in that hero
// (the site gives the hero 80 % of the window's height, 520 or 560 to 820; a phone's picture is lower than its window). Any other size: --view=1120x800
const V = {
  wide:   { bare: [1920, 1080, 1], hero: [1920, 1080, 1] },   // 1920 units bare, for looking at the drawing; in the hero 2531
  site:   { bare: [1440, 720, 1], hero: [1440, 900, 1] },     // 2160 units
  short:  { bare: [1366, 614, 1], hero: [1366, 768, 1] },     // 2403
  land:   { bare: [1024, 614, 1], hero: [1024, 768, 1] },     // 1801, a tablet lying down
  tablet: { bare: [820, 820, 1], hero: [820, 1180, 1] },      // 1080, upright
  phone:  { bare: [390, 680, 2], hero: [390, 844, 2] },       // 619
  big:    { bare: [2560, 820, 1], hero: [2560, 1440, 1] },    // 3372
  low:    { bare: [2560, 752, 1], hero: [2560, 940, 1] },     // 3677, a 2560 window that is not high
  ultra:  { bare: [3440, 820, 1], hero: [3440, 1440, 1] },    // 4531, an ultra-wide screen
  most:   { bare: [3440, 734, 1], hero: [3440, 918, 1] },     // 5062, the widest there is
};
export const view = (name, kind = "bare") => { if (V[name]) return V[name][kind]; const m = /^(\d+)x(\d+)$/.exec(name); if (!m) { console.log(`no view "${name}": ${Object.keys(V).join(" | ")} | <width>x<height>`); process.exit(1); } return [+m[1], +m[2], +m[1] < 768 ? 2 : 1]; };
