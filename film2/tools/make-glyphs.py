# Outlines (polygons, 1000 units per em, y down, baseline at 0) of the characters painted on things in the film,
# traced from Noto Sans JP Bold (OFL).  python film2/tools/make-glyphs.py  ->  film2/js/glyphs.js
import json
from PIL import Image, ImageDraw, ImageFont
CH = "三豊運輸物流センターSANPOU新潟前橋板橋出口関越自動車道NiigataMaebashiItabashiExitKAN-ETSUEXPWY0123456789 東京神奈川埼玉千葉茨城栃木群馬市方面志木入間営業所本社・倉庫"
PX = 900; PAD = 200
f = ImageFont.truetype(r"C:\Windows\Fonts\NotoSansJP-VF.ttf", PX); f.set_variation_by_axes([760])
asc, _ = f.getmetrics()
def rdp(p, e):
    keep = [False]*len(p); keep[0] = keep[-1] = True; st = [(0, len(p)-1)]
    while st:
        a, b = st.pop(); ax, ay = p[a]; bx, by = p[b]; dx, dy = bx-ax, by-ay; L = (dx*dx+dy*dy)**.5 or 1e-9; m = 0; k = -1
        for i in range(a+1, b):
            d = abs((p[i][0]-ax)*dy-(p[i][1]-ay)*dx)/L if L > 1e-6 else ((p[i][0]-ax)**2+(p[i][1]-ay)**2)**.5
            if d > m: m, k = d, i
        if m > e: keep[k] = True; st += [(a, k), (k, b)]
    return [q for q, z in zip(p, keep) if z]
def trace(im):
    w, h = im.size; px = im.load(); on = lambda x, y: 0 <= x < w and 0 <= y < h and px[x, y] > 127
    nxt = {}
    for y in range(h):
        for x in range(w):
            if on(x, y):
                if not on(x, y-1): nxt.setdefault((x, y), []).append((x+1, y))
                if not on(x+1, y): nxt.setdefault((x+1, y), []).append((x+1, y+1))
                if not on(x, y+1): nxt.setdefault((x+1, y+1), []).append((x, y+1))
                if not on(x-1, y): nxt.setdefault((x, y+1), []).append((x, y))
    out = []
    while nxt:
        s = next(iter(nxt)); p = [s]; c = s
        while True:
            l = nxt[c]; n = l.pop()
            if not l: del nxt[c]
            c = n
            if c == s: break
            p.append(c)
        if len(p) > 12:
            i = max(range(len(p)), key=lambda k: (p[k][0]-p[0][0])**2+(p[k][1]-p[0][1])**2)
            out.append(rdp(p[:i+1], 1.6)[:-1]+rdp(p[i:]+[p[0]], 1.6)[:-1])
    return out
G = {}
for c in dict.fromkeys(CH):
    adv = f.getlength(c); im = Image.new("L", (int(adv)+PAD*2, PX+PAD*2+300), 0); ImageDraw.Draw(im).text((PAD, PAD), c, font=f, fill=255)
    k = 1000/PX; bl = PAD+asc
    G[c] = {"a": round(adv*k), "p": [[round(v*k) for x, y in r for v in (x-PAD, y-bl)] for r in trace(im)]}
s = json.dumps(G, ensure_ascii=False, separators=(",", ":"))
open("film2/js/glyphs.js", "w", encoding="utf8", newline="\n").write("/* outlines traced from Noto Sans JP Bold (OFL) by tools/make-glyphs.py */\nvar F2GLYPHS="+s+";\n")
print(len(G), "glyphs", len(s)//1024, "KB", sum(len(r)//2 for g in G.values() for r in g["p"]), "points")
