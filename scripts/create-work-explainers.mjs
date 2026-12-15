import fs from 'node:fs/promises';
import sharp from 'sharp';

const out = 'public/images/blog/subject-explainers';
const escape = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const measure = (s,z) => [...s].reduce((n,c)=>n+(/[ilI.,:;'!| ]/.test(c)?.43:/[MW@%₹]/.test(c)?1.06:/[A-Z]/.test(c)?.83:.72),0)*z;
function text(x,y,s,w,z,color,{bold=false,serif=false}={}) {
  const lines=[]; let line='';
  for(const word of s.split(/\s+/)) {
    if(line && measure(line+' '+word,z)>w){lines.push(line);line=word}
    else line+=(line?' ':'')+word;
  }
  if(line)lines.push(line);
  const leading=z*1.35;
  return {h:lines.length*leading, svg:lines.map((l,i)=>'<text x="'+x+'" y="'+(y+z+i*leading)+'" font-family="'+(serif?'Georgia,serif':'Arial,sans-serif')+'" font-size="'+z+'" font-weight="'+(bold?700:400)+'" fill="'+color+'">'+escape(l)+'</text>').join('')};
}
const rect=(x,y,w,h,c,rx=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" fill="'+c+'"/>';
const line=(x,y,X,Y,c,w=2)=>'<path d="M'+x+' '+y+' L'+X+' '+Y+'" fill="none" stroke="'+c+'" stroke-width="'+w+'"/>';
function arrow(x,y,c){return '<path d="M'+(x-6)+' '+(y-8)+' L'+x+' '+y+' L'+(x+6)+' '+(y-8)+'" fill="none" stroke="'+c+'" stroke-width="2"/>'}
const schemes={
  'ab-experiment':{paper:'#f6f0df',ink:'#20383e',accent:'#326a75',soft:'#dce9e4',second:'#a34d35'},
  'teacher-routes':{paper:'#f5eee3',ink:'#392e3b',accent:'#655074',soft:'#e7deeb',second:'#985436'},
  'animation-reel':{paper:'#eef0e7',ink:'#203732',accent:'#356757',soft:'#d8e6d6',second:'#a2523d'}
};
function draw(key,mobile){
  const c=schemes[key],w=mobile?480:960,p=mobile?22:36,inner=w-2*p,z=mobile?24:25;
  let y=p,svg='';
  const put=(x,Y,s,W,Z=z,color=c.ink,opts={})=>{let t=text(x,Y,s,W,Z,color,opts);svg+=t.svg;return t.h};
  const titles={
    'ab-experiment':['EXPERIMENT DESIGN','From hypothesis to a decision'],
    'teacher-routes':['TRAINER PATHWAYS','Check the route you intend to enter'],
    'animation-reel':['DEMO REEL','Make the work easy to review']
  };
  y+=put(p,y,titles[key][0],inner,z,c.second,{bold:true})+5;
  y+=put(p,y,titles[key][1],inner,mobile?31:40,c.ink,{bold:true,serif:true})+18;
  if(key==='ab-experiment'){
    y+=put(p,y,'Example: does a clearer sign-up form improve completion?',inner,z,c.ink)+15;
    svg+=rect(p,y,inner,2,c.accent);y+=12;
    y+=put(p,y,'Randomly assign eligible visitors to one version.',inner,z,c.accent,{bold:true})+12;
    const gap=14,col=(inner-gap)/2;
    const a=put(p+10,y+9,'A · Existing form',col-20,z,c.ink,{bold:true});
    const b=put(p+col+gap+10,y+9,'B · Revised form',col-20,z,c.ink,{bold:true});
    // The two labels have equal line budgets. Backgrounds are placed behind them.
    const boxH=Math.max(a,b)+20;
    svg+=line(p,y,p+col,y,c.accent)+line(p+col+gap,y,w-p,y,c.accent);
    y+=boxH+12;
    for(const [label,body] of [
      ['Plan','Choose the sample size and test duration before starting.'],
      ['Measure','Compare completion rates using the metric chosen before the test.'],
      ['Guardrails','Check for unwanted effects such as errors or abandoned sessions.'],
      ['Decide','Report uncertainty. If the evidence is inconclusive, do not claim a win.']
    ]){
      svg+=rect(p,y,4,32,c.second);y+=put(p+13,y,label,inner-13,z,c.accent,{bold:true})+2;
      y+=put(p+13,y,body,inner-13,z,c.ink)+12;
    }
  }else if(key==='teacher-routes'){
    y+=put(p,y,'Classroom experience and teacher education can form a foundation. Requirements vary by employer and post.',inner,z,c.ink)+15;
    const rows=[
      ['Government','Check the state recruitment notice for the post, experience and qualifications.'],
      ['Teacher education college','Check the institution’s applicable faculty eligibility and promotion rules.'],
      ['Private school or ed-tech','Review the job description. Show mentoring, facilitation or training work.']
    ];
    for(const [i,[label,body]] of rows.entries()){
      svg+=rect(p,y,inner,2,c.accent);y+=10;
      y+=put(p,y,String(i+1).padStart(2,'0')+'  '+label,inner,z,c.accent,{bold:true})+3;
      y+=put(p,y,body,inner,z,c.ink)+15;
    }
    y+=put(p,y,'For any route, keep evidence of a session you helped deliver and the feedback received.',inner,z,c.second,{bold:true})+8;
  }else{
    y+=put(p,y,'Choose one specialization and arrange only work you can explain.',inner,z,c.ink)+15;
    // A small worked example shows what a process breakdown can reveal.
    y+=put(p,y,'Example breakdown of a character shot',inner,z,c.accent,{bold:true})+8;
    const gap=8,cw=(inner-2*gap)/3,ch=mobile?82:125;
    for(let i=0;i<3;i++){
      const x=p+i*(cw+gap),top=y;
      svg+=rect(x,top,cw,ch,c.soft,3);
      const cx=x+cw/2,cy=top+ch/2,scale=Math.min(cw/48,ch/39);
      const path=(d,color,weight=2)=>'<path d="'+d+'" fill="none" stroke="'+color+'" stroke-width="'+weight+'" stroke-linecap="round" stroke-linejoin="round"/>';
      svg+='<g transform="translate('+cx+' '+cy+') scale('+scale+')">';
      if(i===0) {
        svg+=path('M-17 12 L16 12 M-4 -12 L1 -3 L-7 4 L-13 11 M1 -3 L10 1 L15 8 M-1 -8 L-11 -2 M0 -7 L10 -11',c.accent,1.4);
        svg+='<circle cx="-6" cy="-16" r="4" fill="none" stroke="'+c.accent+'" stroke-width="1.4"/>';
      } else if(i===1){
        svg+=path('M-17 12 L16 12 M-4 -12 L1 -3 L-7 4 L-13 11 M1 -3 L10 1 L15 8 M-1 -8 L-11 -2 M0 -7 L10 -11',c.accent,2);
        for(const [a,b] of [[-4,-12],[1,-3],[-7,4],[-13,11],[10,1],[15,8],[-11,-2],[10,-11]])svg+='<circle cx="'+a+'" cy="'+b+'" r="1.8" fill="'+c.second+'"/>';
        svg+='<circle cx="-6" cy="-16" r="4" fill="none" stroke="'+c.accent+'" stroke-width="2"/>';
      }else{
        svg+=path('M-17 12 L16 12 M-4 -12 L1 -3 L-7 4 L-13 11 M1 -3 L10 1 L15 8 M-1 -8 L-11 -2 M0 -7 L10 -11',c.ink,3.5);
        svg+='<circle cx="-6" cy="-16" r="4.5" fill="'+c.second+'"/>';
      }
      svg+='</g>';
    }
    y+=ch+5;
    const labs=['Blocking','Rig joints','Final shot'];let labelH=0;
    for(let i=0;i<3;i++)labelH=Math.max(labelH,put(p+i*(cw+gap),y,labs[i],cw,mobile?20:25,c.accent,{bold:true}));
    y+=labelH+14;
    const frames=[
      ['Opening shot','Lead with your strongest finished shot.'],
      ['Process view','Pair a final shot with a blocking pass, rig or compositing breakdown.'],
      ['Credits','Identify your contribution and credit collaborators and licensed audio.']
    ];
    for(const [i,[label,body]] of frames.entries()){
      // Film frame and perforations identify the sequence without requiring tiny labels.
      svg+=rect(p,y,inner,10,c.ink)+rect(p,y+10,inner,0,c.ink);
      for(let x=p+9;x<w-p-9;x+=24)svg+=rect(x,y+3,9,4,c.paper,1);
      y+=16;
      y+=put(p,y,String(i+1).padStart(2,'0')+'  '+label,inner,z,c.accent,{bold:true})+3;
      y+=put(p,y,body,inner,z,c.ink)+12;
    }
    y+=put(p,y,'A focused 60–90 second reel is the article’s suggested starting length.',inner,z,c.second,{bold:true})+6;
  }
  const h=Math.ceil(y+p);
  return '<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'">'+rect(0,0,w,h,c.paper)+svg+'</svg>';
}
await fs.mkdir(out,{recursive:true});
for(const key of Object.keys(schemes))for(const mobile of [false,true]){
  const b=await sharp(Buffer.from(draw(key,mobile))).resize({width:mobile?960:1600}).webp({quality:82,effort:6}).toBuffer();
  if(b.length>250000)throw Error(key+' exceeds size budget');
  const name=out+'/'+key+(mobile?'-mobile':'')+'.webp';
  await fs.writeFile(name,b);const meta=await sharp(b).metadata();
  console.log(key,mobile?'mobile':'desktop',meta.width,meta.height,b.length);
}
