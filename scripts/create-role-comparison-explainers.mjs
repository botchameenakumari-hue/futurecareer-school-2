import fs from 'node:fs/promises';
import sharp from 'sharp';
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const measure=(s,z)=>[...s].reduce((n,c)=>n+(/[ilI.,:;'!| ]/.test(c)?.43:/[MW@%₹]/.test(c)?1.06:/[A-Z]/.test(c)?.83:.72),0)*z;
function words(x,y,s,w,z,color,bold=false,serif=false){
  let lines=[],line='';for(let word of s.split(/\s+/)){if(line&&measure(line+' '+word,z)>w){lines.push(line);line=word}else line+=(line?' ':'')+word}if(line)lines.push(line);
  return {h:lines.length*z*1.35,svg:lines.map((l,i)=>'<text x="'+x+'" y="'+(y+z+i*z*1.35)+'" font-family="'+(serif?'Georgia,serif':'Arial,sans-serif')+'" font-size="'+z+'" font-weight="'+(bold?700:400)+'" fill="'+color+'">'+esc(l)+'</text>').join('')};
}
const rect=(x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>';
const configs={
'information-science-fields':{labels:['Core work','Typical roles','Syllabus check'],title:'Two different information science degrees',kicker:'DEGREE COMPARISON',paper:'#eef1ec',ink:'#25373a',accent:'#35646a',spot:'#9a4c38',lanes:[
['Information Science Engineering','Programming, databases, networks and software systems.','Software developer, data engineer or systems analyst.','Look for programming and systems modules in the syllabus.'],
['Library and Information Science','Cataloguing, preservation, retrieval and information services.','Librarian, archivist, records manager or knowledge manager.','Look for cataloguing, archives and information organisation.']]},
'project-product-roles':{labels:['Core work','Skills to practise','Evidence to show'],title:'Project and product management',kicker:'ROLE COMPARISON',paper:'#f5eee1',ink:'#303534',accent:'#466961',spot:'#995039',lanes:[
['Project management','Deliver defined work within scope, schedule and budget.','Practise scheduling, risk tracking and stakeholder coordination.','Show a delivery plan and how you handled a blocked task.'],
['Product management','Decide what to build and why, using customer and business signals.','Practise customer research, prioritisation and roadmap decisions.','Show a product case explaining the problem and your choices.']]}
};
function draw(key,mobile){
 const c=configs[key],w=mobile?480:960,p=mobile?22:36,inner=w-2*p,z=mobile?23:25;let y=p,svg='';
 function put(x,Y,s,W,Z=z,color=c.ink,b=false,serif=false){let a=words(x,Y,s,W,Z,color,b,serif);svg+=a.svg;return a.h}
 y+=put(p,y,c.kicker,inner,z,c.spot,true)+5;
 y+=put(p,y,c.title,inner,mobile?31:40,c.ink,true,true)+16;
 const labels=c.labels;
 if(mobile){
   for(let [name,...items] of c.lanes){svg+=rect(p,y,inner,2,c.accent);y+=9;y+=put(p,y,name,inner,z,c.accent,true)+5;
     for(let [i,item] of items.entries()){y+=put(p,y,labels[i],inner,z,c.spot,true)+2;y+=put(p,y,item,inner,z)+8;}y+=5;}
 }else{
   const gap=26,col=(inner-gap)/2,heights=c.lanes.map(([name])=>words(0,0,name,col,z,c.accent,true).h);
   c.lanes.forEach(([name],i)=>put(p+i*(col+gap),y,name,col,z,c.accent,true));y+=Math.max(...heights)+7;
   for(let n=0;n<3;n++){svg+=rect(p,y,inner,2,c.accent);y+=8;
     y+=put(p,y,labels[n],inner,z,c.spot,true)+3;
     let hs=c.lanes.map((lane,i)=>put(p+i*(col+gap),y,lane[n+1],col,z));y+=Math.max(...hs)+12;
   }
 }
 return '<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+Math.ceil(y+p)+'">'+rect(0,0,w,Math.ceil(y+p),c.paper)+svg+'</svg>';
}
const out='public/images/blog/subject-explainers';await fs.mkdir(out,{recursive:true});
for(const key of Object.keys(configs))for(const mobile of [false,true]){
 const b=await sharp(Buffer.from(draw(key,mobile))).resize({width:mobile?960:1600}).webp({quality:82,effort:6}).toBuffer();
 if(b.length>250000)throw Error(key+' exceeds size budget');
 await fs.writeFile(out+'/'+key+(mobile?'-mobile':'')+'.webp',b);let m=await sharp(b).metadata();console.log(key,m.width,m.height,b.length);
}
