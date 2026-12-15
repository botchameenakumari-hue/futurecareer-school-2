import fs from 'node:fs/promises';
import sharp from 'sharp';
const out='public/images/blog/subject-explainers';
const ink='#263b3b',muted='#4d625d',teal='#32675f',rust='#a34e36',paper='#f6efe2',pale='#e0e8dd',white='#fffaf2',line='#adbbb0';
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;');
const rect=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
const measure=(s,z)=>[...s].reduce((n,c)=>n+(/[ilI.,:;'!| ]/.test(c)?.4:/[MW@%₹]/.test(c)?1.1:/[A-Z]/.test(c)?.82:.71),0)*z;
function words(x,y,s,w,z,c,b=false,serif=false){let lines=[],l='';for(let t of s.split(/\s+/)){if(l&&measure(l+' '+t,z)>w){lines.push(l);l=t}else l+=(l?' ':'')+t}if(l)lines.push(l);let h=z*1.36;return {h:lines.length*h,svg:lines.map((t,i)=>`<text x="${x}" y="${y+z+i*h}" font-family="${serif?'Georgia,serif':'Arial,sans-serif'}" font-size="${z}" font-weight="${b?700:400}" fill="${c}">${esc(t)}</text>`).join('')}}
function draw(key,m){
 const w=m?480:1000,p=m?24:36,inner=w-2*p,z=m?24:25;let y=p,s='';
 function add(t,g=0){s+=t.svg;y+=t.h+g;}
 const headers={
  'ml-ds-work': ['ROLE COMPARISON','Two kinds of daily work'],
  'full-stack-build': ['BUILD SEQUENCE','Build one app through the stack'],
  'career-decision-test': ['CAREER DECISION','From shortlist to a tested choice']
 };
 add(words(p,y,headers[key][0],inner,m?24:25,rust,true),7);
 add(words(p,y,headers[key][1],inner,m?30:39,ink,true,true),18);
 if(key==='ml-ds-work'){
  const rows=[
   ['Question','What can the data tell us about a decision?','How can a model serve reliable predictions?'],
   ['Work','Clean data, test a hypothesis and explain the result.','Build a training pipeline and deploy the model.'],
   ['Output','A recommendation with evidence and limitations.','A prediction service with tests and monitoring.'],
   ['Check','Does the evidence support the recommendation?','Are latency, reliability and model drift monitored?']
  ];
  if(m){for(let [i,r] of rows.entries()){s+=rect(p,y,inner,1,line);y+=9;add(words(p,y,r[0],inner,z,teal,true),4);add(words(p+10,y,'Data science',inner-10,z,rust,true),2);add(words(p+10,y,r[1],inner-10,z,ink),5);add(words(p+10,y,'ML engineering',inner-10,z,teal,true),2);add(words(p+10,y,r[2],inner-10,z,ink),12);}}
  else {let col=(inner-28)/2;let x1=p,x2=p+col+28;let a=words(x1,y,'Data science',col,30,rust,true),b=words(x2,y,'ML engineering',col,30,teal,true);s+=a.svg+b.svg;y+=Math.max(a.h,b.h)+10;
   for(let [label,left,right] of rows){s+=rect(p,y,inner,1,line);y+=8;add(words(p,y,label,inner,z,teal,true),3);let a=words(x1,y,left,col,z,ink),b=words(x2,y,right,col,z,ink);s+=a.svg+b.svg;y+=Math.max(a.h,b.h)+12;}}
 }else{
  const rows=key==='full-stack-build'?[
   ['Interface','Build a form and show its result in a browser.'],
   ['Server','Create a route that validates the form and returns a response.'],
   ['Database','Save and retrieve records through the server.'],
   ['Connect','Call the route from the interface and handle errors.'],
   ['Deploy','Version the project, deploy it and share a working link.']
  ]:[
   ['Shortlist','Write down a few routes you could realistically explore.'],
   ['Constraints','Check time, cost, eligibility and family commitments.'],
   ['Score','Weight your criteria and score each remaining option consistently.'],
   ['Test','Try a small task from the leading option and record what you learn.'],
   ['Decide','Set a date to choose the next step and review the evidence.']
  ];
  for(let [i,[label,body]] of rows.entries()){let indent=m?46:60;s+=rect(p,y,inner,1,line)+rect(p+3,y+11,34,34,teal)+words(p+10,y+11,String(i+1),25,24,white,true).svg;
   let l=words(p+indent,y+7,label,inner-indent,z,teal,true);s+=l.svg;let b=words(p+indent,y+7+l.h+3,body,inner-indent,z,ink);s+=b.svg;y+=l.h+b.h+23;
  }
 }
 let h=Math.ceil(y+p);return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">${rect(0,0,w,h,paper)}${s}</svg>`;
}
await fs.mkdir(out,{recursive:true});
for(const key of ['ml-ds-work','full-stack-build','career-decision-test'])for(const m of [false,true]){
 let b=await sharp(Buffer.from(draw(key,m))).resize({width:m?960:1800}).webp({quality:82,effort:6}).toBuffer();
 if(b.length>250000)throw Error(key+' exceeds budget');await fs.writeFile(out+'/'+key+(m?'-mobile':'')+'.webp',b);
}
