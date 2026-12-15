import fs from 'node:fs/promises';
import sharp from 'sharp';

const out='public/images/blog/subject-explainers';
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const measure=(s,z)=>[...s].reduce((n,c)=>n+(/[ilI.,:;'!| ]/.test(c)?.43:/[MW@%₹]/.test(c)?1.06:/[A-Z]/.test(c)?.83:.72),0)*z;
function words(x,y,s,w,z,color,bold=false,serif=false){
  const lines=[];let line='';
  for(const word of s.split(/\s+/)){
    if(line && measure(line+' '+word,z)>w){lines.push(line);line=word}
    else line+=(line?' ':'')+word;
  }
  if(line)lines.push(line);
  return {h:lines.length*z*1.35,svg:lines.map((l,i)=>'<text x="'+x+'" y="'+(y+z+i*z*1.35)+'" font-family="'+(serif?'Georgia,serif':'Arial,sans-serif')+'" font-size="'+z+'" font-weight="'+(bold?700:400)+'" fill="'+color+'">'+esc(l)+'</text>').join('')};
}
const rect=(x,y,w,h,c,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>';
const line=(x,y,X,Y,c,w=2)=>'<path d="M'+x+' '+y+' L'+X+' '+Y+'" stroke="'+c+'" stroke-width="'+w+'" fill="none"/>';
const configs={
  'security-roles':{paper:'#eef2ed',ink:'#20383e',accent:'#28646d',muted:'#d7e6e0',spot:'#a64f36'},
  'equity-conditions':{paper:'#f5eee2',ink:'#302a38',accent:'#654d72',muted:'#e4dbe8',spot:'#995034'},
  'loan-payment-timing':{paper:'#f5efe2',ink:'#253936',accent:'#37695f',muted:'#d9e6d9',spot:'#a04c35'}
};
function draw(key,mobile){
  const c=configs[key],w=mobile?480:960,p=mobile?22:36,inner=w-2*p,z=mobile?24:25;
  let y=p,svg='';
  function put(x,Y,s,W,Z=z,color=c.ink,b=false,serif=false){
    let t=words(x,Y,s,W,Z,color,b,serif);svg+=t.svg;return t.h;
  }
  const titles={
    'security-roles':['ROLE COMPARISON','Four ways to work in security'],
    'equity-conditions':['STARTUP EQUITY','From an option grant to possible cash'],
    'loan-payment-timing':['EDUCATION LOANS','What changes during a moratorium?']
  };
  y+=put(p,y,titles[key][0],inner,z,c.spot,true)+5;
  y+=put(p,y,titles[key][1],inner,mobile?31:40,c.ink,true,true)+16;
  if(key==='security-roles'){
    const rows=[
      ['SOC / blue team','Investigate alerts and escalate incidents.','A documented alert investigation.'],
      ['Cloud security','Review access and configuration in cloud environments.','A review of permissions and changes.'],
      ['GRC / compliance','Map controls to requirements and prepare audit evidence.','A control register with supporting evidence.'],
      ['Penetration testing','Assess authorised systems for weaknesses and report findings.','A scoped assessment report with remediation notes.']
    ];
    y+=put(p,y,'Compare the work and the kind of evidence you can discuss.',inner,z,c.ink)+12;
    if(!mobile){
      let a=210,b=390,g=15;
      const h0=put(p,y,'Role',a,z,c.accent,true);
      const h1=put(p+a+g,y,'Daily work',b,z,c.accent,true);
      const h2=put(p+a+b+2*g,y,'Example work sample',inner-a-b-2*g,z,c.accent,true);
      y+=Math.max(h0,h1,h2)+8;
      for(const [role,work,proof] of rows){
        svg+=rect(p,y,inner,2,c.accent);y+=9;
        const h1=put(p,y,role,a,z,c.ink,true),h2=put(p+a+g,y,work,b,z),h3=put(p+a+b+2*g,y,proof,inner-a-b-2*g,z);
        y+=Math.max(h1,h2,h3)+14;
      }
    }else{
      for(const [role,work,proof] of rows){
        svg+=rect(p,y,inner,2,c.accent);y+=9;
        y+=put(p,y,role,inner,z,c.accent,true)+3;
        y+=put(p,y,work,inner,z)+3;
        y+=put(p,y,'Work sample: '+proof,inner,z,c.spot)+13;
      }
    }
  }else if(key==='equity-conditions'){
    y+=put(p,y,'A grant can lead to cash only if the relevant conditions are met.',inner,z,c.ink)+14;
    const steps=[
      ['Vest','Check the grant schedule and what happens if you leave before vesting.'],
      ['Exercise','If you exercise, the strike price and possible tax create a cash cost.'],
      ['Hold shares','Unlisted shares may be difficult to sell. A paper valuation is not cash.'],
      ['Find liquidity','A permitted sale, buyback, acquisition or listing may provide a way to sell. Timing is uncertain.']
    ];
    for(let [i,[label,body]] of steps.entries()){
      const x=p+43;
      const labelH=words(x,y,label,inner-43,z,c.accent,true).h;
      const bodyH=words(x,y+labelH+2,body,inner-43,z,c.ink).h;
      const block=labelH+bodyH+15;
      if(i<steps.length-1)svg+=line(p+16,y+26,p+16,y+block+6,c.accent,3);
      svg+='<circle cx="'+(p+16)+'" cy="'+(y+15)+'" r="15" fill="'+c.accent+'"/>';
      put(p+8,y+1,String(i+1),25,20,'#ffffff',true);
      put(x,y,label,inner-43,z,c.accent,true);
      put(x,y+labelH+2,body,inner-43,z);
      y+=block;
    }
    y+=put(p,y,'A grant is not a guaranteed payout.',inner,z,c.spot,true)+4;
  }else{
    y+=put(p,y,'Compare cash due while studying with what may be owed when principal repayment begins.',inner,z,c.ink)+13;
    const lanes=[
      ['Full moratorium','During the course','No scheduled principal or interest payment under this arrangement.','After the grace period','Unpaid interest may be added to the balance. Check the loan terms.'],
      ['Interest-only moratorium','During the course','Interest is paid while principal repayment is deferred.','After the grace period','Principal repayments begin under the agreed schedule.']
    ];
    for(const [label,stage1,body1,stage2,body2] of lanes){
      svg+=rect(p,y,inner,2,c.accent);y+=9;
      y+=put(p,y,label,inner,z,c.accent,true)+7;
      if(mobile){
        for(const [stage,body] of [[stage1,body1],[stage2,body2]]){
          svg+=rect(p,y,4,28,c.spot);
          y+=put(p+12,y,stage,inner-12,z,c.spot,true)+2;
          y+=put(p+12,y,body,inner-12,z)+8;
        }
      }else{
        const gap=25,col=(inner-gap)/2;
        const h1=put(p,y,stage1,col,z,c.spot,true),h2=put(p+col+gap,y,stage2,col,z,c.spot,true);
        y+=Math.max(h1,h2)+3;
        const b1=put(p,y,body1,col,z),b2=put(p+col+gap,y,body2,col,z);
        svg+=line(p+col+gap/2,y,p+col+gap/2,y+Math.max(b1,b2),c.accent);
        y+=Math.max(b1,b2)+12;
      }
      y+=6;
    }
    y+=put(p,y,'Confirm the interest treatment and repayment schedule in each offer.',inner,z,c.spot,true)+4;
  }
  const h=Math.ceil(y+p);
  return '<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'">'+rect(0,0,w,h,c.paper)+svg+'</svg>';
}
await fs.mkdir(out,{recursive:true});
for(const key of Object.keys(configs))for(const mobile of [false,true]){
  const b=await sharp(Buffer.from(draw(key,mobile))).resize({width:mobile?960:1600}).webp({quality:82,effort:6}).toBuffer();
  if(b.length>250000)throw Error(key+' exceeds size budget');
  const name=out+'/'+key+(mobile?'-mobile':'')+'.webp';await fs.writeFile(name,b);
  const meta=await sharp(b).metadata();console.log(key,mobile?'mobile':'desktop',meta.width,meta.height,b.length);
}
