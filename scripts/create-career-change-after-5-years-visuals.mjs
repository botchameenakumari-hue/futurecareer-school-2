import sharp from '../node_modules/.pnpm/sharp@0.33.5/node_modules/sharp/lib/index.js';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';

const out = 'public/images/blog/career-change/career-change-after-5-years-india';
const ink = '#18353a';
const muted = '#51676a';
const paper = '#f5f0e5';
const cream = '#fffdf7';
const teal = '#28665f';
const rust = '#b6583d';
const ochre = '#d39b39';
const line = '#c9c3b3';
let mobileCanvas = false;

const esc = (s) => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const txt = (x, y, value, size = 40, fill = ink, weight = 500, family = 'Arial, sans-serif', extra = '') => {
  size = Math.max(size, mobileCanvas ? 40 : 28);
  const lines = String(value).split('\n');
  const tspans = lines.map((entry, i) => `<tspan x="${x}"${i ? ` dy="${Math.round(size * 1.18)}"` : ''}>${esc(entry)}</tspan>`).join('');
  return `<text x="${x}" y="${y}" fill="${fill}" font-size="${size}" font-family="${family}" font-weight="${weight}" ${extra}>${tspans}</text>`;
};
const lineSvg = (x1, y1, x2, y2, stroke = line, width = 3) => `<path d="M${x1} ${y1} L${x2} ${y2}" fill="none" stroke="${stroke}" stroke-width="${width}"/>`;
const base = (width, height, content, label) => `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(label)}"><rect width="100%" height="100%" fill="${paper}"/><path d="M0 0H${width}V18H0Z" fill="${teal}"/>${content}</svg>`;

function roleLanes(mobile) {
  mobileCanvas = mobile;
  const w = mobile ? 900 : 1600, h = mobile ? 1600 : 1000;
  let s = txt(64, 116, mobile ? 'A field change is not\nalways a restart' : 'A field change is not always a restart', mobile ? 50 : 48, ink, 700, 'Georgia, serif');
  s += txt(64, mobile ? 248 : 176, mobile ? 'Look for work your past experience\ncan already support.' : 'Look for the work your past experience can already support.', mobile ? 36 : 30, muted);
  if (mobile) {
    const rows = [
      { y: 370, n: '01', title: 'Starting from the basics', color: rust, a: 'New field, little proof yet', b: 'Training and close guidance', c: 'Past experience may not count' },
      { y: 770, n: '02', title: 'Owning a defined piece', color: teal, a: 'Transferable judgment + new skill', b: 'Independent delivery', c: 'A strong bridge for a career changer' },
      { y: 1170, n: '03', title: 'Leading a function', color: ochre, a: 'Broad scope and visible outcomes', b: 'People, budget or strategy ownership', c: 'Requires evidence of that scope' },
    ];
    for (const r of rows) {
      s += `<path d="M72 ${r.y}H828" stroke="${r.color}" stroke-width="10"/>`;
      s += txt(76, r.y + 68, r.n, 36, r.color, 700);
      s += txt(156, r.y + 70, r.title, 42, ink, 700, 'Georgia, serif');
      s += txt(88, r.y + 145, r.a, 36, ink, 600);
      s += txt(88, r.y + 202, r.b, 36, muted);
      s += txt(88, r.y + 254, r.c, 36, muted);
    }
    s += `<path d="M108 1480H792" stroke="${line}" stroke-width="3"/><path d="M450 1440L490 1480L450 1520" fill="none" stroke="${teal}" stroke-width="8"/>`;
    s += txt(92, 1600, 'Target the role where proven work', 36, teal, 700);
    s += txt(92, 1650, 'meets one clearly demonstrated new skill.', 36, teal, 700);
  } else {
    s += txt(90, 300, 'LEARN THE FIELD', 28, rust, 700);
    s += txt(585, 300, 'OWN DELIVERY', 28, teal, 700);
    s += txt(1120, 300, 'LEAD AT SCALE', 28, ochre, 700);
    s += `<path d="M100 350H1490" stroke="${line}" stroke-width="6"/><circle cx="245" cy="350" r="18" fill="${rust}"/><circle cx="800" cy="350" r="23" fill="${teal}"/><circle cx="1380" cy="350" r="18" fill="${ochre}"/>`;
    s += txt(110, 435, 'Starting from the\nbasics', 39, ink, 700, 'Georgia, serif');
    s += txt(110, 520, 'Training and close guidance', 30, muted);
    s += txt(110, 570, 'Past experience may\nnot count', 30, muted);
    s += txt(585, 435, 'Owning a defined piece', 39, teal, 700, 'Georgia, serif');
    s += txt(585, 505, 'Transferable judgment\n+ one new skill', 30, ink);
    s += txt(585, 585, 'Independent delivery', 30, muted);
    s += txt(1120, 435, 'Leading a\nfunction', 39, ink, 700, 'Georgia, serif');
    s += txt(1120, 520, 'People, budget or\nstrategy scope', 30, muted);
    s += txt(1120, 600, 'Show evidence of\nthat ownership', 30, muted);
    s += `<path d="M585 700H1000" stroke="${teal}" stroke-width="4"/><path d="M980 675L1010 700L980 725" fill="none" stroke="${teal}" stroke-width="5"/>`;
    s += txt(585, 785, 'Bridge role', 42, teal, 700, 'Georgia, serif');
    s += txt(585, 842, 'Use existing expertise to enter the new field,', 30, ink);
    s += txt(585, 890, 'then build proof for wider responsibility.', 30, ink);
  }
  return base(w, mobile ? 1720 : h, s, 'Career-change role spectrum: learn the new field, own a defined piece of work, then show evidence before targeting broader leadership scope.');
}

function handcuffs(mobile) {
  mobileCanvas = mobile;
  const w = mobile ? 900 : 1600, h = mobile ? 1600 : 1000;
  let s = txt(64, 116, mobile ? 'Price the cost\nof leaving' : 'Price the cost of leaving', mobile ? 52 : 50, ink, 700, 'Georgia, serif');
  s += txt(64, mobile ? 238 : 176, mobile ? 'Compare it with the cost of staying\nin a role that no longer fits.' : 'Then compare it with the cost of staying in a role that no longer fits.', mobile ? 34 : 30, muted);
  const rows = [
    ['Unvested stock', 'Grant terms · vest dates · sale restrictions', 'Is the value near, liquid and worth the wait?'],
    ['Retention bonus', 'Clawback wording · payment date · conditions', 'What would leaving actually require you to repay?'],
    ['Current salary', 'Live roles · likely level · actual offers', 'What does the target work pay at your level?'],
    ['Familiarity', 'Learning curve · scope · room to grow', 'Is the discomfort temporary or the ceiling lasting?'],
  ];
  if (mobile) {
    let y = 340;
    for (let i = 0; i < rows.length; i++) {
      const color = [teal, rust, ochre, ink][i];
      s += `<circle cx="92" cy="${y - 10}" r="20" fill="${color}"/>`;
      s += txt(140, y, rows[i][0], 40, color, 700, 'Georgia, serif');
      s += txt(90, y + 70, 'VERIFY', 36, muted, 700);
      s += txt(90, y + 122, rows[i][1].split(' · ')[0], 36, ink);
      s += txt(90, y + 170, rows[i][1].split(' · ').slice(1).join(' · '), 36, muted);
      s += txt(90, y + 242, 'ASK', 36, muted, 700);
      const questions = [
        'Is the value near, liquid\nand worth the wait?',
        'What would leaving require\nyou to repay?',
        'What does target work pay\nat your experience level?',
        'Is this a learning curve\nor a lasting ceiling?',
      ];
      s += txt(90, y + 294, questions[i], 36, ink, 500);
      s += lineSvg(90, y + 365, 810, y + 365, line, 2);
      y += 420;
    }
    s += txt(90, 2075, 'Wait for a clear value and date.', 36, teal, 700);
  } else {
    s += txt(92, 300, 'WHAT HOLDS YOU', 28, muted, 700);
    s += txt(510, 300, 'VERIFY IN WRITING', 28, muted, 700);
    s += txt(1120, 300, 'DECISION QUESTION', 28, muted, 700);
    const ys = [385, 520, 655, 790];
    rows.forEach((r, i) => {
      const c = [teal, rust, ochre, ink][i];
      s += `<circle cx="105" cy="${ys[i] - 12}" r="13" fill="${c}"/>`;
      s += txt(140, ys[i], r[0], 34, ink, 700, 'Georgia, serif');
      s += txt(510, ys[i], r[1].split(' · ')[0], 28, ink);
      s += txt(510, ys[i] + 40, r[1].split(' · ').slice(1).join(' · '), 28, muted);
      const questions = [
        'Is the value near, liquid\nand worth the wait?',
        'What would leaving require\nyou to repay?',
        'What does target work pay\nat your experience level?',
        'Is the discomfort temporary\nor is the ceiling lasting?',
      ];
      s += txt(1120, ys[i], questions[i], 28, ink);
      s += lineSvg(90, ys[i] + 67, 1510, ys[i] + 67, line, 2);
    });
    s += `<path d="M90 900H1510" stroke="${teal}" stroke-width="4"/>`;
    s += txt(90, 954, 'Wait only when the value and date are clear; uncertain paper value should not decide a multi-year career choice.', 28, teal, 700);
  }
  return base(w, mobile ? 2150 : h, s, 'Golden handcuffs decision guide comparing stock, retention bonuses, salary and familiarity with the facts to verify before deciding whether to stay.');
}

function resetStory(mobile) {
  mobileCanvas = mobile;
  const w = mobile ? 900 : 1600, h = mobile ? 1600 : 1000;
  let s = txt(64, 116, mobile ? 'A move needs a story\nyou can prove' : 'A move needs a story you can prove', mobile ? 50 : 50, ink, 700, 'Georgia, serif');
  s += txt(64, mobile ? 238 : 176, mobile ? 'What changes in the work,\nnot the title on the offer.' : 'The useful test is what changes in the work, not the title on the offer.', mobile ? 34 : 30, muted);
  if (mobile) {
    s += `<path d="M110 370V1265" stroke="${line}" stroke-width="5"/>`;
    const data = [
      { y: 410, n: 'A', color: rust, title: 'Title-only move', l1: 'Role title changes', l2: 'Daily work stays much the same', l3: 'No new proof to show', out: 'Harder to explain the gain' },
      { y: 940, n: 'B', color: teal, title: 'Capability move', l1: 'A specific skill becomes stronger', l2: 'Scope or problem changes', l3: 'Project or result shows the skill', out: 'Clear evidence for the next role' },
    ];
    for (const d of data) {
      s += `<circle cx="110" cy="${d.y}" r="34" fill="${d.color}"/>` + txt(99, d.y + 12, d.n, 34, cream, 700);
      s += txt(170, d.y + 12, d.title, 42, d.color, 700, 'Georgia, serif');
      s += txt(170, d.y + 100, d.l1, 36, ink);
      s += txt(170, d.y + 158, d.l2, 36, muted);
      s += txt(170, d.y + 216, d.l3, 36, muted);
      s += txt(170, d.y + 294, d.out, 36, d.color, 700);
    }
    s += `<path d="M90 1440H810" stroke="${teal}" stroke-width="4"/>`;
    s += txt(90, 1510, 'Say it in one sentence:', 36, muted, 700);
    s += txt(90, 1570, '“After this move, I can do ___,', 36, ink, 700, 'Georgia, serif');
    s += txt(90, 1625, 'and here is the work that proves it.”', 36, ink, 700, 'Georgia, serif');
  } else {
    s += txt(120, 330, 'TITLE-ONLY MOVE', 28, rust, 700);
    s += txt(870, 330, 'CAPABILITY MOVE', 28, teal, 700);
    s += `<path d="M150 400H690" stroke="${rust}" stroke-width="5"/><path d="M900 400H1450" stroke="${teal}" stroke-width="5"/>`;
    const left = ['Role title changes', 'Daily work stays\nmuch the same', 'No new proof to show'];
    const right = ['A specific skill\nbecomes stronger', 'Scope or problem changes', 'Project or result\nshows the skill'];
    left.forEach((t,i)=>{ s += `<circle cx="165" cy="${490+i*115}" r="10" fill="${rust}"/>`+txt(200,500+i*115,t,28,ink); });
    right.forEach((t,i)=>{ s += `<circle cx="915" cy="${490+i*115}" r="10" fill="${teal}"/>`+txt(950,500+i*115,t,28,ink); });
    s += `<path d="M120 850H690" stroke="${line}" stroke-width="2"/><path d="M870 850H1450" stroke="${line}" stroke-width="2"/>`;
    s += txt(120, 910, 'The title changes; the skill\nstory stays thin.', 28, rust, 700);
    s += txt(870, 910, 'The work changes; evidence\ncarries the story.', 28, teal, 700);
    s += txt(800, 1040, 'What can you do now—and what proves it?', 30, ink, 700, 'Georgia, serif', 'text-anchor="middle"');
  }
  return base(w, mobile ? 1680 : 1100, s, 'Career move comparison: a title-only change versus a move that develops a specific skill, changes scope or problem, and leaves proof of the work.');
}

function threeChecks(mobile) {
  mobileCanvas = mobile;
  const w = mobile ? 900 : 1600, h = mobile ? 1660 : 1000;
  let s = txt(64, 116, mobile ? 'Three checks before\nyou commit' : 'Three checks before you commit', mobile ? 50 : 50, ink, 700, 'Georgia, serif');
  s += txt(64, mobile ? 238 : 176, mobile ? 'Each check answers a different risk.\nNone can stand in for the others.' : 'Each check answers a different risk. None can stand in for the others.', mobile ? 36 : 30, muted);
  const checks = [
    ['SKILLS', 'What transfers?', 'Direct or contextual skills', 'Name the gap that still needs proof', teal],
    ['MONEY', 'Can the plan hold?', 'Income, expenses and obligations', 'Price a transition before resigning', rust],
    ['MARKET', 'Are roles hiring?', 'Current openings at your level', 'Compare requirements and real pay', ochre],
  ];
  if (mobile) {
    let y = 330;
    checks.forEach((c, i) => {
      s += `<path d="M92 ${y}H808" stroke="${c[4]}" stroke-width="8"/>`;
      s += txt(92, y + 76, c[0], 36, c[4], 700);
      s += txt(92, y + 140, c[1], 42, ink, 700, 'Georgia, serif');
      s += txt(92, y + 210, c[2], 36, ink);
      s += txt(92, y + 266, c[3], 36, muted);
      y += 375;
    });
    s += `<path d="M450 1390V1460" stroke="${ink}" stroke-width="4"/><path d="M420 1440L450 1470L480 1440" fill="none" stroke="${ink}" stroke-width="4"/>`;
    s += txt(92, 1530, 'Use the weak check to choose', 36, teal, 700);
    s += txt(92, 1580, 'what to test next.', 36, teal, 700);
  } else {
    const centers = [275, 800, 1325];
    checks.forEach((c,i)=>{
      const x=centers[i];
      s += `<circle cx="${x}" cy="370" r="92" fill="${paper}" stroke="${c[4]}" stroke-width="6"/>`;
      s += txt(x, 380, c[0], 28, c[4], 700, 'Arial, sans-serif', 'text-anchor="middle"');
      s += txt(x, 530, c[1], 36, ink, 700, 'Georgia, serif', 'text-anchor="middle"');
      const descriptions = [
        ['Direct or contextual', 'skills', 'Name the gap that', 'still needs proof'],
        ['Income, expenses', 'and obligations', 'Price the transition', 'before resigning'],
        ['Current openings', 'at your level', 'Compare requirements', 'and actual pay'],
      ];
      s += txt(x, 595, descriptions[i][0] + '\n' + descriptions[i][1], 28, muted, 500, 'Arial, sans-serif', 'text-anchor="middle"');
      s += txt(x, 675, descriptions[i][2] + '\n' + descriptions[i][3], 28, muted, 500, 'Arial, sans-serif', 'text-anchor="middle"');
      if(i<2) s += `<path d="M${x+140} 370H${centers[i+1]-140}" stroke="${line}" stroke-width="4"/>`;
    });
    s += `<path d="M800 710V805" stroke="${ink}" stroke-width="4"/><path d="M775 785L800 810L825 785" fill="none" stroke="${ink}" stroke-width="4"/>`;
    s += `<path d="M170 865H1430" stroke="${teal}" stroke-width="3"/>`;
      s += txt(800, 930, 'Test the weakest assumption before you make the move.', 30, teal, 700, 'Arial, sans-serif', 'text-anchor="middle"');
  }
  return base(w, mobile ? 1660 : h, s, 'Three-part career-change check connecting transferable skills, financial runway and current market demand; test the weakest assumption before committing.');
}

function testPlan(mobile) {
  mobileCanvas = mobile;
  const w = mobile ? 900 : 1600, h = mobile ? 1600 : 1000;
  let s = txt(64, 116, mobile ? 'Test the move\nbefore you resign' : 'Test the move before you resign', mobile ? 50 : 50, ink, 700, 'Georgia, serif');
  s += txt(64, mobile ? 238 : 176, mobile ? 'A four-part 90-day investigation.\nExtend it if the evidence is still thin.' : 'A four-part 90-day investigation; extend it if the evidence is still thin.', mobile ? 32 : 30, muted);
  const steps = [
    ['WEEKS 1–2', 'Map what transfers', 'Skills audit + conversations', 'Output: target-role questions'],
    ['WEEKS 3–6', 'Make a proof piece', 'Small project with a real output', 'Output: work sample'],
    ['WEEKS 7–10', 'Check live roles', 'Compare postings at your level', 'Output: one priority gap'],
    ['WEEKS 11–13', 'Review the evidence', 'Recheck skills, money and demand', 'Output: proceed, extend or pause'],
  ];
  if (mobile) {
    s += `<path d="M120 340V1460" stroke="${line}" stroke-width="5"/>`;
    steps.forEach((st,i)=>{
      const y=370+i*320, c=[rust,teal,ochre,ink][i];
      s += `<circle cx="120" cy="${y-12}" r="27" fill="${c}"/>`+txt(107,y,String(i+1),36,cream,700);
      s += txt(180,y,st[0],36,c,700);
      s += txt(180,y+62,st[1],40,ink,700,'Georgia, serif');
      const descriptions = ['Skills audit +\nconversations', 'Small project with\na real output', 'Compare postings\nat your level', 'Recheck skills, money\nand current demand'];
      const outputs = ['Output: target-role\nquestions', 'Output: work sample', 'Output: one\npriority gap', 'Output: proceed,\nextend or pause'];
      s += txt(180,y+120,descriptions[i],36,muted);
      s += txt(180,y+220,outputs[i],36,ink,600);
    });
    s += txt(90, 1660, 'Evidence first. The decision follows.', 36, teal, 700, 'Georgia, serif');
  } else {
    s += `<path d="M145 360H1450" stroke="${line}" stroke-width="5"/>`;
    const xs=[200,600,1000,1400];
    steps.forEach((st,i)=>{
      const x=xs[i], c=[rust,teal,ochre,ink][i];
      s += `<circle cx="${x}" cy="360" r="26" fill="${c}"/>`;
      s += txt(x, 300, st[0], 28, c, 700, 'Arial, sans-serif', 'text-anchor="middle"');
      s += txt(x, 455, st[1], 29, ink, 700, 'Georgia, serif', 'text-anchor="middle"');
      const descriptions = ['Skills audit +\nconversations', 'Small project with\na real output', 'Compare postings\nat your level', 'Recheck skills, money\nand demand'];
      const outputs = ['Output: target-role\nquestions', 'Output: work sample', 'Output: one\npriority gap', 'Output: proceed,\nextend or pause'];
      s += txt(x, 515, descriptions[i], 28, muted, 500, 'Arial, sans-serif', 'text-anchor="middle"');
      s += txt(x, 610, outputs[i], 28, ink, 600, 'Arial, sans-serif', 'text-anchor="middle"');
    });
    s += `<path d="M90 735H1510" stroke="${teal}" stroke-width="3"/>`;
    s += txt(800, 815, 'By the final review, compare your skills, transition budget and current hiring evidence.', 28, teal, 700, 'Arial, sans-serif', 'text-anchor="middle"');
    s += txt(800, 890, 'Proceed · Extend the test · Pause and gather better evidence', 27, ink, 600, 'Arial, sans-serif', 'text-anchor="middle"');
  }
  return base(w, mobile ? 1750 : h, s, '90-day career-change test plan: map transferable skills, build a proof-of-work sample, compare live roles, then review skills, finances and demand before deciding.');
}

const visuals = [
  ['career-change-role-lanes', roleLanes],
  ['career-change-cost-of-leaving', handcuffs],
  ['career-change-move-proof', resetStory],
  ['career-change-three-checks', threeChecks],
  ['career-change-90-day-test', testPlan],
];

await mkdir(out, { recursive: true });
for (const [name, render] of visuals) {
  const desktop = Buffer.from(render(false));
  const mobile = Buffer.from(render(true));
  const desktopPath = join(out, `${name}.webp`);
  const mobilePath = join(out, `${name}-mobile.webp`);
  await sharp(desktop).webp({ quality: 79, effort: 6, smartSubsample: true }).toFile(desktopPath);
  await sharp(mobile).webp({ quality: 80, effort: 6, smartSubsample: true }).toFile(mobilePath);
}
console.log(`Rendered ${visuals.length} responsive explanatory WebP pairs.`);
