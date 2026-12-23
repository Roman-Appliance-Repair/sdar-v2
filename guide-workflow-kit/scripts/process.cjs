// Нарезка и выкладка картинок гайда. Отредактируйте CONFIG и запустите из папки с *.jpg:
//   SHARP=/path/to/sdar-v2/node_modules/sharp node process.cjs
const s=require(process.env.SHARP||'sharp');
const REPO='/home/user/sdar-v2';
const CONFIG={
  prefix:'amana-refrigerator',                       // -> public/images/guides/<prefix>/
  heroDir:'services/refrigerator-repair/amana-parts-diagram', // -> public/images/<heroDir>/
  views:{ // ключ вида: [файл, [x,y,w,h] = viewBox в координатах исходника, блюр-участки [[x,y,w,h],...]]
    front:['a3',[260,90,710,900],[]],
    freezer:['b3',[100,100,830,830],[]],
    machine:['c3',[240,0,540,900],[[445,700,50,65]]],   // размыть наклейку с текстом
  },
  pairs:{gasket:['gc','gn'],coil:['cc','cn'],evap:['ec','en'],evapfan:['fc','fn']}, // ключ = ключ детали в negParts!
  hero:'h2',
};
const G=`${REPO}/public/images/guides/${CONFIG.prefix}`,H=`${REPO}/public/images/${CONFIG.heroDir}`;
const fs=require('fs');fs.mkdirSync(G,{recursive:true});fs.mkdirSync(H,{recursive:true});
(async()=>{
for(const [k,[f,[x,y,w,h],blur]] of Object.entries(CONFIG.views)){
  const c=[];for(const [bx,by,bw,bh] of blur)c.push({input:await s(f+'.jpg').extract({left:bx,top:by,width:bw,height:bh}).blur(9).toBuffer(),left:bx,top:by});
  const B=await s(await s(f+'.jpg').composite(c).toBuffer()).extract({left:x,top:y,width:w,height:h}).toBuffer();
  await s(B).resize(Math.round(w*1.5)).webp({quality:82}).toFile(`${G}/cutaway-${k}.webp`);
  await s(B).webp({quality:80}).toFile(`${G}/cutaway-${k}-960.webp`);
  await s(B).resize(Math.round(w*1.5)).jpeg({quality:82,mozjpeg:true}).toFile(`${G}/cutaway-${k}.jpg`);
  console.log(k,'baseSize',[Math.round(w*1.5),Math.round(h*1.5)],'viewBox',[x,y,w,h]);}
for(const [k,[a,b]] of Object.entries(CONFIG.pairs)){
  await s(a+'.jpg').resize(760,570,{fit:'cover'}).webp({quality:78}).toFile(`${G}/${k}-clean.webp`);
  await s(b+'.jpg').resize(760,570,{fit:'cover'}).webp({quality:78}).toFile(`${G}/${k}-neglected.webp`);}
const h=CONFIG.hero+'.jpg';
await s(h).resize(1920,840,{fit:'cover'}).webp({quality:80}).toFile(`${H}/hero.webp`);
await s(h).resize(1920,840,{fit:'cover'}).jpeg({quality:80,mozjpeg:true}).toFile(`${H}/hero.jpg`);
for(const w of [960,640]){await s(h).resize(w,Math.round(w*840/1920),{fit:'cover'}).webp({quality:78}).toFile(`${H}/hero-${w}.webp`);
  await s(h).resize(w,Math.round(w*840/1920),{fit:'cover'}).jpeg({quality:78,mozjpeg:true}).toFile(`${H}/hero-${w}.jpg`);}
})();
