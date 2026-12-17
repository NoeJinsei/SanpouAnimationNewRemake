const fs=require('fs');const dir='C:/Users/RTX4070TI/Desktop/sanpou-hero-remake/shots/site-mock/draft5';
const strip=s=>s.replace(/<svg[\s\S]*?<\/svg>/g,'').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const groups={};
for(const f of fs.readdirSync(dir).filter(f=>f.endsWith('.html'))){const s=fs.readFileSync(dir+'/'+f,'utf8');
 for(const m of s.matchAll(/<a\b[^>]*class="([^"]*(?:link-card|card)[^"]*)"[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g)){
  const t=m[3].match(/class="[^"]*(?:title)[^"]*">([\s\S]*?)<\/span>/);
  const k=m[2];(groups[k]??=[]).push({f,cls:m[1],title:t?strip(t[1]):'',text:strip(m[3])});}
 for(const m of s.matchAll(/<a\b[^>]*href="([^"]*)"[^>]*class="([^"]*(?:link-card|card)[^"]*)"[^>]*>([\s\S]*?)<\/a>/g)){
  const t=m[3].match(/class="[^"]*(?:title)[^"]*">([\s\S]*?)<\/span>/);
  (groups[m[1]]??=[]).push({f,cls:m[2],title:t?strip(t[1]):'',text:strip(m[3])});}}
for(const k of Object.keys(groups).sort()){const byText={};groups[k].forEach(c=>(byText[c.text]??=[]).push(c.f.replace('.html','')));
 console.log('==',k, Object.keys(byText).length>1?'<<VARIANTS>>':'');
 for(const t in byText)console.log('   ',byText[t].join(','),'::',t);}
