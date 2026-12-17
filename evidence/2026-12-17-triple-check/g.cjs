const fs=require('fs');const dir='C:/Users/RTX4070TI/Desktop/sanpou-hero-remake/shots/site-mock/draft5';
const re=new RegExp(process.argv[2],'g');const L=+process.argv[3]||12;const R=+process.argv[4]||12;const count={};
const raw=process.argv[5]==='raw';
for(const f of fs.readdirSync(dir).filter(f=>f.endsWith('.html'))){let s=fs.readFileSync(dir+'/'+f,'utf8');
 if(!raw){s=s.replace(/<!--[\s\S]*?-->/g,'').replace(/<script[\s\S]*?<\/script>/g,'').replace(/<svg[\s\S]*?<\/svg>/g,'').replace(/<[^>]+>/g,'').replace(/\s+/g,' ');}
 for(const m of s.matchAll(re)){const c=s.slice(Math.max(0,m.index-L),m.index+m[0].length+R);console.log(f.replace('.html','')+': '+c);}}
