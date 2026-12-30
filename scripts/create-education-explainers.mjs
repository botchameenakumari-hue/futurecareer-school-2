import fs from 'node:fs/promises';
import sharp from 'sharp';
const out='public/images/blog/subject-explainers';
const ink='#243b3b',sub='#4b605d',accent='#a54e36',teal='#32675f',pale='#e0e8dd',paper='#f6efe2',white='#fffaf2',rule='#a7b9ae';
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;');
const rect=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
const measure=(s,z)=>[...s].reduce((n,c)=>n+(/[ilI.,:;'!| ]/.test(c)?.4:/[MW@%₹]/.test(c)?1.1:/[A-Z]/.test(c)?.82:.71),0)*z;
function words(x,y,s,w,z,c,b=false,serif=false){let lines=[],l='';for(const t of s.split(/\s+/)){if(l&&measure(l+' '+t,z)>w){lines.push(l);l=t}else l+=(l?' ':'')+t;}if(l)lines.push(l);let h=z*1.36;return {h:lines.length*h,svg:lines.map((t,i)=>`<text x="${x}" y="${y+z+i*h}" font-family="${serif?'Georgia,serif':'Arial,sans-serif'}" font-size="${z}" font-weight="${b?700:400}" fill="${c}">${esc(t)}</text>`).join('')};}
function graphic(name,m){
 const w=m?480:1000,p=m?24:36,inner=w-2*p,z=m?24:25;let y=p,s='';
 function add(t,gap=0){s+=t.svg;y+=t.h+gap;}
 function header(tag,title){add(words(p,y,tag,inner,m?24:25,accent,true),7);add(words(p,y,title,inner,m?30:39,ink,true,true),16);}
 if(name==='placement-offer-distribution'){
  header('ILLUSTRATIVE BATCH','Why the highest offer can mislead');
  add(words(p,y,'Nine offers sorted by CTC in lakh per year',inner,z,sub),14);
  let values=[4,4,4.5,5,5,5.5,6,7,48],maxBar=inner-(m?70:130);
  for(let i=0;i<values.length;i++){let v=values[i],h=m?41:43;
   if(i===4)s+=rect(p,y,inner,h,pale);
   s+=words(p+4,y+3,String(v),62,z,i===4?teal:ink,true).svg;
   s+=rect(p+68,y+12,maxBar*v/48,16,i===8?accent:teal);
   y+=h+3;
  }
  y+=8;add(words(p,y,'Median 5 LPA · Average about 9.9 LPA · Highest 48 LPA',inner,z,ink,true),6);
  add(words(p,y,'The median is the fifth offer. One large offer raises the average.',inner,z,sub));
 } else if(name==='placement-denominator'){
  header('ILLUSTRATIVE BATCH','The denominator changes the result');
  add(words(p,y,'A batch has 200 students. Of these, 140 register and 140 receive offers.',inner,z,sub),18);
  for(const [label,ratio,detail] of [['Registered students',1,'140 ÷ 140 = 100%'],['Whole graduating batch',.7,'140 ÷ 200 = 70%']]){
   add(words(p,y,label,inner,z,teal,true),4);
   s+=rect(p,y,inner,22,pale)+rect(p,y,inner*ratio,22,teal);y+=29;
   add(words(p,y,detail,inner,z,ink,true),18);
  }
  add(words(p,y,'Ask which group the placement percentage counts.',inner,z,sub));
 } else {
  let rows=name==='trade-selection'?[
   ['Check eligibility','Read the current state or institute admission notice for your trade.'],
   ['Check local work','Look for employers and apprenticeships that use the trade.'],
   ['Try the work','Compare the practical tasks with your interests and strengths.'],
   ['Plan the next step','Ask about apprenticeship, advanced training and further study.']
  ]:[
   ['Ask first','Ask what work your child enjoys and what feels uncertain.'],
   ['Build a shortlist','Use an assessment as one input alongside interests and schoolwork.'],
   ['Check demand together','Read job postings and talk to people doing the work.'],
   ['Try a small project','Agree on one practical task before committing to a costly course.']
  ];
  header(name==='trade-selection'?'ITI TRADE CHOICE':'FAMILY CAREER GUIDANCE',name==='trade-selection'?'Before choosing a trade':'A conversation that leads to a test');
  for(let i=0;i<rows.length;i++){let [label,body]=rows[i],indent=m?45:60;
   s+=rect(p,y,inner,1,rule)+rect(p+3,y+12,34,34,teal)+words(p+10,y+12,String(i+1),25,24,white,true).svg;
   let l=words(p+indent,y+8,label,inner-indent,z,teal,true);s+=l.svg;
   let b=words(p+indent,y+8+l.h+3,body,inner-indent,z,ink);s+=b.svg;y+=l.h+b.h+24;
  }
 }
 return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${Math.ceil(y+p)}">${rect(0,0,w,Math.ceil(y+p),paper)}${s}</svg>`;
}
await fs.mkdir(out,{recursive:true});
for(const name of ['placement-offer-distribution','placement-denominator','trade-selection','family-conversation'])for(const m of [false,true]){
 let buf=await sharp(Buffer.from(graphic(name,m))).resize({width:m?960:1800}).webp({quality:82,effort:6}).toBuffer();
 if(buf.length>250000)throw Error(name+' exceeds budget');
 await fs.writeFile(out+'/'+name+(m?'-mobile':'')+'.webp',buf);
}
