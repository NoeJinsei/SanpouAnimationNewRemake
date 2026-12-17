const fs=require('fs');const dir='C:/Users/RTX4070TI/Desktop/sanpou-hero-remake/shots/site-mock/draft5';
const strip=s=>s.replace(/<svg[\s\S]*?<\/svg>/g,'').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
for(const f of fs.readdirSync(dir).filter(f=>f.endsWith('.html'))){const s=fs.readFileSync(dir+'/'+f,'utf8');
 const g=r=>(s.match(r)||[])[1];
 console.log('##',f);
 console.log(' title:',g(/<title>([^<]*)/));
 console.log(' ogt  :',g(/og:title" content="([^"]*)/));
 console.log(' h1   :',[...s.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map(m=>strip(m[1])).join(' // '));
 const bc=s.match(/<nav[^>]*class="[^"]*(?:breadcrumb|crumb)[^"]*"[\s\S]*?<\/nav>/);
 console.log(' crumb:',bc?strip(bc[0].replace(/<\/li>/g,' > ')):'(none)');
 const ld=[...s.matchAll(/application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m=>m[1]);
 for(const l of ld){try{const j=JSON.parse(l);const t=j['@type']; if(t==='BreadcrumbList')console.log(' ldBC :',j.itemListElement.map(i=>i.name+'='+i.item.replace('https://{{DOMAIN}}','')).join(' > ')); else console.log(' ld   :',t, j.name||'');}catch(e){console.log(' ld parse err',e.message)}}
 console.log(' canon:',g(/rel="canonical" href="([^"]*)/));
}
