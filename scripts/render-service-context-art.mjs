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

  if (panel.layout === 'decision') {
    const decision = panel.decision;
    const criteria = panel.steps.slice(0, 4);
    if (!decision || criteria.length !== 4) throw new Error('Decision panels need four criteria and two outcomes');
    let out = '', py = pad;
    const card = (x, top, ww, label, detail, fill, labelSize, bodySize) => {
      const a = words(x + 18, top + 16, label, ww - 36, labelSize, green, true);
      const b = words(x + 18, top + 20 + a.h, detail, ww - 36, bodySize, ink);
      const h = a.h + b.h + 46;
      return { x, y: top, w: ww, h, markup: rect(x, top, ww, h, fill) + a.s + b.s };
    };
    if (mobile) {
      const ww = w - 2 * pad;
      criteria.forEach((_, i) => {
        const built = card(pad, py, ww, criteria[i][0], criteria[i][1], i % 2 ? pale : white, 27, 27);
        if (i) out += '<path d="M '+(w/2)+' '+(py-16)+' V '+py+'" stroke="'+green+'" stroke-width="2"/>';
        out += built.markup; py += built.h + 20;
      });
      const q = words(pad + 18, py + 14, decision.question, ww - 36, 27, green, true);
      const qh = q.h + 34;
      out += '<path d="M '+(w/2)+' '+(py-20)+' V '+py+'" stroke="'+green+'" stroke-width="2"/>';
      out += rect(pad, py, ww, qh, white) + q.s;
      py += qh + 30;
      const first = card(pad, py, ww, decision.repeatTitle, decision.repeatDetail, pale, 26, 26);
      out += first.markup; py += first.h + 10;
      const or = words(w/2, py + 4, 'OR', ww, 22, rust, true);
      out += or.s; py += or.h + 14;
      const second = card(pad, py, ww, decision.alternateTitle, decision.alternateDetail, white, 26, 26);
      out += second.markup; py += second.h;
    } else {
      const cw = (w - 2 * pad - gap) / 2;
      const first = criteria.slice(0, 2).map(([label, detail], i) => card(pad + i * (cw + gap), pad, cw, label, detail, i ? pale : white, 24, 24));
      const row1 = Math.max(...first.map(v => v.h));
      const secondY = pad + row1 + 38;
      const second = criteria.slice(2, 4).map(([label, detail], i) => card(pad + i * (cw + gap), secondY, cw, label, detail, i ? white : pale, 24, 24));
      const row2 = Math.max(...second.map(v => v.h));
      const qy = secondY + row2 + 42;
      const q = words(pad + 18, qy + 16, decision.question, w - 2 * pad - 36, 23, green, true);
      const qh = q.h + 34;
      out += '<path d="M '+(pad+cw/2)+' '+(pad+row1)+' V '+(secondY-8)+' M '+(pad+cw+gap+cw/2)+' '+(pad+row1)+' V '+(secondY-8)+' M '+(pad+cw/2)+' '+(secondY+row2)+' L '+(w/2-10)+' '+(qy-18)+' M '+(pad+cw+gap+cw/2)+' '+(secondY+row2)+' L '+(w/2+10)+' '+(qy-18)+' M '+(w/2)+' '+(qy-18)+' V '+qy+'" fill="none" stroke="'+green+'" stroke-width="2"/>';
      for (const c of first) out += c.markup;
      for (const c of second) out += c.markup;
      out += rect(pad, qy, w - 2 * pad, qh, white) + q.s;
      const oy = qy + qh + 42;
      const outputs = [
        card(pad, oy, cw, decision.repeatTitle, decision.repeatDetail, pale, 21, 22),
        card(pad + cw + gap, oy, cw, decision.alternateTitle, decision.alternateDetail, white, 21, 22)
      ];
      out += '<path d="M '+(w/2)+' '+(qy+qh)+' V '+(oy-18)+' H '+(pad+cw/2)+' V '+oy+' M '+(w/2)+' '+(oy-18)+' H '+(pad+cw+gap+cw/2)+' V '+oy+'" fill="none" stroke="'+green+'" stroke-width="2"/>';
      for (const c of outputs) out += c.markup;
      py = oy + Math.max(...outputs.map(v => v.h));
    }
    const height = Math.ceil(py + pad);
    return { svg: '<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+height+'">'+rect(0,0,w,height,paper)+out+'</svg>' };
  }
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
