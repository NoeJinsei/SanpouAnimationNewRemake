//== REPLACE from "     What a phone sees is only x 942..1601 (its camera drifts, so the left edge is anywhere from 942 to" to "     What moves, each a pure function of the clock (nothing pops, the node list never changes shape):"
     What a phone sees is only x 942..1601 (its camera drifts, so the left edge is anywhere from 942 to
     994), so the depot's name reads across a navy band at the top of the office (round 14, 2026-12-15: the
     owner found the name written downward odd), in 36 px type from x 999 to 1163, right of the phone's
     furthest left edge. The office is one wide block now, the way a Japanese logistics centre carries its
     name; the narrow stair core that held the downward name is gone.

//== REPLACE from "    /* =================================== the Sanpou depot ===================================" to "    // the second dock's shutter, drawn closed with its top left corner at 0,0"
    /* =================================== the Sanpou depot ===================================
       Left to right: the dock hall (two docks under one slim canopy, the one vermilion fascia line), then the
       office, one wide block: the name band across its top, three ribbons of glazing, the staff entrances,
       and its roof plant at the right end. (Round 14: until then the office stepped up into a narrow stair
       core with the name written downward on it.) */
    var dp = [], HX0 = 752, HX1 = 956, HT = 928, OX1 = 1176, OT = 776, PX0 = 1118, PX1 = 1166, PT = 752;
    var SX = 988, SY = 784, SW = 180, SH = 50;                                                    // the name band: its right edge on the glazing's
    F(dp, INK, PG([[HX0 - 2, HT - 2], [HX1 - 2, HT - 2], [HX1 - 2, OT - 2], [PX0 - 2, OT - 2], [PX0 - 2, PT - 2], [PX1 + 2, PT - 2], [PX1 + 2, OT - 2], [OX1 + 2, OT - 2], [OX1 + 2, GY + 1.2], [HX0 - 2, GY + 1.2]]));
    F(dp, D.whWall, R(HX0, HT, HX1 - HX0, GY - HT) + R(HX1, OT, OX1 - HX1, GY - OT) + R(PX0, PT, PX1 - PX0, OT - PT));
    F(dp, D.whJoint, R(HX1, 873, OX1 - HX1, 2) + R(HX1, 915, OX1 - HX1, 2) + R(HX1, 961, OX1 - HX1, 2));                 // the office's floor lines
    F(dp, D.whWallShade,
      R(HX0, HT + 5, HX1 - HX0, 3) + R(HX1, OT + 5, OX1 - HX1, 3) + R(PX0, PT + 5, PX1 - PX0, 3)                                  // under the three copings
      + R(HX1 - 6, HT + 8, 6, GY - HT - 14)                                                                                      // beside the office, which stands proud of the hall
      + R(760, 967.5, 188, 4.5)                                                                                                  // under the dock canopy
      + R(SX, SY + SH, SW, 3.5) + R(1040, 967, 46, 3) + R(1112, 965.5, 34, 3));                                                  // under the name band, the entrance canopies
    F(dp, D.whTrim, R(HX0, HT, HX1 - HX0, 5) + R(HX1, OT, OX1 - HX1, 5) + R(PX0, PT, PX1 - PX0, 5)
      + R(758, 963, 192, 4.5) + R(1038, 963, 50, 4) + R(1110, 962, 38, 3.5));                                                    // copings; the canopies, seen edge-on
    F(dp, D.whTrimLit, R(HX0, HT, HX1 - HX0, 1.8) + R(HX1, OT, OX1 - HX1, 1.8) + R(PX0, PT, PX1 - PX0, 1.8) + R(758, 963, 192, 1.5) + R(1038, 963, 50, 1.4));
    F(dp, COLORS.verm, R(HX0, 937.5, HX1 - HX0, 4.5));                                                                             // the one vermilion line: the hall's fascia
    F(dp, D.parcelTapeShade, R(HX1 - 6, 937.5, 6, 4.5));                                                                           // ... where the office's shade falls on it
    F(dp, D.whBase, R(HX0, 1000, 770 - 3 - HX0, 6) + R(805, 1000, 96, 6) + R(939, 1000, 107, 6) + R(1080, 1000, 34, 6) + R(1144, 1000, OX1 - 1144, 6));
    F(dp, D.whBaseLit, R(HX0, 1000, 770 - 3 - HX0, 1.6) + R(805, 1000, 96, 1.6) + R(939, 1000, 107, 1.6) + R(1080, 1000, 34, 1.6) + R(1144, 1000, OX1 - 1144, 1.6));
    // the two docks: cool shade inside, stock on the floor, the sun lying on the floor; a navy portal, bumpers
    var DOCKS = [770, 904], DW = 32, DH = 32, DY = GY - DH;
    (function () {
      var inn = "", floor = "", stock = "", lit = "", deep = "", frame = "", rubber = "";
      DOCKS.forEach(function (dx, di) {
        inn += R(dx, DY, DW, DH); floor += R(dx, GY - 3.4, DW, 3.4); deep += R(dx, DY, DW, 6);
        var st = di ? [[3, 13, 12], [17, 12, 17], [18, 9, 8, 17]] : [[4, 12, 16], [18, 11, 11]];
        st.forEach(function (b) { var top = GY - 3.4 - b[2] - (b[3] || 0); stock += R(dx + b[0], top, b[1], b[2]); lit += R(dx + b[0], top, b[1], 2); });
        frame += R(dx - 3, DY - 2, 3, DH + 2) + R(dx + DW, DY - 2, 3, DH + 2) + R(dx - 5, DY - 6.5, DW + 10, 6.5);
        rubber += R(dx - 8, GY - 9.6, 4.4, 9) + R(dx + DW + 3.6, GY - 9.6, 4.4, 9);
      });
      F(dp, D.whIn, inn); F(dp, D.whFloorLit, floor); F(dp, D.whStock, stock); F(dp, D.whStockLit, lit);
      dp.push(h("path", { d: deep, fill: D.whInShade, opacity: 0.6 }));
      F(dp, D.whFrame, frame); F(dp, D.whRubber, rubber);
    })();
    // the office: three ribbons of glazing (seven panes each) under slim sun shades, a ground floor window,
    // the staff entrance, the roof plant's louvre
    (function () {
      var frame = "", glass = "", hi = "", blind = "", alu = "", aluLit = "", shade = "", inside = "";
      var HI = [[[1, 9, 5], [5, 4, 4]], [[0, 12, 4], [3, 8, 6], [6, 10, 5]], [[1, 13, 3], [2, 6, 7], [4, 11, 4]]];
      var BL = [[[2, 9], [6, 12]], [[1, 13], [4, 7]], [[3, 7], [5, 10]]];
      var IN = [[[0, 3, 7], [4, 13, 8]], [[2, 14, 9], [5, 4, 6]], [[1, 2, 6], [6, 12, 9]]];
      [844, 886, 928].forEach(function (y, fi) {
        frame += R(964, y, 204.3, 24);
        for (var k = 0; k < 7; k++) {
          var px = 967 + k * 28.75;
          glass += R(px, y + 3, 25.75, 18);
          HI[fi].forEach(function (s) { if (s[0] === k) hi += PG([[px + s[1], y + 3], [px + s[1] + s[2], y + 3], [px + s[1] + s[2] - 7, y + 21], [px + s[1] - 7, y + 21]]); });
          BL[fi].forEach(function (s) { if (s[0] === k) blind += R(px, y + 3, 25.75, s[1]); });
          IN[fi].forEach(function (s) { if (s[0] === k) inside += R(px + s[1], y + 21 - s[2], 9, s[2]); });
        }
        alu += R(961, y - 6, 210.3, 3.2) + R(961, y + 24, 210.3, 2.8);
        aluLit += R(961, y - 6, 210.3, 1.3);
        shade += R(963, y - 2.8, 206.3, 2.8) + R(963, y + 26.8, 206.3, 2.2);
      });
      frame += R(964, 973, 64, 24) + R(1046, 970, 34, 36) + R(1114, 968, 30, 38) + R(1124, 756, 36, 17);           // ground floor window, the two entrances, the roof plant's louvre
      glass += R(967, 976, 28, 18) + R(998, 976, 27, 18) + R(1049, 973, 13, 33) + R(1064, 973, 13, 33) + R(1117, 971, 24, 35);
      hi += PG([[979, 976], [985, 976], [978, 994], [972, 994]]) + PG([[1055, 973], [1059, 973], [1052, 1006], [1049, 1006], [1049, 989]]) + PG([[1130, 971], [1136, 971], [1124, 1006], [1118, 1006]]);
      F(dp, D.whFrame, frame); F(dp, D.whGlass, glass); F(dp, D.whGlassIn, inside); F(dp, D.whGlassHi, hi);
      F(dp, D.whBlind, blind);
      F(dp, D.whWallShade, shade);
      F(dp, D.whAlu, alu + R(1127, 758.6, 30, 3) + R(1127, 763.6, 30, 3) + R(1127, 768.6, 30, 3));
      F(dp, D.whAluLit, aluLit);
    })();
    // the name band across the top of the office: navy, mounted proud of the wall, as on the warehouse of scene 02
    F(dp, D.whSign, R(SX, SY, SW, SH));
    F(dp, D.whSignLit, R(SX, SY, SW, 2));
    A.depot = h("g", { "data-cache": "nDepot", "data-roof": "depot", "data-box": "748 748 432 262" }, dp);
    A.name = h("text", { x: SX + SW / 2 + 3, y: 822.4, textAnchor: "middle", fontFamily: FONTS.jp, fontSize: 36, fontWeight: 800, fill: COLORS.paper, letterSpacing: 6, style: { textRendering: "geometricPrecision" } }, CONTENT.brand.nameJp);
