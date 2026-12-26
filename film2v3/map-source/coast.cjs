// The coasts and borders (from s4-v2.js) with the two places that were redrawn by hand: used by build.cjs and shelf.cjs. terrain.cjs keeps the first outline: its ground depends on every cell of it.
//   Sagami Bay: its top lies 8 units further south, so that the truck to 神奈川 has land under it all the way. The border west of 入間 lies 7 units further west, so that the depot stands wholly on the light land.
const old = require("fs").readFileSync(__dirname + "/s4-v2.js", "utf8").split("\n"), grab = n => (0, eval)(old[n - 1].replace(/^\s*(var )?\w+ = ?/, "").replace(/[,;]\s*$/, ""));
const ARC = grab(17), POLY = grab(18);
const move = (i, a, b) => { if (!ARC[i].includes(a)) throw Error("arc " + i + ": " + a); ARC[i] = ARC[i].replace(a, b); };
move(5, "494.5 869 490.8 860.5 485.5 853 474.6 851.4 459.5 852.5 444.3 858.2 436.5 865.2 436.1 876", "494.8 871.5 491.2 865.6 485 861.6 474.6 860 460 861 447.4 865.4 439.6 871.4 437 877.6");
move(1, "412.5 786 410.8 767.5", "407 787 403.4 769.5"); move(2, "S410.8 767.5 419 773", "S403.4 769.5 416 774"); move(13, "E410.8 767.5 404.4 769.9 399.8 766", "E403.4 769.5 398.6 767.6");
module.exports = { ARC, POLY };
