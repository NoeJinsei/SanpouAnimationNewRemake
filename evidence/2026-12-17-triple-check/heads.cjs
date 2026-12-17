const fs=require('fs');const dir='C:/Users/RTX4070TI/Desktop/sanpou-hero-remake/shots/site-mock/draft5';
const strip=s=>s.replace(/<svg[\s\S]*?<\/svg>/g,'').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
for(const f of fs.readdirSync(dir).filter(f=>f.endsWith('.html'))){let s=fs.readFileSync(dir+'/'+f,'utf8');
 s=s.replace(/<dialog[\s\S]*?<\/dialog>/,'').replace(/<footer[\s\S]*$/,'');
 console.log('##',f);
 for(const m of s.matchAll(/<(section|div|article|h[1-6])\b[^>]*\bid="([^"]+)"[^>]*>/g)){ if(/^(main|siteHeader|ctaTitle|mobileBar)$/.test(m[2]))continue;
  const rest=s.slice(m.index+m[0].length,m.index+m[0].length+3000);const h=/^h/.test(m[1])?strip(rest.split(/<\/h/)[0]):((rest.match(/<h[1-6][^>]*>([\s\S]*?)<\/h[1-6]>/)||[])[1]);
  console.log('  #'+m[2].padEnd(22),m[1].padEnd(8),strip(h||''));}}
