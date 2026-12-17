import fs from 'fs';
const o = JSON.parse(fs.readFileSync('browser-draft5.json','utf8'));
for (const [p,r] of Object.entries(o)) {
  const L=[];
  const c=[...new Set(r.console.map(x=>x.replace(/^\d+ /,'')))]; if(c.length) L.push('CONSOLE '+JSON.stringify(c));
  if(r.failed.length) L.push('FAILED '+JSON.stringify([...new Set(r.failed)]));
  for (const [w,v] of Object.entries(r.overflow)) if (v.sw>v.cw||v.bsw>v.cw||v.wide.length) L.push(`OVERFLOW ${w}: sw=${v.sw} cw=${v.cw} ${JSON.stringify(v.wide)}`);
  const d=r.dom;
  if(d){
    if(d.ld.some(x=>x==='ERR')) L.push('LD ERR');
    const bcl=d.ld.flatMap(x=>(x['@graph']||[x])).filter(x=>x['@type']==='BreadcrumbList').flatMap(x=>x.itemListElement.map(e=>e.name));
    if(JSON.stringify(bcl)!==JSON.stringify(d.bc) && !(p==='index')) L.push(`BC mismatch ld=${JSON.stringify(bcl)} vis=${JSON.stringify(d.bc)}`);
    if(d.lang!=='ja') L.push('lang '+d.lang);
    if(d.brokenImg.length) L.push('BROKENIMG '+JSON.stringify(d.brokenImg));
    const noalt=d.imgs.filter(i=>i.alt===null); if(noalt.length) L.push('NOALT '+JSON.stringify(noalt));
    L.push('title='+d.title+' | h1='+JSON.stringify(d.h1)+' | ogt==title '+(d.ogt===d.title)+' ogd==desc '+(d.ogd===d.desc)+' ogu==canon '+(d.ogu===d.canon)+' robots='+d.robots+' ogi='+d.ogi+' ogia='+d.ogia);
    if(d.anchors.length) L.push('BADANCHOR '+d.anchors);
    if(d.ext.length) L.push('EXT no noopener '+JSON.stringify(d.ext));
    if(d.emptyLinks.length) L.push('EMPTYLINK '+JSON.stringify(d.emptyLinks));
    if(d.emptyBtn.length) L.push('EMPTYBTN '+JSON.stringify(d.emptyBtn));
    L.push('imgs '+JSON.stringify(d.imgs.map(i=>[i.src&&i.src.split('/').pop(),i.alt]))+' main='+d.main+' skip='+d.skip);
    L.push('tel '+JSON.stringify([...new Set(d.tel)])); L.push('hidden '+JSON.stringify([...new Set(d.hidden)]));
    if(d.tables.length) L.push('tables '+JSON.stringify(d.tables));
    L.push('navs '+JSON.stringify(d.dupLandmarks)+' vp='+d.vp);
  }
  console.log('## '+p+'\n'+L.join('\n'));
}
