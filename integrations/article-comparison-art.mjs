import { parse } from 'parse5';
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';

const attr = (node, name) => node.attrs?.find((a) => a.name === name)?.value || '';
const hasClass = (node, name) => attr(node, 'class').split(/\s+/).includes(name);
const text = (node) => node.nodeName === '#text' ? node.value : (node.childNodes || []).map(text).join(' ');
const clean = (s) => s.replace(/\s+/g, ' ').trim();
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function readTable(node) {
  const rows = [];
  function readRows(n) {
    if (n.tagName === 'tr') {
      const cells = (n.childNodes || []).filter((c) => c.tagName === 'th' || c.tagName === 'td');
      rows.push({ cells: cells.map((c) => clean(text(c))), header: cells.every((c) => c.tagName === 'th') });
      return;
    }
    for (const c of n.childNodes || []) readRows(c);
  }
  readRows(node);
  const columns = rows[0]?.cells || [];
  const data = rows.slice(1).map((r) => r.cells);
  const all = [...columns, ...data.flat()];
  if (!rows[0]?.header || columns.length < 2 || columns.length > 4
    || data.length < 2 || data.length > 5 || !data.every((r) => r.length === columns.length)
    || !all.every((c) => c.length >= 2 && c.length <= 90 && !/[\d₹%]/u.test(c))
    || all.join(' ').length > 750
    || new Set(columns.map((c) => c.toLowerCase())).size !== columns.length) return null;
  return { columns, data };
}
const tableKey = (t) => JSON.stringify([t.columns, t.data]);

export function findArticleComparison(html) {
  const doc = parse(html, { sourceCodeLocationInfo: true });
  const already = new Set([...html.matchAll(/data-source-comparison="([\w-]+)"/g)].map((m) => m[1]));
  const covered = new Set([...html.matchAll(/data-source-sections="([^"]+)"/g)].flatMap((m) => m[1].split(',')));
  const candidates = [], liveTables = new Map();
  let heading = null;
  function firstTable(n) {
    if (n.tagName === 'table') return n;
    for (const c of n.childNodes || []) { const found = firstTable(c); if (found) return found; }
    return null;
  }
  function visit(node, inBody = false, inVisual = false) {
    const body = inBody || hasClass(node, 'post-body');
    const visual = inVisual || node.tagName === 'figure';
    if (body && hasClass(node, 'article-live-table-wrap') && !hasClass(node, 'article-comparison-accessible')) {
      const table = firstTable(node), data = table && readTable(table), loc = node.sourceCodeLocation;
      if (data && loc?.startOffset != null && loc?.endOffset != null)
        liveTables.set(tableKey(data), { start: loc.startOffset, end: loc.endOffset });
    }
    if (body && !visual) {
      if (/^h[23]$/.test(node.tagName || '') && attr(node, 'id')) {
        const title = clean(text(node));
        heading = title.length >= 8 && title.length <= 90 && !/faq|sources|references/i.test(title)
          ? { id: attr(node, 'id'), title, end: node.sourceCodeLocation?.endOffset } : null;
      }
      if (node.tagName === 'table' && heading?.end && hasClass(node, 'paths-table')) {
        const data = readTable(node);
        if (data) candidates.push({ ...heading, ...data });
      }
    }
    for (const child of node.childNodes || []) visit(child, body, visual);
  }
  visit(doc);
  // Prefer replacing a matching live table. The original semantic table stays
  // available to assistive technology and no additional card is introduced.
  for (const candidate of candidates) {
    if (already.has(candidate.id)) continue;
    const replacement = liveTables.get(tableKey(candidate));
    if (replacement) return { ...candidate, replacement };
  }
  return candidates.find((candidate) => !already.has(candidate.id) && !covered.has(candidate.id)) || null;
}

// Conservative character widths leave room for differences between system fonts.
function measure(s, size) {
  return [...s].reduce((n, c) => n + (/[ilI.,:;'!| ]/.test(c) ? .36 : /[MW@%₹]/.test(c) ? 1.02 : /[A-Z]/.test(c) ? .76 : .65), 0) * size;
}
function wrap(s, width, size) {
  const lines = [];
  let line = '';
  for (const word of s.split(/\s+/)) {
    if (measure(word, size) > width) {
      if (line) { lines.push(line); line = ''; }
      let part = '';
      for (const ch of word) {
        if (part && measure(part + ch, size) > width) { lines.push(part); part = ''; }
        part += ch;
      }
      line = part;
    } else if (line && measure(line + ' ' + word, size) > width) {
      lines.push(line); line = word;
    } else line += (line ? ' ' : '') + word;
  }
  if (line) lines.push(line);
  return lines;
}
function artwork(table, mobile) {
  const width = mobile ? 480 : 960, pad = 26, inside = width - pad * 2;
  const ink = '#25332d', green = '#385c4d', paper = '#f6f1e7', pale = '#e0e8df', white = '#fffdf7', line = '#b5c4b6';
  let y = pad, shapes = '';
  const rect = (x, top, w, h, fill) => '<rect x="' + x + '" y="' + top + '" width="' + w + '" height="' + h + '" fill="' + fill + '"/>';
  const words = (x, top, s, w, size, color, bold = false) => {
    const lines = wrap(s, w, size), leading = size * 1.35;
    return { svg: lines.map((v, i) => '<text x="' + x + '" y="' + (top + size + i * leading) + '" font-family="Arial,DejaVu Sans,sans-serif" font-size="' + size + '" font-weight="' + (bold ? 700 : 400) + '" fill="' + color + '">' + esc(v) + '</text>').join(''), height: lines.length * leading };
  };
  if (mobile) {
    table.data.forEach((row, i) => {
      const start = y; let block = '', top = y + 12;
      const key = words(pad + 14, top, row[0], inside - 28, 28, green, true);
      block += key.svg; top += key.height + 7;
      for (let c = 1; c < row.length; c++) {
        const label = words(pad + 14, top, table.columns[c], inside - 28, 28, green, true);
        block += label.svg; top += label.height + 1;
        const value = words(pad + 14, top, row[c], inside - 28, 28, ink);
        block += value.svg; top += value.height + 8;
      }
      const h = top - start + 3;
      shapes += rect(pad, start, inside, h, i % 2 ? pale : white) + rect(pad, start, 4, h, green) + block;
      y = top + 12;
    });
  } else {
    const cell = inside / table.columns.length;
    const drawRow = (row, header, i) => {
      const size = header ? 25 : 25, start = y;
      const cells = row.map((v, j) => words(pad + j * cell + 12, start + 10, v, cell - 24, size, header ? white : j === 0 ? green : ink, header || j === 0));
      const h = Math.max(...cells.map((c) => c.height)) + 22;
      shapes += rect(pad, start, inside, h, header ? green : i % 2 ? pale : white) + cells.map((c) => c.svg).join('') + rect(pad, start + h - 1, inside, 1, line);
      y += h;
    };
    drawRow(table.columns, true, 0);
    table.data.forEach((row, i) => drawRow(row, false, i));
  }
  const height = Math.ceil(y + pad);
  return { width, height, svg: '<svg xmlns="http://www.w3.org/2000/svg" width="' + width + '" height="' + height + '">' + rect(0, 0, width, height, paper) + shapes + '</svg>' };
}

export async function addArticleComparison(html, route, distDir) {
  if (!html.includes('data-cover-art=') && !/<figure[^>]*class="[^"]*article-live-visual/.test(html)) return html;
  const count = [...html.matchAll(/<figure\b[^>]*class="[^"]*(?:article-visual|article-live-visual|article-cover)[^"]*"[^>]*>/gi)].length;
  const table = findArticleComparison(html);
  // Keep matched comparison tables visible and selectable in HTML. The bitmap
  // is redundant when this same data already exists in a semantic table.
  if (table?.replacement) return html;
  if (count >= 7 && !table?.replacement) return html;
  if (!table || !/^[\w-]+$/.test(table.id)) return html;
  const segments = route.split('/').filter(Boolean);
  if (segments.length !== 3 || segments[0] !== 'blog' || segments.some((s) => !/^[\w-]+$/.test(s))) return html;
  const stem = '/images/blog/section-comparisons/' + segments[1] + '/' + segments[2] + '-' + table.id;
  const target = path.join(distDir, stem.slice(1));
  await fs.mkdir(path.dirname(target), { recursive: true });
  const sizes = [];
  for (const mobile of [false, true]) {
    const art = artwork(table, mobile);
    const result = await sharp(Buffer.from(art.svg)).resize({ width: mobile ? 1080 : 1840 }).webp({ quality: 81, effort: 5 }).toBuffer({ resolveWithObject: true });
    if (result.data.length > 250000) return html;
    await fs.writeFile(target + (mobile ? '-mobile' : '') + '.webp', result.data);
    sizes.push([result.info.width, result.info.height]);
  }
  const description = table.title + '. ' + table.data.map((row) => row.map((v, i) => table.columns[i] + ': ' + v).join('; ')).join('. ') + '.';
  const picture = '<picture><source media="(max-width: 600px)" srcset="' + stem + '-mobile.webp" width="' + sizes[1][0] + '" height="' + sizes[1][1] + '"><img src="' + stem + '.webp" width="' + sizes[0][0] + '" height="' + sizes[0][1] + '" loading="lazy" decoding="async" alt="' + esc(description) + '"></picture>';
  if (table.replacement) {
    const { start, end } = table.replacement;
    const original = html.slice(start, end).replace('class="article-live-table-wrap"', 'class="article-live-table-wrap article-comparison-accessible"');
    const art = '<div class="article-comparison-art" data-source-comparison="' + esc(table.id) + '">' + picture + original + '</div>';
    return html.slice(0, start) + art + html.slice(end);
  }
  const figure = '<figure class="article-visual" data-source-comparison="' + esc(table.id) + '">' + picture + '<figcaption>' + esc(table.title) + '</figcaption></figure>';
  return html.slice(0, table.end) + figure + html.slice(table.end);
}
