// Сетка поверх картинки для снятия координат: node grid.cjs a3 b2 c3 -> a3g.png ...
// Красные линии каждые 100 px (с подписями), синие каждые 50 px.
const s=require(process.env.SHARP||'sharp');
(async()=>{for(const f of process.argv.slice(2)){const m=await s(f+'.jpg').metadata();const W=m.width,H=m.height;let svg=`<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
for(let x=0;x<=Math.max(W,H);x+=50){const c=x%100?'#39f':'#f00';svg+=`<line x1="${x}" y1="0" x2="${x}" y2="${H}" stroke="${c}" opacity=".6"/><line y1="${x}" x1="0" y2="${x}" x2="${W}" stroke="${c}" opacity=".6"/>`;
if(x%100==0)svg+=`<text x="${x+2}" y="12" font-size="12" fill="#f00">${x}</text><text x="2" y="${x+12}" font-size="12" fill="#f00">${x}</text>`;}
svg+='</svg>';await s(f+'.jpg').composite([{input:Buffer.from(svg)}]).png().toFile(f+'g.png');}})();
