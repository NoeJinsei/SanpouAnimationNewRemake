//== REPLACE from "     owner found the name written downward odd), in 36 px type from x 999 to 1163, right of the phone's" to "     name; the narrow stair core that held the downward name is gone."
     owner found the name written downward odd), in 36 px type from x 1000 to 1162, right of the phone's
     furthest left edge, and CENTRED on the office (round 15: the owner found it sat to the right). So the
     office is placed for the phone: it runs from x 986 to 1176 (centre 1081), the band and the glazing are
     centred on it with equal margins, and the roof plant stands over its middle. The office is one wide
     block, the way a Japanese logistics centre carries its
//== REPLACE from "    var dp = [], HX0 = 752, HX1 = 956, HT = 928, OX1 = 1176, OT = 776, PX0 = 1118, PX1 = 1166, PT = 752;" to "    F(dp, INK, PG([[HX0 - 2, HT - 2], [HX1 - 2, HT - 2], [HX1 - 2, OT - 2], [PX0 - 2, OT - 2], [PX0 - 2, PT - 2], [PX1 + 2, PT - 2], [PX1 + 2, OT - 2], [OX1 + 2, OT - 2], [OX1 + 2, GY + 1.2], [HX0 - 2, GY + 1.2]]));"
    var dp = [], HX0 = 752, HX1 = 986, HT = 928, OX1 = 1176, OT = 776, PX0 = 1057, PX1 = 1105, PT = 752;
    var SX = 993, SY = 784, SW = 176, SH = 50;                                                    // the name band: centred on the office, on the glazing's edges
//== REPLACE from "    // the office: three ribbons of glazing (seven panes each) under slim sun shades, a ground floor window," to "      F(dp, D.whFrame, frame); F(dp, D.whGlass, glass); F(dp, D.whGlassIn, inside); F(dp, D.whGlassHi, hi);"
    // the office: three ribbons of glazing (six panes each, centred) under slim sun shades, a ground floor
    // window, the staff entrance, the roof plant's louvre
    (function () {
      var frame = "", glass = "", hi = "", blind = "", alu = "", aluLit = "", shade = "", inside = "";
      var HI = [[[1, 9, 5], [4, 4, 4]], [[0, 12, 4], [3, 8, 6], [5, 10, 5]], [[1, 13, 3], [2, 6, 7], [4, 11, 4]]];
      var BL = [[[2, 9], [5, 12]], [[1, 13], [4, 7]], [[3, 7], [5, 10]]];
      var IN = [[[0, 3, 7], [3, 13, 8]], [[2, 14, 9], [5, 4, 6]], [[1, 2, 6], [4, 4, 9]]];
      [844, 886, 928].forEach(function (y, fi) {
        frame += R(993, y, 176, 24);
        for (var k = 0; k < 6; k++) {
          var px = 996.25 + k * 28.75;
          glass += R(px, y + 3, 25.75, 18);
          HI[fi].forEach(function (s) { if (s[0] === k) hi += PG([[px + s[1], y + 3], [px + s[1] + s[2], y + 3], [px + s[1] + s[2] - 7, y + 21], [px + s[1] - 7, y + 21]]); });
          BL[fi].forEach(function (s) { if (s[0] === k) blind += R(px, y + 3, 25.75, s[1]); });
          IN[fi].forEach(function (s) { if (s[0] === k) inside += R(px + s[1], y + 21 - s[2], 9, s[2]); });
        }
        alu += R(990, y - 6, 182, 3.2) + R(990, y + 24, 182, 2.8);
        aluLit += R(990, y - 6, 182, 1.3);
        shade += R(992, y - 2.8, 178, 2.8) + R(992, y + 26.8, 178, 2.2);
      });
      frame += R(994, 973, 46, 24) + R(1046, 970, 34, 36) + R(1114, 968, 30, 38) + R(1063, 756, 36, 17);           // ground floor window, the two entrances, the roof plant's louvre
      glass += R(997, 976, 19, 18) + R(1019, 976, 18, 18) + R(1049, 973, 13, 33) + R(1064, 973, 13, 33) + R(1117, 971, 24, 35);
      hi += PG([[1006, 976], [1011, 976], [1005, 994], [1000, 994]]) + PG([[1055, 973], [1059, 973], [1052, 1006], [1049, 1006], [1049, 989]]) + PG([[1130, 971], [1136, 971], [1124, 1006], [1118, 1006]]);
//== REPLACE from "      F(dp, D.whAlu, alu + R(1127, 758.6, 30, 3) + R(1127, 763.6, 30, 3) + R(1127, 768.6, 30, 3));" to "      F(dp, D.whAluLit, aluLit);"
      F(dp, D.whAlu, alu + R(1066, 758.6, 30, 3) + R(1066, 763.6, 30, 3) + R(1066, 768.6, 30, 3));
