import sharp from 'sharp';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const folder = path.join(root, 'public/images/blog/career-change/it-to-non-it-career-switch-india');
const ink = '#183d3a';
const muted = '#52605a';
const paper = '#faf7f0';
const line = '#d9d1c4';
const rust = '#ae583e';
const green = '#658675';
const gold = '#b08a43';
const fills = ['#e7eee9', '#f0e9df', '#e8edf0', '#f1e7e3'];
const esc = (value) => String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function text(x, y, value, size, color = ink, weight = 400, leading = 1.28, anchor = 'start') {
  const lines = Array.isArray(value) ? value : [value];
  return `<text x="${x}" y="${y}" font-family="Arial,Helvetica,sans-serif" font-size="${size}" font-weight="${weight}" fill="${color}" text-anchor="${anchor}">${lines.map((lineText, i) => `<tspan x="${x}" dy="${i ? size * leading : 0}">${esc(lineText)}</tspan>`).join('')}</text>`;
}

function panel(x, y, w, h, fill = paper, radius = 20) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${radius}" fill="${fill}" stroke="${line}" stroke-width="2"/>`;
}

function frame(width, height, kicker, title, subtitle, accent = rust, mobile = false) {
  const pad = mobile ? 52 : 64;
  const titleSize = mobile ? 58 : 48;
  const bodySize = mobile ? 44 : 25;
  const titleLines = Array.isArray(title) ? title : [title];
  const subtitleLines = Array.isArray(subtitle) ? subtitle : [subtitle];
  let out = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><rect width="100%" height="100%" fill="${paper}"/><path d="M 26 30 V ${height - 30}" stroke="${accent}" stroke-width="10" stroke-linecap="round"/>`;
  out += text(pad, mobile ? 82 : 76, kicker.toUpperCase(), mobile ? 31 : 22, accent, 700, 1.2);
  const titleY = mobile ? 166 : 148;
  out += text(pad, titleY, titleLines, titleSize, ink, 700, 1.12);
  const subY = titleY + titleLines.length * titleSize * 1.12 + (mobile ? 48 : 36);
  out += text(pad, subY, subtitleLines, bodySize, muted, 400, 1.35);
  out += `<path d="M ${pad} ${height - (mobile ? 56 : 48)} H ${width - pad}" stroke="${line}" stroke-width="2"/>`;
  return { out, contentY: subY + subtitleLines.length * bodySize * 1.35 + (mobile ? 54 : 42), pad };
}

function labeledPanel(x, y, w, h, index, label, copyLines, color, mobile = false) {
  const labelSize = mobile ? 42 : 28;
  const copySize = mobile ? 44 : 25;
  let out = panel(x, y, w, h, fills[index % fills.length], mobile ? 24 : 18);
  out += `<circle cx="${x + (mobile ? 50 : 38)}" cy="${y + (mobile ? 52 : 46)}" r="${mobile ? 30 : 19}" fill="${color}"/>`;
  out += text(x + (mobile ? 50 : 38), y + (mobile ? 67 : 53), String(index + 1), mobile ? 42 : 22, '#fff', 700, 1, 'middle');
  out += text(x + (mobile ? 100 : 76), y + (mobile ? 67 : 55), label, labelSize, ink, 700);
  out += text(x + (mobile ? 40 : 38), y + (mobile ? 133 : 105), copyLines, copySize, muted, 400, mobile ? 1.28 : 1.3);
  return out;
}

function atGlance(mobile) {
  const w = mobile ? 1080 : 1600;
  const h = mobile ? 1900 : 1000;
  const f = frame(w, h, 'A route, not a leap', mobile ? ['Leaving IT is six', 'different decisions'] : 'Leaving IT is six different decisions', mobile ? [
    'Choose one door and carry useful skills.',
    'Test the financial reset before resigning.',
  ] : [
    'Choose one door, carry useful skills, and test the financial reset',
    'before giving up your current income.',
  ], rust, mobile);
  let out = f.out;
  const cards = [
    ['Choose one door', ['Teaching, exams, HR and L&D,', 'consulting, business, or', 'non-IT finance.']],
    ['Keep what transfers', ['Problem-solving, communication,', 'documentation, data literacy,', 'and delivery discipline.']],
    ['Test the reset', ['Try one real task and build', 'one proof story while you', 'are still employed.']],
  ];
  if (mobile) {
    cards.forEach(([label, copy], i) => {
      const y = f.contentY + i * 390;
      out += labeledPanel(52, y, 976, 330, i, label, copy, [rust, green, gold][i], true);
      if (i < 2) out += `<path d="M 540 ${y + 336} V ${y + 370}" stroke="${line}" stroke-width="5"/><path d="M 526 ${y + 358} l 14 14 14 -14" fill="none" stroke="${line}" stroke-width="5"/>`;
    });
    out += text(52, 1740, ['A new industry still needs a skill portfolio,', 'market evidence, and a financial plan.'], 44, ink, 700, 1.25);
  } else {
    const x = [64, 576, 1088];
    cards.forEach(([label, copy], i) => {
      out += labeledPanel(x[i], f.contentY + 36, 448, 300, i, label, copy, [rust, green, gold][i]);
      if (i < 2) out += `<path d="M ${x[i] + 456} ${f.contentY + 186} H ${x[i] + 500}" stroke="${line}" stroke-width="4"/><path d="M ${x[i] + 486} ${f.contentY + 174} l 14 12 -14 12" fill="none" stroke="${line}" stroke-width="4"/>`;
    });
    out += text(64, 810, ['A different industry still needs a skill portfolio, market evidence,', 'and a financial plan.'], 30, ink, 700, 1.28);
  }
  return out + '</svg>';
}

function whyNow(mobile) {
  const w = mobile ? 1080 : 1600;
  const h = mobile ? 2200 : 1000;
  const f = frame(w, h, 'Why now', ['The pressure is real —', 'but pressure is not a plan'], [
    ...(mobile ? ['Read the signals as context.', 'Choose one testable next step.'] : ['Read the signals as context, then choose one testable next step.']),
  ], green, mobile);
  const stats = [
    ['72%', ['of surveyed IT professionals', 'worked beyond 48 hours weekly']],
    ['Work pressure', ['signals a need to review the', 'conditions, not pick a new role']],
    ['Task change', ['AI can shift the work; check', 'which skills stay in demand']],
    ['Exit intent', ['interest alone is not a plan;', 'test a role and money first']],
  ];
  let out = f.out;
  if (mobile) {
    stats.forEach(([number, copy], i) => {
      const y = f.contentY + i * 300;
      out += panel(52, y, 976, 270, fills[i], 24);
      out += text(94, y + 76, number, number.length > 10 ? 46 : 58, ink, 700);
      out += text(94, y + 150, copy, 44, muted, 400, 1.3);
    });
    out += text(52, 1900, ['Name the door. Check the market.', 'Test before making an irreversible move.'], 44, ink, 700, 1.25);
  } else {
    const coords = [[64, f.contentY + 30], [816, f.contentY + 30], [64, f.contentY + 245], [816, f.contentY + 245]];
    stats.forEach(([number, copy], i) => {
      const [x, y] = coords[i];
      out += panel(x, y, 720, 180, fills[i], 22);
      out += text(x + 34, y + 68, number, number.length > 10 ? 45 : 54, ink, 700);
      out += text(x + 34, y + 122, copy, 26, muted, 400, 1.22);
    });
    out += text(64, 850, 'Name the door. Check the market. Test before making an irreversible move.', 29, ink, 700);
  }
  return out + '</svg>';
}

function payReset(mobile) {
  const w = mobile ? 1080 : 1600;
  const h = mobile ? 2660 : 1000;
  const f = frame(w, h, 'Pay reset', mobile ? ['Every door has a different', 'first-year cost'] : 'Every door has a different first-year cost', mobile ? [
    'There is no universal best switch.',
    'Each route has its own entry conditions.',
  ] : [
    'There is no universal best switch. Proof in the new field can reduce',
    'the reset, but each route has its own entry conditions.',
  ], gold, mobile);
  const cards = [
    ['Teaching / training', ['A step down is common; delivery', 'experience and the right credential', 'can improve the reset.']],
    ['Government exams', ['Defined entry pay; trade flexibility', 'for competition, timing, and the', 'specific exam’s age rules.']],
    ['HR & L&D', ['An internal move and a record of', 'mentoring can preserve more of', 'your current value.']],
    ['Consulting', ['A specific domain record beats a', 'generic pitch; independent income', 'takes time to build.']],
    ['Entrepreneurship', ['Test a real client or niche before', 'you leave; early income can be', 'unpredictable.']],
    ['Non-IT finance', ['Build the relevant skills or', 'certification path before you', 'make the switch.']],
  ];
  let out = f.out;
  if (mobile) {
    cards.forEach(([label, copy], i) => {
      const y = f.contentY + i * 340;
      out += panel(52, y, 976, 290, fills[i % fills.length], 22);
      out += text(94, y + 78, label, 42, ink, 700);
      out += text(94, y + 150, copy, 44, muted, 400, 1.25);
    });
  } else {
    cards.forEach(([label, copy], i) => {
      const col = i % 3;
      const row = Math.floor(i / 3);
      const x = 64 + col * 512;
      const y = f.contentY + 8 + row * 220;
      out += panel(x, y, 472, 188, fills[i % fills.length], 18);
      out += text(x + 28, y + 53, label, 28, ink, 700);
      out += text(x + 28, y + 100, copy, 23, muted, 400, 1.25);
    });
  }
  return out + '</svg>';
}

function moneyTalk(mobile) {
  const w = mobile ? 1080 : 1600;
  const h = mobile ? 2100 : 1000;
  const f = frame(w, h, 'Money + family', mobile ? ['Conviction becomes credible', 'when the cost is clear'] : 'Conviction becomes credible when it is costed', mobile ? [
    'Separate the new field from the',
    'financial risk you take on.',
  ] : ['Separate the field change from the financial risk you take on.'], '#8a6c5b', mobile);
  const cards = [
    ['Runway', ['Cover 6–12 months of full', 'household expenses before an', 'unpredictable-income exit.'], ['Cover 6–12 months of full', 'household costs before', 'unpredictable income.']],
    ['Target', ['Name the actual role and route.', '“I want to do something else”', 'is not a plan others can assess.'], ['Name one specific role.', 'Replace “something else” with', 'a route others can assess.']],
    ['Reset', ['Compare loan payments and', 'course costs with a realistic', 'post-switch income.'], ['Compare loans and course', 'costs with realistic', 'post-switch income.']],
    ['Backup', ['Keep a current-income option', 'available while the small test', 'is producing evidence.'], ['Keep current income while', 'the small test builds', 'evidence.']],
  ];
  let out = f.out;
  if (mobile) {
    cards.forEach(([label, copy], i) => {
      const y = f.contentY + i * 350;
      out += panel(52, y, 976, 300, fills[i], 24);
      out += `<circle cx="104" cy="${y + 56}" r="30" fill="${[rust, green, gold, '#8a6c5b'][i]}"/>`;
      out += text(104, y + 70, String(i + 1), 42, '#fff', 700, 1, 'middle');
      out += text(154, y + 70, label, 44, ink, 700);
      out += text(94, y + 152, copy, 42, muted, 400, 1.25);
      if (i < 3) out += `<path d="M 540 ${y + 302} V ${y + 335}" stroke="${line}" stroke-width="5"/>`;
    });
    out += text(52, 1905, ['Runway first. Door second.', 'Make the downside visible.'], 44, ink, 700, 1.25);
  } else {
    const labels = cards;
    labels.forEach(([label, copy], i) => {
      const x = 64 + i * 384;
      out += panel(x, f.contentY + 60, 352, 292, fills[i], 20);
      out += `<circle cx="${x + 44}" cy="${f.contentY + 104}" r="20" fill="${[rust, green, gold, '#8a6c5b'][i]}"/>`;
      out += text(x + 44, f.contentY + 112, String(i + 1), 20, '#fff', 700, 1, 'middle');
      out += text(x + 82, f.contentY + 113, label, 28, ink, 700);
      out += text(x + 28, f.contentY + 178, labels[i][2], 23, muted, 400, 1.3);
      if (i < 3) out += `<path d="M ${x + 354} ${f.contentY + 206} H ${x + 378}" stroke="${line}" stroke-width="4"/><path d="M ${x + 368} ${f.contentY + 196} l 10 10 -10 10" fill="none" stroke="${line}" stroke-width="4"/>`;
    });
    out += text(64, 810, 'Runway first. Door second. Make the downside visible.', 29, ink, 700);
  }
  return out + '</svg>';
}

function agePlan(mobile) {
  const w = mobile ? 1080 : 1600;
  const h = mobile ? 1840 : 1000;
  const f = frame(w, h, 'Age + timing', mobile ? ['Use the window you', 'are actually in'] : 'Use the window you are actually in', mobile ? [
    'Age changes the constraints and',
    'proof needed; a switch is still possible.',
  ] : [
    'Age changes the constraints and proof needed; it does not make a',
    'thoughtful switch impossible.',
  ], green, mobile);
  const cards = [
    ['25–29 · Test', ['Fewer dependents may make a lean', 'freelance start, an exam attempt,', 'or an HR move easier to absorb.']],
    ['30–38 · Prove', ['Show a track record from IT. Check', 'exam age rules, loan costs, and', 'runway before paying fees.']],
    ['39+ · Sharpen', ['Lead with domain depth, a niche', 'you can teach, or a credential', 'that closes a named gap.']],
  ];
  let out = f.out;
  if (mobile) {
    cards.forEach(([label, copy], i) => {
      const y = f.contentY + i * 370;
      out += panel(84, y, 944, 300, fills[i], 24);
      out += `<circle cx="72" cy="${y + 45}" r="18" fill="${[rust, gold, green][i]}"/>`;
      out += text(142, y + 75, label, 42, ink, 700);
      out += text(142, y + 145, copy, 44, muted, 400, 1.25);
      if (i < 2) out += `<path d="M 72 ${y + 64} V ${y + 360}" stroke="${line}" stroke-width="4"/>`;
    });
    out += text(52, 1630, ['Check the exact exam and category rule;', 'do not plan from a general age band.'], 44, ink, 700, 1.25);
  } else {
    out += `<path d="M 120 ${f.contentY + 74} H 1480" stroke="${line}" stroke-width="5"/>`;
    cards.forEach(([label, copy], i) => {
      const x = 64 + i * 512;
      const cy = f.contentY + 74;
      out += `<circle cx="${x + 224}" cy="${cy}" r="20" fill="${[rust, gold, green][i]}"/>`;
      out += panel(x, cy + 52, 448, 268, fills[i], 20);
      out += text(x + 28, cy + 112, label, 30, ink, 700);
      out += text(x + 28, cy + 172, copy, 24, muted, 400, 1.28);
    });
    out += text(64, 810, 'Check the exact exam and category rule; do not plan from a general age band.', 28, ink, 700);
  }
  return out + '</svg>';
}

function mistakes(mobile) {
  const w = mobile ? 1080 : 1600;
  const h = mobile ? 2400 : 1000;
  const f = frame(w, h, 'Avoid the expensive version', mobile ? ['Do not turn an exit', 'into a blind leap'] : 'Do not turn an exit into a blind leap', mobile ? [
    'Convert uncertainty into evidence',
    'before spending money or leaving.',
  ] : [
    'Convert uncertainty into evidence before spending money or',
    'surrendering the income you already have.',
  ], rust, mobile);
  const rows = [
    ['Resigning first', ['Test a real task or client while', 'you are still employed.']],
    ['One exam as the only fallback', ['Know the odds for that exam and', 'keep another route open.']],
    ['Collecting credentials', ['Choose one credential for one', 'specific door.']],
    ['Starting without proof', ['Build a documented sample or line', 'up a first client before leaving.']],
  ];
  let out = f.out;
  if (mobile) {
    rows.forEach(([mistake, move], i) => {
      const y = f.contentY + i * 420;
      out += panel(52, y, 976, 380, fills[i % fills.length], 22);
      out += text(92, y + 64, `COSTLY MOVE  ${String(i + 1).padStart(2, '0')}`, 31, rust, 700);
      out += text(92, y + 126, mistake, 44, ink, 700);
      out += `<path d="M 92 ${y + 158} H 988" stroke="${line}" stroke-width="2"/>`;
      out += text(92, y + 216, 'TEST FIRST', 30, green, 700);
      out += text(92, y + 272, move, 44, muted, 400, 1.2);
    });
  } else {
    out += text(64, f.contentY + 45, 'COSTLY MOVE', 22, rust, 700);
    out += text(816, f.contentY + 45, 'TEST FIRST', 22, green, 700);
    rows.forEach(([mistake, move], i) => {
      const y = f.contentY + 70 + i * 116;
      out += panel(64, y, 720, 94, fills[3], 16);
      out += panel(816, y, 720, 94, fills[0], 16);
      out += text(94, y + 57, mistake, 25, ink, 700);
      out += text(846, y + 43, move, 20, muted, 400, 1.2);
      out += text(794, y + 63, '→', 32, rust, 700, 1, 'middle');
    });
    out += text(64, 930, 'Pick one door. Test it. Build proof. Then decide whether the reset is worth paying.', 26, ink, 700);
  }
  return out + '</svg>';
}

const visuals = [
  ['it-to-non-it-career-switch-india-at-a-glance-summary', atGlance],
  ['it-to-non-it-career-switch-india-comparison-many-professionals-searching-right', whyNow],
  ['it-to-non-it-career-switch-india-comparison-pay-reset-each-door', payReset],
  ['it-to-non-it-career-switch-india-stat-money-family-conversation-nobody', moneyTalk],
  ['it-to-non-it-career-switch-india-asymmetrical-age-change-plan', agePlan],
  ['it-to-non-it-career-switch-india-mistakes-mistakes-waste-year-lot', mistakes],
];

for (const [name, render] of visuals) {
  for (const mobile of [false, true]) {
    const suffix = mobile ? '-mobile' : '';
    await sharp(Buffer.from(render(mobile))).webp({ quality: 82, effort: 6 }).toFile(path.join(folder, `${name}${suffix}.webp`));
  }
}

console.log(`Rendered ${visuals.length} editorial diagrams and ${visuals.length} phone layouts.`);
