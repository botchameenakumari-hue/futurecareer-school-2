import fs from 'node:fs/promises';
import sharp from 'sharp';
import path from 'node:path';

// Worked examples use the hypothetical budgets explicitly stated in each article.
const examples = [
  ['business-analyst-budget', 300000],
  ['finance-partner-budget', 400000],
  ['cfa-mba-budget', 500000],
  ['bba-courses-budget', 200000]
];
const out='public/images/blog/subject-explainers';
await fs.mkdir(out,{recursive:true});
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const money=n=>'₹'+n.toLocaleString('en-IN');
const rect=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
const text=(x,y,s,size,c,b=false,serif=false)=>`<text x="${x}" y="${y}" font-family="${serif?'Georgia,serif':'Arial,sans-serif'}" font-size="${size}" font-weight="${b?700:400}" fill="${c}">${esc(s)}</text>`;
const ink='#283c3c',green='#32675f',muted='#50615d',rust='#a45438',paper='#f5f0e5',track='#d9dfd4';
function draw(total,mobile){
 const w=mobile?480:1000,h=mobile?610:540,p=mobile?24:36;
 let s=rect(0,0,w,h,paper);
 s+=text(p,36,'WORKED EXAMPLE',mobile?22:20,rust,true);
 s+=text(p,mobile?73:82,'Compare course spending',mobile?28:39,ink,true,true);
 s+=text(p,mobile?108:117,'Hypothetical education budget: '+money(total),mobile?21:24,muted);
 const cases=[10,20];
 for(let i=0;i<2;i++){
  let pct=cases[i],cost=total*pct/100,remaining=total-cost;
  let y=mobile?155+i*215:170+i*145;
  let width=mobile?w-2*p:600;
  s+=text(p,y,`${pct}% for the course · ${money(cost)}`,mobile?22:25,ink,true);
  s+=rect(p,y+17,width,20,track)+rect(p,y+17,width*pct/100,20,green);
  s+=text(p,y+(mobile?70:68),'Left in the budget',mobile?22:22,muted);
  s+=text(p,y+(mobile?102:98),money(remaining),mobile?25:25,green,true);
  if(!mobile)s+=text(690,y+40,'Course share',20,muted)+text(690,y+68,pct+'% of total',21,green,true);
 }
 s+=rect(p,h-46,w-2*p,1,'#b9c3b8');
 s+=text(p,h-17,'Example amounts only. Actual fees vary.',mobile?22:20,muted);
 return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">${s}</svg>`;
}
for(const [name,total] of examples)for(const mobile of [false,true]){
 const image=await sharp(Buffer.from(draw(total,mobile))).resize({width:mobile?960:1800}).webp({quality:82,effort:6}).toBuffer();
 if(image.length>250000)throw Error(name+' exceeds size budget');
 await fs.writeFile(path.join(out,name+(mobile?'-mobile':'')+'.webp'),image);
}
