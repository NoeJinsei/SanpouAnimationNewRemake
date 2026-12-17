const fs=require('fs'),path=require('path');
const dir='C:/Users/RTX4070TI/Desktop/sanpou-hero-remake/shots/site-mock/draft5';
const files=fs.readdirSync(dir).filter(f=>f.endsWith('.html'));
const names=['head-common','header','drawer','cta','cta-recruit','footer','mobile-bar','mobile-bar-recruit','mobile-bar-receiving'];
const out={};
for(const f of files){const s=fs.readFileSync(path.join(dir,f),'utf8');
 for(const n of names){const m=s.match(new RegExp('<!-- shared:'+n+' -->([\\s\\S]*?)<!-- /shared:'+n+' -->'));
  if(!m)continue; let b=m[1].replace(/ aria-current="page"/g,'').replace(/\s+/g,' ').trim();
  (out[n]??={});(out[n][b]??=[]).push(f);}}
for(const n in out){console.log('==',n,Object.keys(out[n]).length,'variants');
 let i=0;for(const b in out[n]){console.log(' V'+(i++),out[n][b].join(','),b.length);}
 fs.writeFileSync('blk-'+n+'.json',JSON.stringify(Object.entries(out[n]).map(([b,f])=>({files:f,b})),null,1));}
