import sharp from 'sharp';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

// Worked example for the analytical-careers article. The sketch is illustrative
// and deliberately has no numerical axis or implied measured values.
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const target = path.join(root, 'public/images/blog/generated-r12/3192705481/best-career-for-analytical-thinkers-india-matrix');
const ink = '#243745', paper = '#f4efe3', line = '#b8b0a0', rust = '#a44e36', blue = '#36677a', olive = '#52654a';
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const rect = (x,y,w,h,fill,extra='') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${extra}/>`;
const linePath = (d,color=ink,width=2) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
const text = (x,y,lines,size,color=ink,bold=false,serif=false) => lines.map((s,i) => `<text x="${x}" y="${y+i*size*1.28}" font-family="${serif?'Georgia,serif':'Arial,sans-serif'}" font-size="${size}" font-weight="${bold?700:400}" fill="${color}">${esc(s)}</text>`).join('');
const cases = [
  {name:'Pattern', color:rust, question:['Where does the','spike appear?'], action:['Mark the unusual','period in the report.']},
  {name:'Evidence', color:blue, question:['How reliable is','the report?'], action:['Check the source and','meaning of “late”.']},
  {name:'System', color:olive, question:['Where could the','delay begin?'], action:['Trace dispatch, carrier','and delivery handoffs.']},
  {name:'Decision', color:rust, question:['What should the','team test next?'], action:['Check the dispatch','handoff first.']}
];
function sketch(i,x,y,scale) {
  let s='';
  if(i===0) {
    s+=linePath('M 6 65 H 145 M 6 65 V 8',line,2);
    s+=linePath('M 10 53 L 35 49 L 59 54 L 82 46 L 104 11 L 128 48 L 143 45',blue,3);
    s+=`<circle cx="104" cy="11" r="6" fill="${rust}"/>`;
  } else if(i===1) {
    s+=rect(24,4,69,59,'#e3dfd1',`stroke="${blue}" stroke-width="2"`);
    s+=rect(35,11,69,59,paper,`stroke="${blue}" stroke-width="2"`);
    s+=linePath('M 46 25 H 89 M 46 34 H 82 M 46 43 H 72',blue,2);
    s+=`<circle cx="105" cy="45" r="13" fill="${paper}" stroke="${rust}" stroke-width="3"/>`;
    s+=linePath('M 114 55 L 126 67',rust,4);
  } else if(i===2) {
    for(let j=0;j<3;j++) {
      s+=rect(4+j*49,20,36,36,'#e0e3d7',`stroke="${olive}" stroke-width="2"`);
      s+=linePath(`M ${12+j*49} 38 h 20 M ${22+j*49} 28 v 20`,olive,2);
      if(j<2)s+=linePath(`M ${41+j*49} 38 h 10 l -4 -4 m 4 4 l -4 4`,olive,2);
    }
  } else {
    s+=rect(27,5,82,64,'#e9dfce',`stroke="${rust}" stroke-width="2"`);
    s+=linePath('M 38 19 H 94 M 38 29 H 88 M 38 39 H 73 M 39 53 l 5 5 l 10 -12',rust,2);
    s+=linePath('M 116 20 L 137 20 L 129 12 M 137 20 L 129 28',blue,3);
  }
  return `<g transform="translate(${x} ${y}) scale(${scale})">${s}</g>`;
}
function render(mobile) {
  const w=mobile?480:1000, margin=mobile?24:36;
  let s=text(margin,34,['WORKED EXAMPLE'],mobile?18:20,rust,true);
  if(mobile) {
    s+=text(margin,68,['One delivery report,','four reasoning lenses'],27,ink,true,true);
    s+=text(margin,142,['A team notices more late orders.'],20,blue);
    let y=168;
    cases.forEach((c,i)=>{
      s+=linePath(`M ${margin} ${y} H ${w-margin}`,line,1);
      s+=sketch(i,margin,y+32,.78);
      s+=text(154,y+26,[c.name.toUpperCase()],20,c.color,true);
      s+=text(154,y+52,c.question,23,ink,true);
      s+=text(154,y+116,c.action,22,ink);
      y+=157;
    });
    s+=text(margin,y+24,['Illustrative example · No measured data'],20,blue);
    return {w,h:y+43,s};
  }
  s+=text(margin,76,['One delivery report, four reasoning lenses'],40,ink,true,true);
  s+=text(margin,110,['A team notices more late orders. Each lens asks a different question.'],23,blue);
  const col=(w-2*margin)/4;
  cases.forEach((c,i)=>{
    const x=margin+i*col;
    s+=linePath(`M ${x+8} 138 H ${x+col-10}`,c.color,3);
    s+=text(x+8,169,[c.name.toUpperCase()],20,c.color,true);
    s+=sketch(i,x+14,190,1.08);
    s+=text(x+8,295,c.question,25,ink,true);
    s+=text(x+8,371,c.action,21,ink);
  });
  s+=linePath(`M ${margin} 420 H ${w-margin}`,line,1);
  s+=text(margin,450,['Illustrative example · No measured data'],20,blue);
  return {w,h:470,s};
}
for(const mobile of [false,true]) {
  const {w,h,s}=render(mobile);
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">${rect(0,0,w,h,paper)}${s}</svg>`;
  await sharp(Buffer.from(svg)).resize({width:mobile?960:1800}).webp({quality:82,effort:6}).toFile(target+(mobile?'-mobile':'')+'.webp');
}
