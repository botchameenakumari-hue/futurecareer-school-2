import { parse } from 'parse5';
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';

const attr = (n, k) => n.attrs?.find(a => a.name === k)?.value || '';
const text = n => n.nodeName === '#text' ? n.value : (n.childNodes || []).map(text).join(' ');
const clean = s => s.replace(/\s+/g, ' ').trim();
const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const allowed = n => n.nodeName === '#text' || ['ol','li','strong','em','span','br','b','i'].includes(n.tagName) && (n.childNodes || []).every(allowed);
const measure = (s,z) => [...s].reduce((n,c)=>n+(/[ilI.,:;'!| ]/.test(c)?.36:/[MW@%₹]/.test(c)?1.02:/[A-Z]/.test(c)?.76:.65),0)*z;
function wrap(s,w,z) {
  const lines=[];let line='';
  for(const word of s.split(/\s+/)) {
    if(measure(word,z)>w) return null;
    if(line && measure(line+' '+word,z)>w) {lines.push(line);line=word;}
    else line+=(line?' ':'')+word;
  }
  if(line)lines.push(line);
  return lines;
}
function findSequence(html) {
  const doc=parse(html,{sourceCodeLocationInfo:true});
  let heading=null;const found=[];
  function visit(n,body=false,figure=false) {
    body=body||attr(n,'class').split(/\s+/).includes('post-body');
    figure=figure||n.tagName==='figure';
    if(body&&!figure&&/^h[23]$/.test(n.tagName||'')&&attr(n,'id')) {
      const title=clean(text(n));
      heading=title.length>=8&&title.length<=85&&!/faq|sources|references/i.test(title)?{title,id:attr(n,'id')}:null;
    }
    if(body&&!figure&&n.tagName==='ol'&&heading&&allowed(n)) {
      const items=(n.childNodes||[]).filter(c=>c.tagName==='li').map(c=>clean(text(c)));
      const loc=n.sourceCodeLocation;
      if(loc&&items.length>=3&&items.length<=5&&items.every(s=>s.length>=35&&s.length<=150&&!/[₹$%]|\.{3}|…/.test(s))
        &&new Set(items.map(s=>s.toLowerCase())).size===items.length)
        found.push({...heading,items,start:loc.startOffset,end:loc.endOffset});
    }
    for(const c of n.childNodes||[])visit(c,body,figure);
  }
  visit(doc);
  return found[0]||null;
}
function draw(items,mobile,heading) {
  const w=mobile?480:960,pad=24,z=mobile?28:25;
  const ink='#26372e',green='#385c4d',paper='#f6f1e7',rust='#94523d';
  const timeline=items.every(s=>/^(?:Day\s+\d|Now:|Next:|Later:)/i.test(s));
  const rect=(x,y,a,b,c)=>'<rect x="'+x+'" y="'+y+'" width="'+a+'" height="'+b+'" fill="'+c+'"/>';
  const words=(x,y,lines,size,color,bold=false)=>lines.map((s,i)=>'<text x="'+x+'" y="'+(y+size+i*size*1.35)+'" font-family="Arial,DejaVu Sans,sans-serif" font-size="'+size+'" font-weight="'+(bold?700:400)+'" fill="'+color+'">'+esc(s)+'</text>').join('');
  let y=pad,shapes='';
  for(let i=0;i<items.length;i++){
    const m=items[i].match(/^(.{3,55}?[?:.])\s+(.+)$/u);
    const label=m?m[1]:null, body=m?m[2]:items[i];
    const left=mobile?54:52, col=mobile?w-pad-left-12:600;
    const labels=label?wrap(label,mobile?col:260,z):[];
    const bodyLines=wrap(body,mobile?col:(label?570:860),z);
    if(!labels||!bodyLines)return null;
    const lineH=z*1.35;
    const labelH=labels.length*lineH,bodyH=bodyLines.length*lineH;
    const h=Math.ceil((mobile?labelH+bodyH+(label?6:0):Math.max(labelH,bodyH))+24);
    const cy=y+22;
    if(timeline){
      if(i<items.length-1)shapes+=rect(pad+15,cy,2,h,green);
      shapes+='<circle cx="'+(pad+16)+'" cy="'+cy+'" r="16" fill="'+green+'"/>';
      shapes+=words(pad+10,cy-13,[String(i+1)],19,'#fffdf7',true);
    }else{
      shapes+='<rect x="'+(pad+4)+'" y="'+(cy-11)+'" width="22" height="22" fill="none" stroke="'+green+'" stroke-width="2"/>';
    }
    if(mobile){
      if(label)shapes+=words(pad+left,y+8,labels,z,green,true);
      shapes+=words(pad+left,y+8+labelH+(label?6:0),bodyLines,z,ink);
    }else{
      if(label)shapes+=words(pad+left,y+8,labels,z,green,true);
      shapes+=words(label?pad+left+285:pad+left,y+8,bodyLines,z,ink);
    }
    y+=h;
    shapes+=rect(pad,y-1,w-2*pad,1,'#b5c4b6');
  }
  const h=y+pad;
  return '<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'">'+rect(0,0,w,h,paper)+shapes+'</svg>';
}
export async function addArticleSequence(html,route,distDir) {
  const parts=route.split('/').filter(Boolean);
  if(parts.length!==3||parts[0]!=='blog'||parts[1]==='assessments'||parts.some(s=>!/^[\w-]+$/.test(s)))return html;
  const visualCount=[...html.matchAll(/<figure\b[^>]*class="[^"]*(?:article-visual|article-live-visual|article-cover|article-sequence-art)[^"]*"[^>]*>/gi)].length;
  if(visualCount>=7)return html;
  const sequence=findSequence(html);
  if(!sequence||!/^[\w-]+$/.test(sequence.id))return html;
  // Existing explanatory figures may already contain this sequence.
  const normalized=html.toLowerCase().replace(/<[^>]+>/g,' ').replace(/\s+/g,' ');
  const existing=[...html.matchAll(/<figure\b[^>]*>[\s\S]*?<\/figure>/gi)].map(m=>m[0].toLowerCase().replace(/<[^>]+>/g,' ').replace(/\s+/g,' '));
  if(existing.some(f=>sequence.items.filter(s=>f.includes(s.toLowerCase().slice(0,45))).length>=2))return html;
  const stem='/images/blog/section-sequences/'+parts[1]+'/'+parts[2]+'-'+sequence.id;
  const target=path.join(distDir,stem.slice(1));await fs.mkdir(path.dirname(target),{recursive:true});
  const sizes=[];
  for(const mobile of [false,true]){
    const svg=draw(sequence.items,mobile);if(!svg)return html;
    const result=await sharp(Buffer.from(svg)).resize({width:mobile?1080:1840}).webp({quality:81,effort:5}).toBuffer({resolveWithObject:true});
    if(result.data.length>250000)return html;
    await fs.writeFile(target+(mobile?'-mobile':'')+'.webp',result.data);
    sizes.push([result.info.width,result.info.height]);
  }
  const alt=sequence.title+'. '+sequence.items.join(' ');
  const picture='<picture><source media="(max-width: 600px)" srcset="'+stem+'-mobile.webp" width="'+sizes[1][0]+'" height="'+sizes[1][1]+'"><img src="'+stem+'.webp" width="'+sizes[0][0]+'" height="'+sizes[0][1]+'" loading="lazy" decoding="async" alt="'+esc(alt)+'"></picture>';
  const original=html.slice(sequence.start,sequence.end);
  const figure='<figure class="article-sequence-art">'+picture+'<figcaption>'+esc(sequence.title)+'</figcaption><div class="article-sequence-accessible" aria-hidden="true">'+original+'</div></figure>';
  return html.slice(0,sequence.start)+figure+html.slice(sequence.end);
}
