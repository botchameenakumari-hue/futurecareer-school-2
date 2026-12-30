import sharp from 'sharp';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const out = 'public/images/blog/career-change/sales-to-marketing-career-switch-india';
await mkdir(out, { recursive: true });
const ink = '#173d38', muted = '#52635d', paper = '#f6f2e9', white = '#fffdf8';
const clay = '#b86b51', ochre = '#b78b43', sage = '#789487', blue = '#718da0', rule = '#cfc8b9';
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const t = (x,y,s,size=32,fill=ink,weight=500,anchor='start',spacing=0) =>
  `<text x="${x}" y="${y}" font-family="Arial, Helvetica, sans-serif" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" letter-spacing="${spacing}" fill="${fill}">${esc(s)}</text>`;
const rect = (x,y,w,h,fill='none',stroke='none',rx=0,sw=2) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
const ln = (x1,y1,x2,y2,color=rule,sw=2,dash='') =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${sw}" ${dash?`stroke-dasharray="${dash}"`:''}/>`;
const circ = (x,y,r,fill,stroke='none',sw=2) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
function frame(w,h,inner){
 return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="${paper}"/><path d="M40 40h${w-80}v${h-80}H40z" fill="${white}" stroke="${rule}" stroke-width="2"/>${inner}</svg>`;
}
const laneNames=['Sales enablement','Customer marketing','Product marketing','Growth / demand'];
const laneWork=['Equip the sales team','Grow customer adoption','Shape product positioning','Build measurable campaigns'];
const laneProof=['Playbook or battlecard','Customer story or renewal campaign','Positioning or launch brief','Campaign with funnel measures'];
const laneColor=[sage,ochre,blue,clay];

function summary(m){
 if(!m){
  let s=t(92,112,'FIELD NOTE  /  CAREER TRANSITION',22,clay,700,'start',3)+t(92,195,'Four marketing lanes start with different work',50,ink,700)+t(92,246,'Carry customer judgment forward. Add the skill and proof each role uses.',28,muted);
  s+=ln(92,310,1508,310,rule,2);
  s+=t(92,365,'WHAT SALES ALREADY GIVES YOU',20,clay,700,'start',2)+t(92,408,'Customer insight  ·  objection handling  ·  clear communication',28,ink,600);
  const gap=24, x0=92, cw=334, y=500, ch=300;
  for(let i=0;i<4;i++){
   const x=x0+i*(cw+gap);
   s+=ln(x,y,x+cw,y,laneColor[i],7);
   s+=t(x,y+54,String(i+1).padStart(2,'0'),20,laneColor[i],700);
   s+=t(x,y+100,laneNames[i],27,ink,700);
   s+=t(x,y+150,laneWork[i],22,muted,500);
   s+=t(x,y+210,'BUILD PROOF',18,laneColor[i],700,'start',1.5);
   s+=t(x,y+250,laneProof[i],21,ink,500);
  }
  s+=ln(92,850,1508,850,rule,2);
  s+=t(92,915,'The missing bridge',21,clay,700,'start',1.5);
  s+=t(92,964,'Write for an audience  →  read campaign data  →  learn one lane-relevant tool',28,ink,600);
  s+=t(92,1010,'Test one useful piece before paying for a long course or leaving income.',23,muted);
  return frame(1600,1100,s);
 }
 let s=t(76,118,'FIELD NOTE  /  CAREER TRANSITION',25,clay,700,'start',3)+t(76,192,'Four lanes, four kinds of work',48,ink,700)+t(76,245,'Keep the customer judgment; build the missing skill and proof.',34,muted);
 s+=ln(76,290,1004,290,rule,3);
 s+=t(76,355,'SALES ALREADY GIVES YOU',25,clay,700,'start',2)+t(76,410,'Customer insight, objections,',41,ink,600)+t(76,466,'negotiation and clear speech.',41,ink,600);
 const starts=[535,700,865,1030];
 for(let i=0;i<4;i++){
  const y=starts[i];
  s+=circ(94,y-14,18,laneColor[i]);
  s+=t(94,y-7,String(i+1).padStart(2,'0'),16,'#ffffff',700,'middle');
  s+=ln(114,y-14,150,y-14,laneColor[i],4);
  s+=t(168,y-22,laneNames[i],40,ink,700);
  s+=t(168,y+25,laneWork[i],38,muted,500);
  s+=t(168,y+72,'Proof: '+laneProof[i],36,ink,500);
 }
 s+=ln(76,1190,1004,1190,rule,3);
 s+=t(76,1244,'Next: write, read campaign data, learn a relevant tool.',36,clay,700);
 return frame(1080,1350,s);
}

function laneMap(m){
 if(!m){
  let s=t(92,110,'ROLE MAP  /  CHOOSE THE WORK FIRST',22,ochre,700,'start',3)+t(92,195,'Match the lane to the work you can prove',49,ink,700)+t(92,245,'The title matters less than the daily output and your evidence for it.',27,muted);
  const xs=[92,445,795,1145], widths=[330,330,330,330];
  s+=ln(92,310,1508,310,rule,2)+t(92,356,'LANE',18,muted,700,'start',2)+t(430,356,'CORE WORK',18,muted,700,'start',2)+t(820,356,'FIRST PROOF TO BUILD',18,muted,700,'start',2);
  s+=ln(92,378,1508,378,ink,3);
  for(let i=0;i<4;i++){
   const y=445+i*130;
   s+=rect(92,y-30,10,76,laneColor[i]);
   s+=t(125,y,laneNames[i],24,ink,700);
   const cores=['Sales tools','Customer stories','Positioning','Campaigns + funnel'];
   const proofs=['Playbook / battlecard','Case study / renewal campaign','Positioning / launch brief','Campaign with real measures'];
   s+=t(430,y,cores[i],24,muted,600);
   s+=t(820,y,proofs[i],24,ink,500);
   s+=ln(92,y+36,1508,y+36,rule,2);
  }
  s+=t(92,1005,'Before applying',20,clay,700,'start',2);
  s+=t(92,1010,'Pick one lane. Write for an audience. Read campaign data. Learn one relevant tool.',26,ink,600);
  return frame(1600,1100,s);
 }
 let s=t(76,110,'ROLE MAP  /  CHOOSE THE WORK FIRST',25,ochre,700,'start',3)+t(76,184,'Match the lane to work you can prove',49,ink,700)+t(76,238,'Daily output and evidence matter more than the title.',37,muted);
 s+=ln(76,290,1004,290,ink,3);
 const data=[
  ['SALES ENABLEMENT','Equip sales teams','Playbook or battlecard'],
  ['CUSTOMER MARKETING','Grow customer adoption','Customer story or renewal campaign'],
  ['PRODUCT MARKETING','Shape product positioning','Positioning or launch brief'],
  ['GROWTH / DEMAND','Run measurable campaigns','Campaign with funnel measures']
 ];
 const colors=[sage,ochre,blue,clay];
 for(let i=0;i<data.length;i++){
  const y=388+i*202;
  s+=rect(76,y-45,8,144,colors[i]);
  s+=t(112,y-5,String(i+1).padStart(2,'0'),23,colors[i],700);
  s+=t(185,y-5,data[i][0],35,ink,700);
  s+=t(112,y+46,'WORK',27,muted,700,'start',1.5);
  s+=t(250,y+46,data[i][1],38,ink,500);
  s+=t(112,y+94,'PROOF',27,muted,700,'start',1.5);
  s+=t(250,y+94,data[i][2],36,ink,500);
  s+=ln(76,y+125,1004,y+125,rule,2);
 }
 s+=t(76,1230,'Choose one lane before you rewrite your profile.',36,clay,700);
 return frame(1080,1350,s);
}

function pitch(m){
 if(!m){
  let s=t(92,112,'MAKING THE MOVE  /  TWO AUDIENCES',22,sage,700,'start',3)+t(92,195,'The proof changes with who decides',50,ink,700)+t(92,247,'Inside the company, your work is already known. Outside, show it quickly.',27,muted);
  const x1=92,x2=836;
  s+=ln(92,315,1508,315,rule,2);
  s+=t(x1,385,'INTERNAL MOVE',21,sage,700,'start',2)+t(x2,385,'EXTERNAL MOVE',21,clay,700,'start',2);
  s+=ln(92,414,760,414,sage,5)+ln(836,414,1508,414,clay,5);
  const left=[['START','One real adjacent assignment'],['CONNECT','Tie it to a team outcome'],['ASK','Request a bounded next step']];
  const right=[['START','A small, lane-specific portfolio'],['CONNECT','Show outcomes, not quota alone'],['ASK','Apply to a defined lane']];
  for(let i=0;i<3;i++){
   const y=500+i*150;
   s+=t(x1,y,String(i+1).padStart(2,'0'),20,sage,700);
   s+=t(x1+58,y,left[i][0],17,muted,700,'start',1.5);
   s+=t(x1+58,y+39,left[i][1],25,ink,600);
   s+=ln(x1+58,y+64,x1+620,y+64,rule,2);
   s+=t(x2,y,String(i+1).padStart(2,'0'),20,clay,700);
   s+=t(x2+58,y,right[i][0],17,muted,700,'start',1.5);
   s+=t(x2+58,y+39,right[i][1],25,ink,600);
   s+=ln(x2+58,y+64,x2+620,y+64,rule,2);
  }
  s+=t(92,1000,'Interest opens the conversation. Evidence makes the move credible.',27,ink,700);
  return frame(1600,1100,s);
 }
 let s=t(76,112,'MAKING THE MOVE  /  TWO AUDIENCES',25,sage,700,'start',3)+t(76,186,'The proof changes with who decides',49,ink,700)+t(76,238,'Your team knows your work. New employers need proof.',37,muted);
 const sections=[
  {y:320,c:sage,h:'INTERNAL MOVE',items:['Show one adjacent assignment','Tie it to a team outcome','Ask for a bounded next step']},
  {y:735,c:clay,h:'EXTERNAL MOVE',items:['Show a lane-specific portfolio','Explain outcomes beyond quota','Apply to one defined lane']}
 ];
 for(const section of sections){
  s+=ln(76,section.y,1004,section.y,section.c,7)+t(76,section.y+58,section.h,28,section.c,700,'start',2);
  for(let i=0;i<section.items.length;i++){
   const y=section.y+126+i*86;
   s+=circ(91,y-10,12,section.c)+t(124,y,String(i+1).padStart(2,'0'),25,section.c,700);
   s+=t(205,y,section.items[i],38,ink,600);
   if(i<2)s+=ln(205,y+30,1004,y+30,rule,2);
  }
 }
 s+=t(76,1230,'Use your work as evidence; make the request specific.',36,clay,700); return frame(1080,1350,s);
}

function payModel(m){
 if(!m){
  let s=t(92,112,'PAY STRUCTURE  /  COMPARE THE YEAR',22,clay,700,'start',3)+t(92,195,'The structure changes; compare the full year',47,ink,700)+t(92,247,'Compare realistic annual earnings, not a best month or base salary alone.',27,muted);
  s+=ln(92,315,1508,315,rule,2);
  s+=t(92,385,'SALES',22,sage,700,'start',2)+t(92,455,'BASE  +  VARIABLE COMMISSION',31,ink,700);
  s+=t(92,510,'Monthly earnings can rise or fall with results.',25,muted,500);
  s+=t(836,385,'MARKETING',22,blue,700,'start',2)+t(836,455,'BASE  +  SMALLER BONUS',31,ink,700);
  s+=t(836,510,'Often steadier; terms vary by role and employer.',25,muted,500);
  s+=ln(92,620,1508,620,ink,3);
  s+=t(92,690,'USE A FAIR BASELINE',20,clay,700,'start',2);
  s+=t(92,750,'Last 12 months of actual earnings',29,ink,600);
  s+=t(92,805,'vs the offer’s total compensation',29,ink,600);
  s+=t(92,860,'vs your household’s tolerance for income variability',29,ink,600);
  s+=t(92,1000,'A lower number is not automatically a worse move.',27,muted,700);
  return frame(1600,1100,s);
 }
 let s=t(76,112,'PAY STRUCTURE  /  COMPARE THE YEAR',25,clay,700,'start',3)+t(76,186,'Compare the full year',50,ink,700)+t(76,238,'Pay can differ in variability, not just base salary.',37,muted);
 s+=ln(76,294,1004,294,rule,3);
 s+=t(76,350,'SALES',27,sage,700,'start',2);
 s+=t(76,410,'BASE  +  VARIABLE COMMISSION',39,ink,700);
 s+=t(76,470,'Monthly earnings can rise or fall with results.',37,muted,500);
 s+=ln(76,530,1004,530,rule,3);
 s+=t(76,595,'MARKETING',27,blue,700,'start',2);
 s+=t(76,655,'BASE  +  SMALLER BONUS',39,ink,700);
 s+=t(76,715,'Often steadier; terms vary by role and employer.',37,muted,500);
 s+=ln(76,785,1004,785,ink,3);
 s+=t(76,850,'COMPARE A FAIR YEAR',27,clay,700,'start',2);
 s+=t(76,920,'Last 12 months of actual earnings',38,ink,600);
 s+=t(76,970,'vs the offer’s total compensation',38,ink,600);
 s+=t(76,1020,'vs household tolerance for income variability',36,ink,600);
 s+=t(76,1130,'A lower number is not automatically a worse move.',35,muted,600);
 return frame(1080,1350,s);
}
function mistakes(m){
 const pairs=[
  ['Quota-only resume','Rewrite outcomes around customer insight and marketing work.'],
  ['Course before practice','Make one real piece; test the work before paying.'],
  ['“Marketing” as one target','Choose the lane that matches your sales evidence.'],
  ['Wait for a vacancy','Ask for one bounded assignment in your current role.']
 ];
 if(!m){
  let s=t(92,112,'DECISION CHECK  /  AVOID THE COSTLY DETOUR',22,clay,700,'start',3)+t(92,195,'Replace each shortcut with visible proof',49,ink,700)+t(92,247,'A small test can expose the real skill gap before a costly commitment.',27,muted);
  s+=ln(92,315,1508,315,rule,2)+t(92,365,'TRAP',18,muted,700,'start',2)+t(788,365,'BETTER NEXT MOVE',18,muted,700,'start',2)+ln(92,388,1508,388,ink,3);
  for(let i=0;i<pairs.length;i++){
   const y=470+i*145;
   s+=t(92,y,String(i+1).padStart(2,'0'),20,clay,700);
   s+=t(150,y,pairs[i][0],25,ink,700);
   s+=t(788,y,pairs[i][1],24,muted,500);
   s+=ln(92,y+52,1508,y+52,rule,2);
  }
  s+=t(92,1010,'Choose one lane  →  build proof  →  ask for the move.',27,clay,700);
  return frame(1600,1100,s);
 }
 let s=t(76,112,'DECISION CHECK  /  AVOID THE COSTLY DETOUR',24,clay,700,'start',2)+t(76,186,'Replace each shortcut with proof',47,ink,700)+t(76,238,'Test the work before spending money or leaving income.',37,muted);
 s+=ln(76,290,1004,290,ink,3);
 for(let i=0;i<pairs.length;i++){
  const y=370+i*218;
  s+=t(76,y,String(i+1).padStart(2,'0'),25,clay,700);
  s+=t(156,y,pairs[i][0],40,ink,700);
  s+=t(156,y+58,'TRY INSTEAD',27,sage,700,'start',1.5);
  const lines=[
   ['Reframe outcomes around','customer insight and useful work.'],
   ['Create one real piece first;','see if you enjoy the work.'],
   ['Pick the lane that fits your','experience and strengths.'],
   ['Ask for one bounded task','inside your current role.']
  ][i];
  s+=t(156,y+105,lines[0],38,muted,500);
  s+=t(156,y+151,lines[1],38,muted,500);
  s+=ln(76,y+174,1004,y+174,rule,2);
 }
 s+=t(76,1260,'Pick one lane  →  build proof  →  ask for the move.',36,clay,700);
 return frame(1080,1350,s);
}

const visuals=[
 ['sales-to-marketing-career-switch-india-at-a-glance-summary',summary],
 ['sales-to-marketing-career-switch-india-comparison-real-marketing-lanes-sales',laneMap],
 ['sales-to-marketing-career-switch-india-asymmetrical-pitching-internally-externally',pitch],
 ['sales-to-marketing-career-switch-india-stat-pay-incentive-structure-reality',payModel],
 ['sales-to-marketing-career-switch-india-mistakes-mistakes-waste-months',mistakes],
];
for (const [name,draw] of visuals){
 for (const mobile of [false,true]){
  const svg=draw(mobile);
  const buf=await sharp(Buffer.from(svg)).webp({quality:82,effort:6}).toBuffer();
  await sharp(buf).toFile(join(out,name+(mobile?'-mobile':'')+'.webp'));
  const meta=await sharp(buf).metadata();
  console.log(name+(mobile?'-mobile':'')+'.webp',meta.width+'x'+meta.height,Math.round(buf.length/1024)+'KB');
 }
}


const pagePath='src/pages/blog/career-change/sales-to-marketing-career-switch-india/index.astro';
let page=await readFile(pagePath,'utf8');
const descriptions={
 'sales-to-marketing-career-switch-india-at-a-glance-summary': ['Map linking four marketing roles to their core work and first proof from sales experience','Four marketing lanes and their first proof'],
 'sales-to-marketing-career-switch-india-comparison-real-marketing-lanes-sales': ['Comparison of four marketing lanes by core work and first portfolio proof','Choose a marketing lane by its work and proof'],
 'sales-to-marketing-career-switch-india-asymmetrical-pitching-internally-externally': ['Sequence for an internal move and external applications, with different evidence for each','Internal and external career moves need different proof'],
 'sales-to-marketing-career-switch-india-stat-pay-incentive-structure-reality': ['Diagram comparing sales base plus variable commission with marketing base and a smaller bonus','Compare career moves using full-year compensation'],
 'sales-to-marketing-career-switch-india-mistakes-mistakes-waste-months': ['Four common sales-to-marketing shortcuts paired with practical evidence-building actions','Avoid costly career-switch shortcuts'],
};
for(const [name,[alt,title]] of Object.entries(descriptions)){
 const re=new RegExp('<img src="([^\"]+/'+name+'\\.webp)" alt="[^\"]*" title="[^\"]*" width="1600" height="1000" loading="lazy" decoding="async" \\/>');
 if(page.includes(name+'-mobile.webp')) continue;
 const match=page.match(re);
 if(!match) throw new Error('Expected one existing figure image for '+name);
 const src=match[1];
 const html='<picture><source media="(max-width: 640px)" srcset="'+src.slice(0,-5)+'-mobile.webp" type="image/webp" width="1080" height="1350" /><img src="'+src+'" alt="'+alt+'" title="'+title+'" width="1600" height="1100" loading="lazy" decoding="async" /></picture>';
 page=page.replace(re,html);
}
await writeFile(pagePath,page);

