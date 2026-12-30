import sharp from 'sharp';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const slug = 'is-pharmacy-a-good-career-in-india';
const dir = path.join(root, 'public/images/blog/career-options', slug);
const ink = '#19343a', muted = '#40565a', paper = '#f5f1e7', rule = '#c3c4b4';
const accents = ['#24675f', '#a34c35', '#385f78', '#755d35'];
const fills = ['#e0e9df', '#f1e2d4', '#e0e9ed', '#eee4d0'];
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const measure = (s, size) => [...s].reduce((n,c) => n + (/[ilI.,:;!'| ]/.test(c) ? .34 : /[MW@%₹]/.test(c) ? 1.0 : /[A-Z]/.test(c) ? .76 : .64),0)*size;
function wrap(s,w,size) {
  const lines=[]; let line='';
  for (const word of s.split(/\s+/)) {
    if (line && measure(line+' '+word,size)>w) { lines.push(line); line=word; }
    else line += (line?' ':'')+word;
  }
  if(line) lines.push(line);
  return lines;
}
const rect=(x,y,w,h,fill,stroke='none',r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
const line=(x,y,x2,y2,c=rule)=>`<path d="M ${x} ${y} L ${x2} ${y2}" stroke="${c}" stroke-width="1.5" fill="none"/>`;
function text(x,y,s,w,size,color=ink,bold=false,serif=false) {
  const lines=wrap(s,w,size), leading=size*1.3;
  return {svg:lines.map((v,i)=>`<text x="${x}" y="${y+i*leading}" font-family="${serif?'Georgia,serif':'Arial,sans-serif'}" font-size="${size}" font-weight="${bold?700:400}" fill="${color}">${esc(v)}</text>`).join(''), next:y+lines.length*leading};
}
const designs = [
  {suffix:'at-a-glance-summary', kicker:'PHARMACY CAREERS', title:'Look beyond the college seat', intro:'Four questions to ask before choosing pharmacy.', kind:'grid', items:[
    ['Admissions','Is this seat a good investment?','Check recognition, internships and employer outcomes for this college.'],
    ['Pay','What does the first role pay?','Compare actual local offers by employer and shift pattern.'],
    ['Technology','Which tasks are changing?','Routine transactions can be automated; verification and counselling need judgement.'],
    ['Workload','Does the daily work fit?','A busy counter involves interruptions and responsibility for accuracy.']
  ], end:'Choose a route by the work you want to do.'},
  {suffix:'self-seat-vacancy-paradox-more', kicker:'MAHARASHTRA · 2025–26', title:'Vacant seats and export growth can coexist', intro:'Admissions and exports measure different things.', kind:'stats', items:[
    ['15,936 / 48,878','B.Pharm seats vacant','Reported after the final counselling round in Maharashtra, about 32.6% of the seats offered.'],
    ['815','M.Pharm seats vacant','Reported for the same state and admission cycle.'],
    ['US$30.47 billion','Indian pharma exports','FY 2024–25. Export value does not tell you how many entry-level jobs are available.']
  ], end:'Check placement evidence for the college and role you are considering.'},
  {suffix:'comparison-real-pay-behind-brochure', kicker:'PAY EVIDENCE', title:'Compare pay on the same basis', intro:'Role, location, experience and shifts change the offer.', kind:'rows', items:[
    ['Retail counter','Ask for monthly take-home pay','Confirm hours, deductions and whether registration is required.'],
    ['Hospital pharmacy','Compare the full offer','Check shift allowances, duties and the hospital’s experience requirements.'],
    ['Industry roles','Compare annual compensation','Separate fixed pay from variable pay and ask about training.'],
    ['National reference','₹15,291 per month','Indeed India reported this average from 358 salaries on 29 Nov 2026. It is not a guaranteed starting offer.']
  ], end:'Use current job listings in your city before budgeting.'},
  {suffix:'self-will-pharmacy-replace-pharmacist', kicker:'TASKS AND JUDGEMENT', title:'Which pharmacy tasks can tools assist?', intro:'The task matters more than the job title.', kind:'flow', items:[
    ['01 · Routine handling','Count and label','Dispensing systems can assist with repetitive preparation.'],
    ['02 · First-pass checks','Flag possible interactions','Software can surface alerts for a pharmacist to review.'],
    ['03 · Professional review','Resolve unusual prescriptions','A licensed pharmacist checks ambiguity and documents the decision.'],
    ['04 · Patient conversation','Explain use and side effects','Counselling depends on the patient’s questions and circumstances.']
  ], end:'Build confidence in review, documentation and communication.'},
  {suffix:'comparison-who-should-choose-pharmacy', kicker:'FIT CHECK', title:'Test the assumptions behind your choice', intro:'A convenient admission route can still lead to work that does not fit.', kind:'pairs', items:[
    ['An easy seat','Check college outcomes','Verify recognition, internships and recent hiring by role.'],
    ['Fast salary growth','Check local offers','Compare entry pay with the time and cost of further training.'],
    ['Retail will stay the same','Check changing tasks','Delivery changes the transaction; patient safety still matters.'],
    ['Quiet, uninterrupted work','Observe a shift','Counter work can be busy. Explore quality or regulatory roles if desk work fits better.']
  ], end:'Talk to a practising pharmacist about a typical shift.'},
  {suffix:'asymmetrical-genuinely-better-alternatives-they', kicker:'RELATED PATHS', title:'Which kind of work interests you?', intro:'Compare alternatives by daily tasks and entry requirements.', kind:'grid', items:[
    ['Pharma management','Commercial work','Explore distribution and brand roles. Check whether an MBA is required for the target job.'],
    ['Pharmacovigilance','Medicine safety','Review adverse-event evidence. Check employer requirements for life-science training.'],
    ['Laboratory diagnostics','Sample-based work','Compare laboratory qualifications and the practical testing involved.'],
    ['Licensed pharmacy','Patient-facing care','Consider dispensing, counselling and professional accountability.']
  ], end:'Verify the qualification and registration rules for the role.'}
];
export function render(d,mobile) {
  // Keep the ink readable while varying accents with the subject.
  const palette = /GENAI|GENERATIVE AI|ROLE COMPARISON|TOOL MAP|ENTRY ROUTE|PORTFOLIO PROOF/.test(d.kicker)
    ? { accents:['#315e79','#8d493e','#476e59','#755c37'], fills:['#dce8ed','#f0e0d7','#e0e9de','#eee5d1'] }
    : /FIRST WEEK|MONEY FIRST|SKILL-GAP|DIRECTION TEST|RESKILLING/.test(d.kicker)
    ? { accents:['#356259','#a14c36','#435c78','#755729'], fills:['#dfe9df','#f0dfd3','#e0e7ee','#eee4ce'] }
    : /BCOM|POSTGRADUATE|ENTRY RULES|DECISION TEST|COST AND EVIDENCE|CA OR LAW|LOW-COST|ILLUSTRATIVE BUDGET/.test(d.kicker)
    ? { accents:['#405e79','#99503d','#526849','#745b35'], fills:['#dfe7eb','#efe0d5','#e1e8d9','#eee4d0'] }
    : { accents, fills };
  const colors=palette.accents, shades=palette.fills;
  const W=mobile?320:900, pad=mobile?16:32, inner=W-pad*2;
  let y=pad, svg='';
  function add(x,baseline,s,w,size,color,bold=false,serif=false) {const t=text(x,baseline,s,w,size,color,bold,serif);svg+=t.svg;return t.next;}
  y=add(pad,y+17,d.kicker,inner,mobile?15:18,colors[1],true)+8;
  y=add(pad,y+24,d.title,inner,mobile?25:36,ink,true,true)+8;
  y=add(pad,y+16,d.intro,inner,mobile?16:21,muted)+20;
  const card=(item,x,top,w,i)=>{
    const p=mobile?13:20, tw=w-2*p;
    let parts='', cy=top+p;
    const put=(s,size,c,b=false,ser=false)=>{let t=text(x+p,cy+size,s,tw,size,c,b,ser);parts+=t.svg;cy=t.next+5;};
    if(d.kind==='pairs') {put(item[0],mobile?17:21,colors[i%4],true);put(item[1],mobile?19:24,ink,true,true);}
    else if(d.kind==='stats') {put(item[0],mobile?23:30,colors[i%4],true,true);put(item[1],mobile?18:22,ink,true);}
    else {put(item[0],mobile?15:18,colors[i%4],true);put(item[1],mobile?19:24,ink,true,true);}
    put(item[2],mobile?16:20,muted);
    const h=cy-top+p-4;
    return {h,svg:rect(x,top,w,h,shades[i%4],'none',8)+parts};
  };
  if(d.kind==='bars') {
    const max=d.max || Math.max(...d.items.map(item=>Number(item[1])));
    if(!Number.isFinite(max)||max<=0) throw Error('Bar values must be positive numbers');
    for(let i=0;i<d.items.length;i++) {
      const [label,value,note]=d.items[i];
      y=add(pad,y+(mobile?20:26),label+' · '+value+(d.unit||''),inner,mobile?19:25,ink,true)+4;
      svg+=rect(pad,y,inner,10,shades[i%4],'none',3);
      svg+=rect(pad,y,inner*Number(value)/max,10,colors[i%4],'none',3);
      y+=mobile?17:22;
      if(note) y=add(pad,y+(mobile?16:20),note,inner,mobile?16:20,muted)+8;
      y+=mobile?10:14;
    }
  } else if(d.kind==='grid'||d.kind==='pairs') {
    const cols=mobile?1:2, gap=mobile?12:16, w=(inner-gap*(cols-1))/cols;
    for(let i=0;i<d.items.length;i+=cols) {
      const row=d.items.slice(i,i+cols);
      const cells=row.map((item,j)=>card(item,pad+j*(w+gap),y,row.length===1?inner:w,i+j));
      svg+=cells.map(c=>c.svg).join('');y+=Math.max(...cells.map(c=>c.h))+gap;
    }
  } else {
    for(let i=0;i<d.items.length;i++) {
      const item=d.items[i];
      if(d.kind==='flow' && !mobile) {
        const x=pad+48, tw=inner-48, top=y;
        y=add(x,y+19,item[0],tw,18,colors[i%4],true)+2;
        y=add(x,y+23,item[1],tw,25,ink,true,true)+3;
        y=add(x,y+20,item[2],tw,20,muted)+20;
        svg+=line(pad+15,top+27,pad+15,y-3,rule);
        svg+='<circle cx="'+(pad+15)+'" cy="'+(top+15)+'" r="15" fill="'+colors[i%4]+'"/>';
        svg+=text(pad+8,top+20,String(i+1),22,15,'#ffffff',true).svg;
      } else {
      svg+=line(pad,y,W-pad,y);
      if(d.kind==='stats' || mobile) {
        if(d.kind==='stats') {
          y=add(pad,y+28,item[0],inner,mobile?24:32,colors[i%4],true,true)+2;
          y=add(pad,y+19,item[1],inner,mobile?18:23,ink,true)+3;
          y=add(pad,y+16,item[2],inner,mobile?16:20,muted)+16;
        } else {
          y=add(pad,y+20,item[0],inner,mobile?15:18,colors[i%4],true)+2;
          y=add(pad,y+20,item[1],inner,mobile?19:24,ink,true,true)+2;
          y=add(pad,y+16,item[2],inner,mobile?16:20,muted)+16;
        }
      } else {
        let x=pad, widths=[175,230,inner-405], max=0;
        item.forEach((s,j)=>{let t=text(x,y+27,s,widths[j]-14,j===0?19:20,j===0?colors[i%4]:ink,j<2,j===1);svg+=t.svg;max=Math.max(max,t.next-y);x+=widths[j];});
        y+=max+16;
      }
      }
    }
  }
  y+=4; svg+=line(pad,y,W-pad,y,colors[0]); y+=8;
  y=add(pad,y+18,d.end,inner,mobile?16:20,colors[0],true)+pad;
  return {width:W,height:Math.ceil(y),svg};
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) for(const d of designs) for(const mobile of [false,true]) {
  const r=render(d,mobile);
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${r.width}" height="${r.height}">${rect(0,0,r.width,r.height,paper)}${r.svg}</svg>`;
  await sharp(Buffer.from(svg)).resize({width:r.width*2}).webp({quality:85,effort:6}).toFile(path.join(dir,slug+'-'+d.suffix+(mobile?'-mobile':'')+'.webp'));
}
