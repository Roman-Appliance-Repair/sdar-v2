// Контактный лист всех вариантов: node sheet.cjs a1 a2 a3 b1 ... h1  -> sheet.jpg (смотреть глазами, выбирать лучший)
const s=require(process.env.SHARP||'sharp');const n=process.argv.slice(2);
(async()=>{const d=[];for(let i=0;i<n.length;i++){try{d.push({input:await s(n[i]+'.jpg').resize(300,n[i].startsWith('h')?131:300,{fit:'contain',background:'#fff'}).toBuffer(),left:(i%6)*305,top:Math.floor(i/6)*305})}catch(e){console.log('miss',n[i])}}
await s({create:{width:1830,height:Math.ceil(n.length/6)*305,channels:3,background:'#fff'}}).composite(d).jpeg({quality:75}).toFile('sheet.jpg')})();
