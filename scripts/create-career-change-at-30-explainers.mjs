import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';

const output = 'public/images/blog/career-change/career-change-at-30-india';
await mkdir(output, { recursive: true });
const c = {
  paper: '#f3f0e8', card: '#fbfaf6', ink: '#183a3a', text: '#263b3a',
  muted: '#526765', rule: '#c9c9bd', rust: '#a94f35', olive: '#64744f',
  blue: '#52768a', paleRust: '#f0e1d9', paleOlive: '#e6e9de', paleBlue: '#e2eaec',
};
const esc = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const tx = (x,y,s,size=40,fill=c.ink,weight=500,anchor='start',family='Arial, Helvetica, sans-serif') =>
  `<text x="${x}" y="${y}" font-family="${family}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" fill="${fill}">${esc(s)}</text>`;
const multi = (x,y,items,size=40,fill=c.ink,weight=500,leading=size*1.2) =>
  items.map((item,i)=>tx(x,y+i*leading,item,size,fill,weight)).join('');
const rect = (x,y,w,h,fill=c.card,stroke=c.rule,rx=18,sw=2) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
const line = (x1,y1,x2,y2,color=c.rule,sw=2) =>
  `<path d="M${x1} ${y1}H${x2}" fill="none" stroke="${color}" stroke-width="${sw}"/>`;
const circle = (x,y,r,fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const svg = (w,h,body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="${c.paper}"/>${body}</svg>`;
const serif = 'Georgia, Times New Roman, serif';

function header(title, subtitle, mobile, mobileTitle=title) {
  const x = mobile ? 64 : 88;
  const titleSize = mobile ? 58 : 64;
  const subSize = 31;
  return tx(x, mobile ? 100 : 112, mobile ? mobileTitle : title, titleSize, c.ink, 700, 'start', serif) +
    (mobile ? '' : tx(x, 170, subtitle, subSize, c.muted, 400));
}

const data = [
  { n:'01', label:'ROLE FIT', a:'Bad quarter or a year-long mismatch?', b:'Separate fatigue from a lasting mismatch.', color:c.blue, pale:c.paleBlue },
  { n:'02', label:'YOUR CONTEXT', a:'What can your budget support?', b:'Count fixed costs before setting pace.', color:c.rust, pale:c.paleRust },
  { n:'03', label:'LOCAL DEMAND', a:'Is this work wanted where you are?', b:'Check local job posts; speak to workers.', color:c.olive, pale:c.paleOlive },
  { n:'04', label:'STAYING POWER', a:'Does the work reward judgment?', b:'Look past this year’s market heat.', color:c.ink, pale:'#e6e9e7' },
];
function checkpoints(mobile) {
 let s=header('Four checks before a career move','Use evidence from your work, budget and local market.',mobile,'Four checks before a move');
 if(mobile){const q=['Bad quarter or lasting mismatch?','Can your budget support a move?','Is this skill wanted nearby?','Will this work stay valuable?'];const d=['Separate fatigue from mismatch.','Count fixed costs before setting pace.','Check local job posts and ask workers.','Look beyond this year’s market heat.'];
 data.forEach((v,i)=>{const y=155+i*318;s+=rect(64,y,952,286,c.card,v.color,20,3)+rect(64,y,16,286,v.color,v.color,8,0);s+=tx(112,y+58,v.n,48,v.color,700)+tx(230,y+58,v.label,48,c.ink,700);s+=tx(112,y+132,q[i],48,c.text,700)+tx(112,y+204,d[i],48,c.muted,400)});
 s+=rect(64,1450,952,112,c.ink,c.ink,18,0)+tx(100,1520,'If unsure, test smaller first.',48,'#fff',700);return svg(1080,1600,s)}
 const points=[[88,250],[820,250],[88,620],[820,620]];data.forEach((d,i)=>{const [x,y]=points[i];s+=rect(x,y,690,320,c.card,d.color,22,3)+rect(x,y,14,320,d.color,d.color,8,0);s+=tx(x+42,y+68,d.n,30,d.color,700)+tx(x+102,y+68,d.label,27,d.ink,700);s+=tx(x+42,y+145,d.a,32,c.text,600)+tx(x+42,y+205,d.b,28,c.muted,400)});s+=line(88,1000,1512,1000,c.rule,3)+tx(88,1060,'If two checks are uncertain, reduce the risk: test smaller first.',34,c.rust,700);return svg(1600,1120,s);
}

const compare = [
  {label:'What you carry', left:'A first field to explore', right:'Skills and experience to reuse'},
  {label:'What you must cover', left:'More room for wrong turns', right:'Plan around EMI, care, family'},
  {label:'How to test', left:'Try more than one field', right:'Test before changing income'},
];
function comparison(mobile) {
 let s=header('Same move. Different constraints.','Build the plan around the commitments you actually have.',mobile,'Compare real constraints');
 if(mobile){compare.forEach((d,i)=>{const y=178+i*400;s+=tx(68,y+48,'0'+(i+1)+'  /  '+d.label.toUpperCase(),48,c.rust,700);s+=rect(64,y+65,952,145,i%2?c.paleBlue:c.paleOlive,c.rule,18,2);s+=tx(94,y+116,'FRESHER',48,c.blue,700)+tx(94,y+174,d.left,48,c.text,600);s+=rect(64,y+225,952,145,c.paleRust,c.rule,18,2);s+=tx(94,y+276,'CHANGE AROUND 30',48,c.rust,700)+tx(94,y+334,d.right,48,c.text,600)});s+=tx(68,1468,'Use experience; plan around fixed costs.',48,c.ink,700);return svg(1080,1530,s)}
 const x0=88,y0=250,widths=[310,520,594],xs=[x0,x0+310,x0+830],rowH=210;s+=rect(x0,y0,1336,95,c.ink,c.ink,14,0);s+=tx(xs[0]+26,y0+60,'DECISION',24,'#fff',700);s+=tx(xs[1]+26,y0+60,'FRESHER',24,'#fff',700);s+=tx(xs[2]+26,y0+60,'CHANGE AROUND 30',24,'#fff',700);compare.forEach((d,i)=>{const y=y0+95+i*rowH;s+=rect(x0,y,1336,rowH,c.card,c.rule,0,2);s+=tx(xs[0]+26,y+74,d.label.toUpperCase(),23,c.rust,700);s+=tx(xs[1]+26,y+74,d.left,30,c.text,600);s+=tx(xs[2]+26,y+74,d.right,30,c.text,600);if(i<compare.length-1){s+=line(xs[1],y+rowH,xs[1]+widths[1],y+rowH,c.rule,2);s+=line(xs[2],y+rowH,xs[2]+widths[2],y+rowH,c.rule,2)}});s+=tx(88,1085,'At 30, keep the experience. Design the test around the obligations.',31,c.ink,700);return svg(1600,1120,s);
}

function money(mobile){
 let s=header('Budget the runway. Calculate EMI.','Reference ranges are not personal targets.',mobile,'Budget your runway');const bands=[{n:'3–6',label:'MONTHS',desc:'Salaried baseline',color:c.blue,pale:c.paleBlue},{n:'6–9',label:'MONTHS',desc:'With dependent parents',color:c.olive,pale:c.paleOlive},{n:'9–12',label:'MONTHS',desc:'Variable income',color:c.rust,pale:c.paleRust}];
 if(mobile){bands.forEach((d,i)=>{const y=178+i*188;s+=rect(64,y,952,158,d.pale,c.rule,18,2);s+=tx(96,y+70,d.n,62,d.color,700,'start',serif)+tx(96,y+128,d.label,48,d.color,700)+tx(365,y+102,d.desc,48,c.text,600)});s+=rect(64,770,952,300,c.card,c.ink,18,3);s+=tx(100,835,'YOUR BUDGET CHECK',48,c.rust,700);s+=tx(100,915,'All monthly EMIs ÷ take-home',48,c.ink,700);s+=tx(100,975,'pay × 100 = EMI share (%)',48,c.ink,700);s+=rect(64,1095,952,590,c.ink,c.ink,18,0);s+=tx(100,1165,'THE LENDER’S LENS',48,'#f2c7ad',700);s+=tx(100,1235,'RBI FAQ: about 55–60% of monthly',48,'#fff',500);s+=tx(100,1295,'disposable/surplus income may be',48,'#fff',500);s+=tx(100,1355,'available for loan repayment.',48,'#fff',500);s+=tx(100,1415,'Some lenders use gross income.',48,'#fff',500);s+=line(100,1450,980,1450,'#607674',3);s+=tx(100,1520,'Eligibility is not a budget target.',48,'#dce3dd',600);return svg(1080,1720,s)}
 bands.forEach((d,i)=>{const x=88+i*490;s+=rect(x,250,450,260,d.pale,c.rule,20,2);s+=tx(x+36,320,d.n,60,d.color,700,'start',serif);s+=tx(x+36,362,'MONTHS',22,d.color,700);s+=tx(x+36,430,d.desc,26,c.text,600)});s+=rect(88,570,690,440,c.card,c.ink,22,3);s+=tx(128,635,'YOUR BUDGET CHECK',23,c.rust,700);s+=tx(128,720,'All monthly EMIs ÷ take-home pay',36,c.ink,700);s+=tx(128,780,'× 100 = EMI share (%)',36,c.blue,700);s+=tx(128,950,'Use it to test your own budget.',29,c.muted,500);s+=rect(820,570,692,440,c.ink,c.ink,22,0);s+=tx(860,635,'THE LENDER’S LENS',23,'#f2c7ad',700);s+=tx(860,710,'RBI FAQ: about 55–60% of monthly',29,'#fff',500);s+=tx(860,755,'disposable/surplus income may be',29,'#fff',500);s+=tx(860,800,'available for repayment. Some lenders',28,'#fff',500);s+=tx(860,845,'use gross income.',28,'#fff',500);s+=line(860,875,1470,875,'#607674',2);s+=tx(860,930,'Eligibility ≠ your household budget.',28,'#dce3dd',600);s+=tx(88,1082,'Reference ranges: NISM and Finnovate. Lending methods: RBI FAQ.',28,c.muted,500);return svg(1600,1120,s);
}

const paths=[
  {n:'01',name:'Upskill in place',good:['Build an adjacent skill','while earning.'],watch:['Needs visible proof','to unlock the move.'],color:c.blue,pale:c.paleBlue},
  {n:'02',name:'Full pivot',good:['Move to a new field','with a tested plan.'],watch:['Rebuild credibility','in the new lane.'],color:c.rust,pale:c.paleRust},
  {n:'03',name:'Build your own',good:['Turn expertise into','a service or venture.'],watch:['Income can vary;','plan the runway.'],color:c.olive,pale:c.paleOlive},
];
function threePaths(mobile){
 let s=header('Three routes. Different risks.','Choose the route your finances and evidence can support.',mobile,'Three routes, three risks');
 if(mobile){paths.forEach((d,i)=>{const y=150+i*590;s+=rect(64,y,952,570,c.card,d.color,20,3);s+=tx(100,y+58,d.n,48,d.color,700);s+=tx(100,y+125,d.name,54,c.ink,700,'start',serif);s+=line(100,y+150,980,y+150,d.color,5);s+=tx(100,y+205,'BEST FIT',48,d.color,700);s+=multi(100,y+265,d.good,48,c.text,500,58);s+=line(100,y+365,980,y+365,c.rule,3);s+=tx(100,y+420,'WATCH',48,c.rust,700);s+=multi(100,y+480,d.watch,48,c.text,500,56)});return svg(1080,1960,s)}
 paths.forEach((d,i)=>{const x=88+i*490;s+=rect(x,260,450,710,c.card,d.color,22,3);s+=tx(x+32,320,d.n,25,d.color,700);s+=tx(x+32,390,d.name,39,c.ink,700,'start',serif);s+=rect(x+32,445,386,9,d.color,d.color,5,0);s+=tx(x+32,535,'BEST FIT',21,d.color,700);s+=multi(x+32,595,d.good,28,c.text,500,38);s+=line(x+32,720,x+418,720,c.rule,2);s+=tx(x+32,780,'WATCH',21,c.rust,700);s+=multi(x+32,832,d.watch,26,c.text,500,36)});s+=tx(88,1060,'Keep income risk, proof-building and runway in view together.',30,c.ink,700);return svg(1600,1120,s);
}

const steps=[
  {n:'1',title:'Check numbers',desc:['EMI share and essential','costs per month.'],color:c.blue},
  {n:'2',title:'Choose a route',desc:['Build a skill; show','one proof piece.'],color:c.rust},
  {n:'3',title:'Run a small test',desc:['Talk to workers;','test real work.'],color:c.olive},
  {n:'4',title:'Review evidence',desc:['Commit, adjust','or pause.'],color:c.ink},
];
function testPlan(mobile){
 let s=header('Test before you resign','A small experiment can produce evidence without a full leap.',mobile,'Test before resigning');
 if(mobile){steps.forEach((d,i)=>{const y=160+i*310;s+=rect(64,y,952,260,c.card,d.color,20,3);s+=circle(124,y+68,30,d.color);s+=tx(124,y+84,d.n,48,'#fff',700,'middle');s+=tx(188,y+88,d.title,48,c.ink,700);s+=multi(110,y+165,d.desc,48,c.text,500,58);if(i<steps.length-1)s+=line(124,y+262,124,y+290,d.color,4)});s+=tx(64,1450,'Commit when the evidence holds.',48,c.rust,700);return svg(1080,1530,s)}
 const xs=[88,468,848,1228];steps.forEach((d,i)=>{const x=xs[i];s+=rect(x,330,330,520,c.card,d.color,22,3);s+=circle(x+54,390,27,d.color)+tx(x+54,400,d.n,23,'#fff',700,'middle');s+=tx(x+32,485,d.title,29,c.ink,700);s+=multi(x+32,555,d.desc,24,c.text,500,32);if(i<steps.length-1)s+='<path d="M'+(x+338)+' 590h30l-14-12m14 12-14 12" fill="none" stroke="'+c.rust+'" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'});s+=tx(88,960,'Commit only when the money and market evidence hold.',32,c.rust,700);return svg(1600,1120,s);
}

const visuals=[
  ['career-change-at-30-four-checkpoints',checkpoints],
  ['career-change-at-30-fresher-vs-constraints',comparison],
  ['career-change-at-30-emi-runway',money],
  ['career-change-at-30-three-paths',threePaths],
  ['career-change-at-30-test-before-leap',testPlan],
];
for(const [name,draw] of visuals){
  for(const mobile of [false,true]){
    const artwork=draw(mobile);
    const buffer=await sharp(Buffer.from(artwork)).webp({quality:84,effort:6}).toBuffer();
    const suffix=mobile?'-mobile':'';
    const file=join(output,`${name}${suffix}.webp`);
    await sharp(buffer).toFile(file);
    const meta=await sharp(buffer).metadata();
    console.log(`${name}${suffix}: ${meta.width}x${meta.height}, ${Math.round(buffer.length/1024)} KB`);
  }
}


const socialPreview=join(output,'career-change-at-30-india-cover-social.jpg');
await sharp(join(output,'career-change-at-30-india-cover.webp'))
  .extract({ left:0, top:90, width:800, height:420 })
  .resize(1200,630)
  .jpeg({ quality:86, mozjpeg:true })
  .toFile(socialPreview);
console.log('social preview: 1200x630 JPEG');
