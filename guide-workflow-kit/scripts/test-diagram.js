const {chromium}=require('playwright');const S='/tmp/claude-0/s/032319374477/scratchpad/wl/';
(async()=>{const b=await chromium.launch();const errs=[];
for(const [n,vp] of [['d',{width:1440,height:900}],['m',{width:390,height:844}]]){
 const p=await b.newPage({viewport:vp});p.on('pageerror',e=>errs.push(n+' '+e.message));p.on('console',m=>{if(m.type()==='error')errs.push(n+' console '+m.text())});
 await p.goto('http://localhost:4321/services/refrigerator-repair/amana-parts-diagram/',{waitUntil:'networkidle'});
 await p.addStyleTag({content:'header,.site-header{display:none!important} polygon[data-part]{stroke:red!important;stroke-width:3!important;fill:rgba(255,0,0,.12)!important}'});
 const cut=await p.$('section.section-cut');await cut.scrollIntoViewIfNeeded();
 const parts=await p.$$eval('polygon[data-part]',a=>a.map(x=>x.dataset.part));console.log(n,'polys',parts.length,'parts',[...new Set(parts)].length);
 await p.waitForTimeout(800);await cut.screenshot({path:S+n+'-all.png'});
 const polys=await p.$$('polygon[data-part="evapfan"]');for(const q of polys){if(await q.isVisible()){await q.click({force:true});break;}}
 if(n==='m'){await p.click('button:has-text("Back · machine compartment")');await p.waitForTimeout(300);const ps=await p.$$('[data-part="relay"]');for(const q of ps){if(await q.isVisible()){await q.click({force:true});break;}}}
 await p.waitForTimeout(400);console.log(n,'card',(await p.$eval('.cut .card',e=>e.innerText)).slice(0,80).replace(/\n/g,' | '));
 await p.close();}
console.log('errors',errs);await b.close();})();
