const fs=require('fs');const dir='C:/Users/RTX4070TI/Desktop/sanpou-hero-remake/shots/site-mock/draft5';
const strip=s=>s.replace(/<svg[\s\S]*?<\/svg>/g,'').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const pages={};for(const f of fs.readdirSync(dir).filter(f=>f.endsWith('.html')))pages[f]=fs.readFileSync(dir+'/'+f,'utf8');
function idText(f,id){const s=pages[f];if(!s)return null;const re=new RegExp('<([a-z0-9]+)[^>]*\\bid="'+id+'"[^>]*>','i');const m=s.match(re);if(!m)return null;
 // heading inside or element text
 const rest=s.slice(m.index);const h=rest.match(/<h[1-6][^>]*>([\s\S]*?)<\/h[1-6]>/);const own=m[1].match(/^h[1-6]$/i)?strip(rest.match(/>([\s\S]*?)<\/h/)[1]):(h?strip(h[1]):'?');return own;}
const bad=[];const mode=process.argv[2];
for(const f in pages){const s=pages[f];
 for(const m of s.matchAll(/<a\b[^>]*\bhref="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g)){let h=m[1];if(/^(https?:|tel:|mailto:|#$)/.test(h)||!h)continue;
  h=h.replace(/^\//,'');let [file,id]=h.split('#');if(file==='')file=f;if(file==='')file='index.html';
  if(!pages[file]&&!fs.existsSync(dir+'/'+file)){bad.push([f,m[1],'NOFILE']);continue;}
  if(id&&!idText(file,id)&&idText(file,id)!==''){ if(!new RegExp('\\bid="'+id+'"').test(pages[file]||''))bad.push([f,m[1],'NOID']);}
 }}
console.log('broken:',bad.length);bad.forEach(b=>console.log(b.join(' ')));
if(mode==='sitemap'){const s=pages['sitemap.html'];for(const m of s.matchAll(/<a\b[^>]*\bhref="([^"#]*)(?:#([^"]*))?"[^>]*>([\s\S]*?)<\/a>/g)){ if(/shared|^tel|^http/.test(m[1]))continue;const lbl=strip(m[3]);const f=m[1]||'sitemap.html';const t=m[2]?idText(f,m[2]):null;console.log(f+(m[2]?'#'+m[2]:'').padEnd(24),'|',lbl,'|',t??'');}}
