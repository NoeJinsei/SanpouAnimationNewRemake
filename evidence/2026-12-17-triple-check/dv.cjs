const fs=require('fs');const n=process.argv[2];const v=JSON.parse(fs.readFileSync('blk-'+n+'.json'));
const base=v[parseInt(process.argv[3]||'0')].b;
function toks(s){return s.replace(/></g,'>\n<').split('\n');}
const bt=toks(base);
v.forEach((x,i)=>{const t=toks(x.b);console.log('--V'+i,x.files.slice(0,3).join(','));
 const sb=new Set(bt),st=new Set(t);
 t.filter(l=>!sb.has(l)).forEach(l=>console.log('  +',l.slice(0,300)));
 bt.filter(l=>!st.has(l)).forEach(l=>console.log('  -',l.slice(0,300)));});
