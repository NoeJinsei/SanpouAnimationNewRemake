const fs=require('fs');const dir='C:/Users/RTX4070TI/Desktop/sanpou-hero-remake/shots/site-mock/draft5';
fs.mkdirSync('txt',{recursive:true});
for(const f of fs.readdirSync(dir).filter(f=>f.endsWith('.html'))){
 let s=fs.readFileSync(dir+'/'+f,'utf8');
 s=s.replace(/<!--[\s\S]*?-->/g,'').replace(/<script[\s\S]*?<\/script>/g,'').replace(/<style[\s\S]*?<\/style>/g,'').replace(/<svg[\s\S]*?<\/svg>/g,'');
 // body only, drop header/drawer/footer/mobile-bar/cta for page text
 const body=s.replace(/[\s\S]*<body[^>]*>/,'');
 const main=body.replace(/<header class="site-header"[\s\S]*?<\/header>/,"").replace(/<dialog[\s\S]*?<\/dialog>/,"").replace(/<section class="cta-band"[\s\S]*?<\/section>/,"").replace(/<footer[\s\S]*$/,"");
 const t=main.replace(/<\/(p|li|h[1-6]|div|tr|dt|dd|section|th|td)>/g,'\n').replace(/<br\s*\/?>/g,'\n').replace(/<[^>]+>/g,'').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/[ \t]+/g,' ').replace(/\n\s*\n+/g,'\n');
 fs.writeFileSync('txt/'+f.replace('.html','.txt'),t);
}
