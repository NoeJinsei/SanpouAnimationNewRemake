/* Loads the film's kit and scene files (read only, from film2v3/js) and hands out the drawings that the scene files keep to themselves:
   the last line of a file is replaced while it is read, nothing on disk is changed. Then loads the pictures of this folder. */
(function () {
  "use strict";
  var FILM = "/film2v3/js/", GIVE = {
    "s1.js": "range:range,strip:strip,home:home,cherry:cherry,bld:bld,row:row,pole:pole,crane:crane,school:school,azalea:azalea,bench:bench,stone:stone,bollard:bollard,daisies:daisies,quarter:quarter,street:street,bank:bank,flats:flats,city:city,viaduct:viaduct,trainArt:trainArt,G:G",
    "s3.js": "carriageway:carriageway,lane:lane,lamp:function(){var a=E.art;E.art=function(k,b,s,d){d();};try{lampArt();}finally{E.art=a;}},fields:fields,tea:tea,drawLand:drawLand,drawRiver:drawRiver,drawViaduct:drawViaduct,arch:function(){var a=E.art;E.art=function(k,b,s,d){d();};try{archArt();}finally{E.art=a;}},train:function(){var a=E.art;E.art=function(k,b,s,d){d();};try{trainArt();}finally{E.art=a;}},mini:function(i){var a=E.art;E.art=function(k,b,s,d){d();};try{miniArt(i);}finally{E.art=a;}},G:G,HAZE:HAZE",
    "s4.js": "printed:printed,land:land,seaFill:seaFill,house:house,fuji:fuji,lay:lay,flow:flow,truckBody:truckBody,ship:ship,mark:mark,runs:runs,point:point,nameArt:nameArt,cardArt:cardArt,cardAt:cardAt,nameAt:nameAt,letter:letter,WORD:WORD,WING:WING,truck:truck,truckAt:truckAt,feel:feel,nose:nose,cards:cards,GAP:GAP,FLOW:FLOW,names:NAME,base:BASE,HUB:HUB,ROUTE:ROUTE,Y:Y,G:G,set:function(T){RUN=null;}",
    "s5.js": "bridge:bridge,shore:shore,launch:launch,lens:lens,TOWERS:TOWERS,HOUSES:HOUSES,HAZEA:HAZEA,HAZEB:HAZEB",
    "kit-sanpou.js": "pane:pane,band:band,roofLine:roofLine,signPanel:signPanel,plant:plant,vent:vent,planting:planting,pipe:pipe,tab:tab,signal:signal,door:door,entrance:entrance,canopy:canopy,vending:vending,bike:bike,guard:guard,board:board,rail:rail,post:post,extinguisher:extinguisher,bin:bin,shine:shine,leaf:leaf,T:T,H:H"
  };
  var LIST = ["glyphs.js", "stage.js", "kit-core.js", "kit-vehicles.js", "kit-handling.js", "kit-air.js", "kit-tower.js", "kit-sanpou.js", "kit-city.js", "kit-nature.js", "kit-port.js", "kit-bay.js", "map-data.js", "s1.js", "s3.js", "s4.js", "s5.js"].map(function (f) { return FILM + f; })
    .concat(["base.js", "heads.js", "offices.js", "area.js", "people.js", "loops.js"]);
  window.GIVEN = {}; window.Film2 = { canvas: { clientHeight: 900 } };
  function next(i) {
    if (i === LIST.length) { Promise.all(["700 40px 'Noto Sans JP'", "500 40px 'Noto Sans JP'"].map(function (f) { return document.fonts.load(f, "板橋出口ITABASHI"); })).then(function () { window.READY = true; }); return; }
    fetch(LIST[i], { cache: "no-store" }).then(function (r) { return r.ok ? r.text() : ""; }).then(function (t) {
      var n = LIST[i].split("/").pop(), at = t.lastIndexOf("})(window)"), s = document.createElement("script");
      if (GIVE[n]) t = t.slice(0, at) + "\n  root.GIVEN[" + JSON.stringify(n.replace(/\.js$/, "").replace("kit-", "")) + "] = {" + GIVE[n] + "};\n" + t.slice(at);
      s.textContent = t + "\n//# sourceURL=" + LIST[i]; document.body.appendChild(s); next(i + 1);
    });
  }
  next(0);
})();
