import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const data = JSON.parse(await fs.readFile('src/config/serviceContextArt.json', 'utf8'));
const out = 'public/images/service-context';
await fs.mkdir(out, { recursive: true });
const only = new Set((process.env.SERVICE_ART_KEYS || '').split(',').filter(Boolean));
const sizes = only.size ? JSON.parse(await fs.readFile('src/config/serviceContextArtSizes.json', 'utf8')) : {};
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const measure = (s, size) => [...s].reduce((n, c) => n + (/[ilI.,:;'!| ]/.test(c) ? .36 : /[MW@%₹]/.test(c) ? 1.02 : /[A-Z]/.test(c) ? .76 : .65), 0) * size;
function wrap(s, w, size) {
  const lines = []; let line = '';
  for (const word of s.split(/\s+/)) {
    if (line && measure(line + ' ' + word, size) > w) { lines.push(line); line = word; }
    else line += (line ? ' ' : '') + word;
  }
  if (line) lines.push(line);
  return lines;
}
function draw(panel, mobile) {
  const w = mobile ? 480 : 960, pad = 24, gap = 14;
  const ink = '#26372e', green = '#385c4d', pale = '#e0e8df', paper = '#f6f1e7', white = '#fffdf7', rust = '#94523d';
  const rect = (x,y,ww,h,f) => '<rect x="'+x+'" y="'+y+'" width="'+ww+'" height="'+h+'" fill="'+f+'"/>';
  const words = (x,y,s,ww,size,col,bold=false) => {
    const lines = wrap(s,ww,size), leading = size*1.36;
    return { h: lines.length*leading, s: lines.map((line,i) => '<text x="'+x+'" y="'+(y+size+i*leading)+'" font-family="Arial,DejaVu Sans,sans-serif" font-size="'+size+'" font-weight="'+(bold?700:400)+'" fill="'+col+'">'+esc(line)+'</text>').join('') };
  };
  let shapes = '', y = pad;
  if (mobile) {
    panel.steps.forEach(([label,detail],i) => {
      const x = panel.layout === 'matrix' ? pad+14 : pad+48, ww = w-pad-x-8;
      const a = words(x,y+10,label,ww,28,green,true);
      const b = words(x,y+10+a.h+4,detail,ww,28,ink);
      const h = 10+a.h+4+b.h+16;
      if (panel.layout === 'flow') {
        shapes += '<path d="M 42 '+(y+26)+' V '+(y+h+10)+'" stroke="'+green+'" stroke-width="2"/>';
        shapes += '<circle cx="42" cy="'+(y+26)+'" r="17" fill="'+green+'"/>';
        shapes += words(31,y+13,String(i+1),24,20,white,true).s;
      } else if (panel.layout === 'check') {
        shapes += '<rect x="27" y="'+(y+13)+'" width="27" height="27" fill="none" stroke="'+green+'" stroke-width="2"/>';
      } else {
        shapes += rect(pad,y+10,4,h-12,green);
      }
      shapes += a.s+b.s+rect(pad,y+h,w-2*pad,1,'#b5c4b6');
      y += h+12;
    });
  } else if (panel.layout === 'flow') {
    const cw = (w-2*pad-gap*3)/4, blocks = [];
    panel.steps.forEach(([label,detail],i) => {
      const a=words(0,0,label,cw-24,25,green,true), b=words(0,0,detail,cw-24,25,ink);
      blocks.push({a,b,h:a.h+b.h+65});
    });
    const h = Math.max(...blocks.map(b=>b.h));
    blocks.forEach(({a,b},i) => {
      const x=pad+i*(cw+gap), top=y+38;
      shapes+=rect(x,y,cw,h,i%2?pale:white)+rect(x,y,cw,4,green);
      shapes+=words(x+12,y+6,String(i+1).padStart(2,'0'),cw-24,21,rust,true).s;
      shapes+=words(x+12,top,panel.steps[i][0],cw-24,25,green,true).s;
      shapes+=words(x+12,top+a.h+7,panel.steps[i][1],cw-24,25,ink).s;
    });
    shapes += '<path d="M '+(pad+cw/2)+' '+(y+4)+' H '+(w-pad-cw/2)+'" stroke="'+green+'" stroke-width="2" fill="none"/>';
    y+=h;
  } else {
    panel.steps.forEach(([label,detail],i) => {
      const left=250, a=words(pad+14,y+12,label,left-28,25,green,true);
      const b=words(pad+left,y+12,detail,w-2*pad-left-16,25,ink);
      const h=Math.max(a.h,b.h)+24;
      shapes+=rect(pad,y,w-2*pad,h,i%2?pale:white)+rect(pad,y,4,h,green)+a.s+b.s;
      y+=h+8;
    });
  }
  const h=Math.ceil(y+pad);
  return { svg:'<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'">'+rect(0,0,w,h,paper)+shapes+'</svg>' };
}
for (const [key,panel] of Object.entries(data)) {
  if (only.size && !only.has(key)) continue;
  sizes[key] = {};
  for (const mobile of [false,true]) {
    const result = await sharp(Buffer.from(draw(panel,mobile).svg)).resize({width:mobile?1080:1600}).webp({quality:82,effort:6}).toBuffer({resolveWithObject:true});
    if(result.data.length>250000) throw Error(key+' exceeds the image budget');
    const suffix=mobile?'-mobile':'';
    await fs.writeFile(path.join(out,key+suffix+'.webp'),result.data);
    sizes[key][mobile?'mobile':'desktop']=[result.info.width,result.info.height];
  }
}
await fs.writeFile('src/config/serviceContextArtSizes.json',JSON.stringify(sizes,null,2)+'\n');
console.log('Rendered '+Object.keys(sizes).length+' service diagrams');
