import fs from 'node:fs/promises';
import sharp from 'sharp';

function draw(mobile) {
  const w=mobile?480:960, p=mobile?24:42, inner=w-2*p;
  const ink='#293b38', green='#376658', light='#d6e3d5', rust='#995039', paper='#f5eee2';
  const z=mobile?23:26;
  let y=p, content='';
  function text(x,baseline,value,size=z,color=ink,bold=false,serif=false) {
    const safe=value.replaceAll('&','&amp;').replaceAll('<','&lt;');
    content+='<text x="'+x+'" y="'+baseline+'" font-family="'+(serif?'Georgia,serif':'Arial,sans-serif')+'" font-size="'+size+'" font-weight="'+(bold?700:400)+'" fill="'+color+'">'+safe+'</text>';
  }
  function box(x,Y,width,height,color) { content+='<rect x="'+x+'" y="'+Y+'" width="'+width+'" height="'+height+'" fill="'+color+'"/>'; }
  text(p,y+z,'ILLUSTRATIVE BUDGET',z,rust,true);y+=z+13;
  if(mobile){text(p,y+31,'A Rs 5 lakh budget',31,ink,true,true);y+=48;}
  else {text(p,y+40,'A Rs 5 lakh education budget',40,ink,true,true);y+=61;}
  for(const [title,amount,remaining,share] of [
    ['One tenth for the course','Rs 50,000','Rs 4,50,000',.1],
    ['One fifth for the course','Rs 1,00,000','Rs 4,00,000',.2]
  ]){
    box(p,y,inner,2,green);y+=12;
    text(p,y+z,title,z,green,true);y+=z+10;
    box(p,y,inner,28,light);box(p,y,inner*share,28,rust);y+=44;
    text(p,y+z,'Course: '+amount,z,ink,true);y+=z+5;
    text(p,y+z,'Remaining: '+remaining,z,ink);y+=z+17;
  }
  text(p,y+z,'Example only. Check actual fees and value.',mobile?20:24,rust,true);y+=z+12;
  const h=Math.ceil(y+p);
  return '<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'"><rect width="'+w+'" height="'+h+'" fill="'+paper+'"/>'+content+'</svg>';
}
const out='public/images/blog/subject-explainers';await fs.mkdir(out,{recursive:true});
for(const mobile of [false,true]){
  const b=await sharp(Buffer.from(draw(mobile))).resize({width:mobile?960:1600}).webp({quality:82,effort:6}).toBuffer();
  if(b.length>250000)throw Error('Budget graphic too large');
  await fs.writeFile(out+'/course-budget-example'+(mobile?'-mobile':'')+'.webp',b);
  let m=await sharp(b).metadata();console.log(m.width,m.height,b.length);
}
