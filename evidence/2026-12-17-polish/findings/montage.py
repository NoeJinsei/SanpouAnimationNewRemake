import sys,glob
from PIL import Image
pg=sys.argv[1]; scale=float(sys.argv[2]) if len(sys.argv)>2 else 0.6
fs=sorted(glob.glob(f'shots-draft4/{pg}-draft4-phone-*.jpg'))
ims=[Image.open(f) for f in fs]
n=len(ims); per=int(sys.argv[3]) if len(sys.argv)>3 else 3
for i in range(0,n,per):
    grp=ims[i:i+per]
    W=sum(x.width for x in grp)+10*(len(grp)-1); H=max(x.height for x in grp)
    c=Image.new('RGB',(W,H),'#888'); x=0
    for im in grp: c.paste(im,(x,0)); x+=im.width+10
    c=c.resize((int(W*scale),int(H*scale)))
    c.save(f'findings/tmp/{pg}-{i//per}.jpg',quality=80); print(f'findings/tmp/{pg}-{i//per}.jpg',c.size)
