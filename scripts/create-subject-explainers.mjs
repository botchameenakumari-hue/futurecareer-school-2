import sharp from 'sharp';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import fs from 'node:fs/promises';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const output=path.join(root,'public/images/blog/subject-explainers');
await fs.mkdir(output,{recursive:true});
const ink='#23384a', muted='#496678', rust='#a64630', teal='#276c70', paper='#f5efdf', rule='#b7b3a2';
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const txt=(x,y,lines,size=24,color=ink,bold=false,serif=false)=>lines.map((s,i)=>`<text x="${x}" y="${y+i*size*1.27}" font-family="${serif?'Georgia,serif':'Arial,sans-serif'}" font-size="${size}" font-weight="${bold?700:400}" fill="${color}">${esc(s)}</text>`).join('');
const line=(d,c=rule,w=2,extra='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const rect=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
const circ=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const svg=(w,h,s)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">${rect(0,0,w,h,paper)}${s}</svg>`;
function header(m,tag,title){
 return txt(m?24:36,m?34:36,[tag],20,rust,true)+txt(m?24:36,m?70:86,title,m?28:39,ink,true,true);
}
function geology(m){
 const w=m?480:1000;
 let s=header(m,'FIELDWORK',m?['Read a site from','observations']:['Read a site from observations']);
 const section=(x,y,scale)=>{
  let a=`<defs><clipPath id="ground"><rect x="0" y="0" width="560" height="222"/></clipPath></defs>`;
  a+='<g clip-path="url(#ground)">';
  a+=rect(0,0,560,222,'#e2e8dc');
  a+=`<path d="M0 72 Q90 33 160 52 T310 57 T440 34 T560 46 L560 222 H0Z" fill="#d5b58c"/>`;
  a+=`<path d="M0 113 Q90 86 160 105 T310 109 T440 83 T560 97 L560 222 H0Z" fill="#bb846b"/>`;
  a+=`<path d="M0 160 Q90 138 160 149 T310 154 T440 128 T560 142 L560 222 H0Z" fill="#8d9c98"/>`;
  for(let y of [177,190,203,216])a+=line(`M0 ${y} Q90 ${y-18} 160 ${y-8} T310 ${y-4} T440 ${y-30} T560 ${y-17}`,'#667977',1);
  a+=line('M0 133 Q90 110 160 122 T310 124 T440 102 T560 111',teal,3,'stroke-dasharray="8 6"');
  a+=line('M0 72 Q90 33 160 52 T310 57 T440 34 T560 46',ink,3);
  a+='</g>';return `<g transform="translate(${x} ${y}) scale(${scale})">${a}</g>`;
 };
 const notes=[['Map the surface','Record outcrops and locations.'],['Sample the ground','Keep observations with each sample.'],['Interpret the evidence','Explain the site and uncertainties.']];
 if(m){
  s+=section(24,137,.77);s+=txt(24,331,['Dashed line · illustrative groundwater level'],20,teal);
  let y=380;for(const [a,b] of notes){s+=line(`M24 ${y-23} H456`);s+=txt(24,y,[a],25,ink,true)+txt(24,y+30,[b],20,muted);y+=89;}return svg(w,650,s);
 }
 s+=section(36,125,1.02)+txt(36,378,['Dashed line · illustrative groundwater level'],20,teal);
 let y=143;for(const [a,b] of notes){s+=txt(650,y,[a],26,ink,true)+txt(650,y+30,[b.replace(' and uncertainties.','')],20,muted);y+=85;}
 s+=line('M36 417 H964')+txt(36,452,['Different geology roles use the same field record for different questions.'],23,ink);
 return svg(w,485,s);
}
function forensic(m){
 const w=m?480:1000;
 let s=header(m,'DIGITAL FORENSICS',m?['How responsibility','changes by role']:['How responsibility changes by role']);
 const roles=[
  ['Junior analyst',['Prepare images and logs','under senior review.']],
  ['Digital analyst',['Examine mobile or cloud','data and write findings.']],
  ['Senior analyst',['Lead complex cases','and brief legal teams.']],
  ['Practice lead',['Manage a forensic','practice or client work.']]
 ];
 if(m){let y=150;roles.forEach(([a,b],i)=>{let x=24+i*10;s+=rect(x,y,6,88,i%2?teal:rust)+txt(x+19,y+22,[a],25,ink,true)+txt(x+19,y+52,b,21,muted);y+=104;});return svg(w,580,s);}
 roles.forEach(([a,b],i)=>{let x=36+i*234,y=235-i*25;s+=rect(x,y,208,8,i%2?teal:rust)+txt(x,y+41,[a],25,ink,true)+txt(x,y+75,b,20,muted);
 if(i<3)s+=line(`M${x+208} ${y+4} H${x+220} V${y-21} H${x+234}`,rule,2);});
 s+=line('M36 390 H964')+txt(36,425,['A role map of increasing scope. Titles and requirements vary by employer.'],21,muted);
 return svg(w,465,s);
}
function sports(m){
 const w=m?480:1000;
 let s=header(m,'ROLE BOUNDARIES',m?['Different work in','sports science']:['Different work in sports science']);
 const roles=[
 ['Coaching support','Assist with sessions and records.','Works under a lead coach.'],
 ['Performance analysis','Read training and match data.','Build data skills.'],
 ['Fitness training','Guide general exercise.','Refer medical questions.'],
 ['Rehabilitation support','Support exercise within scope.','Refer clinical questions.']
 ];
 if(m){let y=144;for(const [a,b,c] of roles){s+=line(`M24 ${y-19} H456`)+txt(24,y,[a],24,ink,true)+txt(24,y+31,[b],20,muted)+txt(24,y+58,[c],20,teal,true);y+=113;}return svg(w,610,s);}
 s+=txt(36,139,['ROLE'],19,rust,true)+txt(330,139,['WORK'],19,rust,true)+txt(655,139,['BOUNDARY'],19,rust,true);
 let y=158;for(const [a,b,c] of roles){s+=line(`M36 ${y} H964`)+txt(36,y+42,[a],23,ink,true)+txt(330,y+42,[b],21,muted)+txt(655,y+42,[c],20,teal,true);y+=75;}
 return svg(w,480,s);
}
function physics(m){
 const w=m?480:1000;
 let s=header(m,'SKILL CONNECTIONS',m?['Where physics skills','can lead']:['Where physics skills can lead']);
 const lanes=[
 ['Data work',['Add coding and statistics.'],['Try a small data model.']],
 ['Instrumentation',['Use measurement skills.'],['Document a sensor test.']],
 ['Teaching',['Build communication skills.'],['Prepare a lesson sample.']],
 ['Research',['Choose a field to study.'],['Read a paper and frame a question.']]
 ];
 if(m){let y=148;for(const [a,b,c] of lanes){s+=circ(34,y+4,8,teal)+line(`M34 ${y+12} V${y+94}`,rule,2)+txt(56,y+10,[a],25,ink,true)+txt(56,y+40,b,20,muted)+txt(56,y+67,c,20,teal);y+=105;}return svg(w,600,s);}
 s+=rect(36,167,190,186,'#e0e5d8')+txt(52,207,['Physics base'],24,ink,true)+txt(52,242,['Maths, models','and measurement'],21,muted);
 let y=124;for(const [a,b,c] of lanes){s+=line(`M226 260 H260 V${y+27} H298`,rule,2)+circ(298,y+27,5,teal)+txt(316,y+22,[a],25,ink,true)+txt(560,y+22,b,21,muted)+txt(560,y+51,c,21,teal);y+=86;}
 s+=line('M36 480 H964')+txt(36,512,['Examples of small projects to test a direction before choosing a route.'],20,muted);
 return svg(w,545,s);
}
const designs={'geology-field-record':geology,'digital-forensic-roles':forensic,'sports-role-boundaries':sports,'physics-skill-connections':physics};
for(const [name,draw] of Object.entries(designs)){
 for(const mobile of [false,true]){
  const input=Buffer.from(draw(mobile));
  const result=await sharp(input).resize({width:mobile?960:1800}).webp({quality:82,effort:6}).toBuffer();
  if(result.length>250000)throw Error(name+' exceeds image size limit');
  await fs.writeFile(path.join(output,name+(mobile?'-mobile':'')+'.webp'),result);
 }
}
