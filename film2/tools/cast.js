/* test sheet: the cast from several angles. used by still.mjs --hook */
F2S.s1=function(t){var E=F2,P=F2P,c=E.ctx,V=E.V;c.fillStyle=E.vgrad(0,1080,[[0,"#8fe3e6"],[.5,"#d9f6e4"],[.5,"#66c48a"],[1,"#2f9f77"]]);c.fillRect(0,0,V.W,1080);
E.stamp(P.fuji("t",["#7fb4e6","#5f8fd6","#ffffff","#c9dcfa","#bfeee4"]),V.W*.6,560,.5);
E.stamp(P.cloud(1,["#ffffff","#d9eefc","#b9dbf5"]),360,250,.7);E.stamp(P.cloud(2,["#ffffff","#d9eefc","#b9dbf5"]),1500,200,.6);E.stamp(P.cloud(3,["#ffffff","#d9eefc","#b9dbf5"]),1000,160,.5);
var a=E.aim(0,7,-26,0,1.4,0);E.cam(0,7,-26,a[0],a[1],42);
P.truck(-10,6,2.3,{});P.truck(-2.5,0,0,{doors:.0});P.truck(4.5,0,-.6,{doors:1});P.truck(12,5,3.7,{});P.truck(-14,-6,1.57,{roll:t});
P.forklift(1,-8,1.2,{load:function(p,y){P.pallet(p[0],p[1],p[2],y);P.carton(p[0]-.4,p[1]+.14,p[2]-.4,.8,.7,.8,y,true,null,p[0],p[2])}});P.forklift(6,-9,-2.2,{load:function(p){P.roll(p[0],p[1],p[2],.55,1.3)}});
P.carton(9,0,-9,1.4,1,1,.5,true);P.carton(11,0,-9,1.2,.9,.9,-.3);P.roll(-6,0,-9,.6,1.4);
["round","tall","cedar","bush"].forEach(function(k,i){E.stand(P.tree(k,P.GREEN.near,i),-17+i*3,0,-2-i,.028);E.stand(P.tree(k,P.GREEN.mid,i+4),14+i*2.4,0,10,.03);});};
F2T.s2=999;
