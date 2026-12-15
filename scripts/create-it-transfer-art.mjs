import sharp from 'sharp';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const target = path.join(root, 'public/images/blog/editorial-covers/it-incident-to-career-proof');
const ink='#182d63', accent='#b64026', paper='#f8ebd6', rule='#b6a488';
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const text=(x,y,lines,size,color=ink,bold=false)=>lines.map((s,i)=>`<text x="${x}" y="${y+i*size*1.3}" font-family="Arial,sans-serif" font-size="${size}" font-weight="${bold?700:400}" fill="${color}">${esc(s)}</text>`).join('');
const stroke=(d,c=ink,w=2)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const steps=[
  {label:'Incident',lines:['A confusing production','issue needs a response.']},
  {label:'Plan',lines:['Break the problem into','a three-step plan.']},
  {label:'Explain',lines:['Describe the plan to','a non-technical client.']},
  {label:'Deliver',lines:['Show how you completed','it by the deadline.']}
];
function render(mobile){
  const w=mobile?480:1000;let s='',h;
  if(mobile){
    s+=text(24,35,['WORKED EXAMPLE'],20,accent,true);
    s+=text(24,70,['Turn an IT incident','into career evidence'],27,ink,true);
    let y=147;
    steps.forEach((v,i)=>{
      s+=`<circle cx="42" cy="${y+18}" r="17" fill="${ink}"/>`;
      s+=text(36,y+25,[String(i+1)],20,paper,true);
      if(i<3)s+=stroke(`M 42 ${y+36} V ${y+107}`,rule,2);
      s+=text(76,y+23,[v.label],25,accent,true);
      s+=text(76,y+54,v.lines,22);
      y+=112;
    });
    s+=text(24,y+17,['Use the story to discuss consulting,','training or HR work.'],20,ink);
    h=y+55;
  }else{
    s+=text(36,38,['WORKED EXAMPLE'],20,accent,true);
    s+=text(36,88,['Turn an IT incident into career evidence'],39,ink,true);
    const step=232;
    steps.forEach((v,i)=>{
      const x=36+i*step;
      s+=`<circle cx="${x+18}" cy="148" r="17" fill="${ink}"/>`;
      s+=text(x+12,155,[String(i+1)],20,paper,true);
      if(i<3)s+=stroke(`M ${x+42} 148 H ${x+step-12} l -8 -6 m 8 6 l -8 6`,rule,2);
      s+=text(x,202,[v.label],26,accent,true);
      s+=text(x,239,v.lines,21);
    });
    s+=stroke('M 36 312 H 964',rule,2);
    s+=text(36,347,['Use the story to discuss consulting, training or HR work.'],22);
    h=380;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="${w}" height="${h}" fill="${paper}"/>${s}</svg>`;
}
for(const mobile of [false,true]){
  await sharp(Buffer.from(render(mobile))).resize({width:mobile?960:1800}).webp({quality:82,effort:6}).toFile(target+(mobile?'-mobile':'')+'.webp');
}
