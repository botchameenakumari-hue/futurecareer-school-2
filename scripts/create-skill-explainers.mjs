import fs from 'node:fs/promises';
import sharp from 'sharp';

// Illustrative examples use the concepts and prompts in the corresponding articles.
const out='public/images/blog/subject-explainers';
const ink='#293b39',muted='#52625c',green='#35675d',rust='#9b5039',paper='#f5efe2',line='#b9c5b7',light='#e1e8dc',white='#fffaf0';
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const rect=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
const measure=(s,z)=>[...s].reduce((n,c)=>n+(/[ilI.,:;'!| ]/.test(c)?.4:/[MW@%₹]/.test(c)?1.1:/[A-Z]/.test(c)?.82:.71),0)*z;
function wrap(s,w,z){let lines=[],l='';for(const word of s.split(/\s+/)){if(l&&measure(l+' '+word,z)>w){lines.push(l);l=word}else l+=(l?' ':'')+word;}if(l)lines.push(l);return lines}
function words(x,y,s,w,z,c,b=false,serif=false){
 const a=wrap(s,w,z),h=z*1.36;
 return {h:a.length*h,svg:a.map((t,i)=>`<text x="${x}" y="${y+z+i*h}" font-family="${serif?'Georgia,serif':'Arial,sans-serif'}" font-size="${z}" font-weight="${b?700:400}" fill="${c}">${esc(t)}</text>`).join('')};
}
const specs={
 'project-scope-flow':{tag:'PROJECT MANAGEMENT',title:'Plan a college event',mode:'flow',rows:[
  ['Define scope','Agree the event outcome, audience and what is outside the plan.'],
  ['Map the work','Assign owners for the venue, invitations and budget. Record dependencies.'],
  ['Track risks','If the venue is unavailable, identify an alternative before sending invitations.'],
  ['Review progress','Use a short status note to record decisions, blockers and the next action.']]},
 'email-structure':{tag:'WORK EMAIL',title:'Make the request easy to act on',mode:'email',rows:[
  ['Subject','Approval needed: vendor list by Friday'],
  ['Request','Please approve the attached vendor list by Friday.'],
  ['Context','Two vendors were added after the audit.'],
  ['Next step','I will place orders on Monday if there are no changes.'],
  ['Close','Thank you.']]},
 'study-recall-schedule':{tag:'STUDY PRACTICE',title:'Test a recall routine over two weeks',mode:'timeline',rows:[
  ['Day 1','Read a short topic, close the notes and write what you remember. Check the gaps.'],
  ['Day 3','Try the same questions without notes. Review only the gaps you find.'],
  ['Day 7','Retrieve the ideas again and apply one to a new practice question.'],
  ['Day 14','Compare your answers with day 1. Keep or adjust the routine based on the result.']]},
 'team-handoff':{tag:'TEAMWORK',title:'A handoff in a group project',mode:'handoff',rows:[
  ['Agree ownership','For a group presentation, name who gathers evidence and who edits the slides.'],
  ['Share the draft','Send the current file and note which claims still need a source.'],
  ['Flag the blocker','If evidence is missing, tell the group early and agree who will find it.'],
  ['Review together','Check the final slides against the brief and record what each person contributed.']]},
 'analytical-case-note':{tag:'ANALYTICAL SKILLS',title:'Write a five-line case note',mode:'note',rows:[
  ['Question','Why is the bus route slow at the morning peak?'],
  ['Parts','Separate waiting time, road time and stops along the route.'],
  ['Evidence','Record observed times and where each observation came from.'],
  ['Answer','State which part appears to cause the delay, with a reason.'],
  ['Doubt','Name what new observation could change the conclusion.']]}
};
function render(spec,m){
 const w=m?480:1000,p=m?24:36,inner=w-2*p,z=m?24:25;
 let y=p,svg='';
 let tag=words(p,y,spec.tag,inner,m?24:25,rust,true);svg+=tag.svg;y+=tag.h+7;
 let title=words(p,y,spec.title,inner,m?30:39,ink,true,true);svg+=title.svg;y+=title.h+22;
 const isNote=spec.mode==='note',isEmail=spec.mode==='email',isTimeline=spec.mode==='timeline',isFlow=spec.mode==='flow';
 spec.rows.forEach(([label,body],i)=>{
  let start=y,numbered=isTimeline||isFlow,indent=numbered?(m?42:52):0;
  let labelW=m?inner-indent-12:225,bodyX=m?p+indent+12:p+indent+labelW+25;
  let bodyW=m?inner-indent-12:w-p-bodyX-14;
  let l=words(m?p+indent+12:p+indent+12,y+10,label,labelW-20,z,green,true);
  let ly=m?y+10+l.h+4:y+10;
  let b=words(bodyX,ly,body,bodyW,z,ink);
  let h=Math.ceil((m?l.h+b.h+4:Math.max(l.h,b.h))+26);
  if(isEmail){svg+=rect(p,y,inner,h,i%2?light:white)+rect(p,y,4,h,green)}
  else if(isNote){svg+=rect(p,y,inner,h,i%2?light:white)+rect(p,y,3,h,line)}
  else {svg+=rect(p,y,inner,1,line);if(numbered){svg+=rect(p+4,y+12,34,34,green);svg+=words(p+10,y+12,String(i+1),26,24,white,true).svg}else svg+=rect(p,y+12,4,h-24,green)}
  svg+=l.svg+b.svg;y=start+h+5;
 });
 let h=Math.ceil(y+p);return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">${rect(0,0,w,h,paper)}${svg}</svg>`;
}
function excel(m){
 const w=m?480:1000,p=m?24:36,inner=w-2*p,z=m?24:25;
 let y=p,svg='';let tag=words(p,y,'EXCEL WORKBOOK',inner,m?24:25,rust,true);svg+=tag.svg;y+=tag.h+7;
 let title=words(p,y,'From sales rows to a pivot summary',inner,m?30:39,ink,true,true);svg+=title.svg;y+=title.h+12;
 let note=words(p,y,'Illustrative unit sales',inner,z,muted);svg+=note.svg;y+=note.h+18;
 const table=(label,rows,top,x,width)=>{
  let a='',yy=top;let l=words(x,yy,label,width,z,green,true);a+=l.svg;yy+=l.h+6;
  for(let i=0;i<rows.length;i++){let cols=rows[i],cw=width/cols.length;
   let cells=cols.map((v,j)=>words(x+j*cw+8,yy+8,v,cw-16,z,i===0?white:ink,i===0));
   let h=Math.ceil(Math.max(...cells.map(c=>c.h))+16);
   a+=rect(x,yy,width,h,i===0?green:i%2?white:light)+cells.map(c=>c.svg).join('');yy+=h+2;
  }return {svg:a,end:yy};
 };
 let input=[['Month','Product','Units'],['Jan','Pencil','12'],['Jan','Pen','8'],['Feb','Pencil','15']];
 let output=[['Month','Units'],['Jan','20'],['Feb','15'],['Total','35']];
 if(m){let a=table('Source rows',input,y,p,inner);svg+=a.svg;y=a.end+18;let b=table('Sum by month',output,y,p,inner);svg+=b.svg;y=b.end;}
 else{let a=table('Source rows',input,y,p,550),b=table('Sum by month',output,y,630,334);svg+=a.svg+b.svg;y=Math.max(a.end,b.end)}
 let h=Math.ceil(y+p);return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">${rect(0,0,w,h,paper)}${svg}</svg>`;
}
await fs.mkdir(out,{recursive:true});
for(const name of ['excel-sales-pivot',...Object.keys(specs)])for(const mobile of [false,true]){
 const svg=name==='excel-sales-pivot'?excel(mobile):render(specs[name],mobile);
 const buf=await sharp(Buffer.from(svg)).resize({width:mobile?960:1800}).webp({quality:82,effort:6}).toBuffer();
 if(buf.length>250000)throw Error(name+' exceeds image budget');
 await fs.writeFile(out+'/'+name+(mobile?'-mobile':'')+'.webp',buf);
}
