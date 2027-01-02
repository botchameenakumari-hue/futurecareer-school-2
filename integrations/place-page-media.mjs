// Places page media in the right spot in the finished HTML, with no browser JavaScript.
//
// Why this exists: the layout used to append every image group to the end of <body> and rely on an
// inline script in BaseLayout.astro to move it into the page. On /services/ pages that script looked
// for a <main> element that does not exist, so the hero and context images stayed after the footer,
// and without JavaScript (crawlers, link previews) the blog images were hidden or at the bottom.
//
// What it does after the build (astro:build:done), by splicing exact source ranges found with parse5:
//   service pages   move the hero, diagram and context figures to directly after the page hero.
//   every page      correct width/height on local images to the real file size; point og:image/twitter:image at the
//                   article's own hero when it has one instead of the generic SVG.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'parse5';
import { applyArticlePortrait } from './article-portrait-covers.mjs';
import { editorialBlogCover } from './editorial-blog-covers.mjs';

import { addArticleSequence } from './article-sequence-art.mjs';

const SITE = 'https://futurecareerschool.com';

// A small, deliberately restrained visual system for newly added articles that do not yet
// have article-specific artwork. Existing article visuals always win; these are only used
// when a blog post would otherwise ship with no explanatory imagery at all.
const CATEGORY_HEROES = new Set([
  'career-change', 'career-guidance', 'career-options', 'college-degrees', 'freelancing-business',
  'government-jobs', 'interviews', 'job-search', 'linkedin-networking', 'medical-careers',
  'parents', 'resume', 'salary-growth', 'skills', 'stream-selection',
]);

// These service pages already have useful authored visuals or source content.
// Their generated route packs add repeated, generic or clipped cards, so keep
// the authored cover and page content without appending those packs.
const SUPPRESSED_ROUTE_VISUAL_SETS = new Set([
  '/services/career-counselling-and-career-guidance/best-career-assessment-platform/',
  '/services/career-counselling-and-career-guidance/career-counselling-after-10th/',
  '/services/career-counselling-and-career-guidance/best-career-counselling-online/',
  '/services/career-counselling-and-career-guidance/career-counselling-for-class-10-students/',
  '/services/career-counselling-and-career-guidance/group-career-counselling-session/',
  '/services/career-counselling-and-career-guidance/locations/',
  '/services/career-counselling-and-career-guidance/career-guidance-after-12th-online/',
  '/services/career-counselling-and-career-guidance/career-guidance-online/',
  '/services/assessments/big-5-personality-test-careers/',
  '/services/assessments/burnout-self-assessment/',
  '/services/assessments/business-skills-quiz-for-college-students/',
  '/services/assessments/career-readiness-self-assessment/',
]);

// Reject the old assessment placeholder graphic: it repeats the page title over a mostly blank canvas.
// The alt/title/caption pattern is a reliable signal because the image contains no page-specific guidance.
const hasGenericServiceVisualCopy = (meta) => {
  const alt = plainText(meta?.alt || '').toLocaleLowerCase();
  const title = plainText(meta?.title || '').toLocaleLowerCase();
  const caption = plainText(meta?.caption || '').toLocaleLowerCase();
  return alt.startsWith('career infographic: career direction overview for ')
    || title.startsWith('career direction overview for ')
    || caption.startsWith('the central decision shown for ');
};

const GENERIC_SERVICE_VISUAL_HEADINGS = new Set([
  'then choose what you would do',
  'picture with a full free career assessment',
  'useful real career decisions need stronger guidance',
  'help full student clarity needs stronger guidance',
]);

// This repeated three-step card is generic scaffolding, not page-specific guidance.
const GENERIC_SERVICE_SUMMARY_ITEMS = new Set([
  '01 clarity know the real choice',
  '02 skill plan build what travels',
  '04 review improve the next move',
]);
const hasGenericServiceSummaryItems = (meta) => {
  if (meta?.type !== 'summary' || !Array.isArray(meta.content?.items)) return false;
  const items = meta.content.items.map((item) => String(typeof item === 'string' ? item : item?.text || '').replace(/\s+/g, ' ').trim().toLocaleLowerCase());
  return items.length === GENERIC_SERVICE_SUMMARY_ITEMS.size && items.every((item) => GENERIC_SERVICE_SUMMARY_ITEMS.has(item));
};

const attr = (node, name) => (node.attrs || []).find((a) => a.name === name)?.value;
const classes = (node) => (attr(node, 'class') || '').split(/\s+/).filter(Boolean);
const elementChildren = (node) => (node.childNodes || []).filter((child) => child.tagName);

function* walkElements(node) {
  for (const child of node.childNodes || []) {
    if (child.tagName) {
      yield child;
      yield* walkElements(child);
    }
  }
}

function findFirst(root, predicate) {
  for (const el of walkElements(root)) if (predicate(el)) return el;
  return null;
}

const imageSizeCache = new Map();
function imageSize(publicDir, src) {
  if (imageSizeCache.has(src)) return imageSizeCache.get(src);
  let size = null;
  const file = path.join(publicDir, src);
  if (fs.existsSync(file)) {
    const b = fs.readFileSync(file);
    try {
      if (/\.webp$/.test(src) && b.toString('ascii', 0, 4) === 'RIFF') {
        const type = b.toString('ascii', 12, 16);
        if (type === 'VP8 ') size = { w: b.readUInt16LE(26) & 0x3fff, h: b.readUInt16LE(28) & 0x3fff };
        else if (type === 'VP8L') {
          const v = b.readUInt32LE(21);
          size = { w: (v & 0x3fff) + 1, h: ((v >> 14) & 0x3fff) + 1 };
        } else if (type === 'VP8X') size = { w: b.readUIntLE(24, 3) + 1, h: b.readUIntLE(27, 3) + 1 };
      } else if (/\.png$/.test(src)) size = { w: b.readUInt32BE(16), h: b.readUInt32BE(20) };
      else if (/\.jpe?g$/.test(src)) {
        let i = 2;
        while (i < b.length) {
          if (b[i] !== 0xff) {
            i += 1;
            continue;
          }
          const marker = b[i + 1];
          if (marker >= 0xc0 && marker <= 0xc3) {
            size = { h: b.readUInt16BE(i + 5), w: b.readUInt16BE(i + 7) };
            break;
          }
          i += 2 + b.readUInt16BE(i + 2);
        }
      }
    } catch {
      size = null;
    }
  }
  imageSizeCache.set(src, size);
  return size;
}

function setAttr(tag, name, value) {
  const re = new RegExp(`(\\s${name}=)("[^"]*"|'[^']*')`);
  const escaped = String(value).replace(/"/g, '&quot;');
  if (re.test(tag)) return tag.replace(re, `$1"${escaped}"`);
  return tag.replace(/^<img/, `<img ${name}="${escaped}"`);
}

function conciseAltText(value) {
  const alt = String(value || '').replace(/\s+/g, ' ').trim();
  if (alt.length <= 125) return alt;
  const firstSentence = alt.match(/^.*?[.!?](?=\s|$)/u)?.[0] || alt;
  if (firstSentence.length >= 35 && firstSentence.length <= 125) return firstSentence;
  const source = firstSentence.length < 35 ? alt : firstSentence;
  const limit = 121;
  const candidates = [...source.slice(0, limit).matchAll(/[,;:—–]/gu)];
  let end = candidates.at(-1)?.index ?? -1;
  if (end < 55) end = source.lastIndexOf(' ', limit);
  const concise = source.slice(0, end > 0 ? end : limit).trim().replace(/[,;:—–]+$/u, '');
  return concise.length ? concise + '.' : source.slice(0, limit).trim() + '.';
}
function fixImageTags(html, publicDir) {
  return html.replace(/<img\b[^>]*>/g, (tag) => {
    const src = (tag.match(/\ssrc="([^"]*)"/) || [])[1];
    if (!src) return tag;
    const local = src.replace(SITE, '');
    let next = tag;
    const altMatch = next.match(/\salt=("([^"]*)"|'([^']*)')/i);
    if (altMatch) {
      const currentAlt = altMatch[2] ?? altMatch[3] ?? '';
      const conciseAlt = conciseAltText(currentAlt);
      if (conciseAlt !== currentAlt) next = setAttr(next, 'alt', conciseAlt);
    }
    // Image title tooltips add repetitive, reader-facing text and are not needed
    // when the image already has meaningful alt text.
    next = next.replace(/\s+title=(?:"[^"]*"|'[^']*'|[^\s>]+)/i, '');
    if (!local.startsWith('/images/') && !local.startsWith('/blog/')) {
      return next;
    }
    const size = /\.(webp|jpe?g|png)$/.test(local) ? imageSize(publicDir, local) : null;
    if (size) {
      next = setAttr(next, 'width', size.w);
      next = setAttr(next, 'height', size.h);
    }
    return next;
  });
}

function splice(html, operations) {
  let out = html;
  for (const op of [...operations].sort((a, b) => b.start - a.start)) out = out.slice(0, op.start) + op.text + out.slice(op.end);
  return out;
}

function insertionPointInside(container, html) {
  const kids = elementChildren(container);
  if (kids.length >= 2) return kids[1].sourceCodeLocation.startOffset;
  return container.sourceCodeLocation.endTag?.startOffset ?? container.sourceCodeLocation.endOffset;
}

function processService(html, doc) {
  const body = findFirst(doc, (el) => el.tagName === 'body');
  const kids = elementChildren(body);
  const media = kids.filter((el) => ['bofu-image', 'bofu-diagrams', 'bofu-context-visual'].some((c) => classes(el).includes(c)));
  if (!media.length) return null;
  // Place service visuals after the authored hero so the H1 and lead copy remain first.
  const hero = findFirst(body, (el) => attr(el, 'id') === 'hero');
  const navEl = findFirst(body, (el) => el.tagName === 'header' && attr(el, 'id') === 'nav');
  const navSiblings = navEl && navEl.parentNode ? elementChildren(navEl.parentNode) : [];
  const navIndex = navSiblings.indexOf(navEl);
  const operations = [];
  const target = navIndex >= 0 ? navSiblings[navIndex + 1] : null;
  if (media.length && !media.includes(hero)) {
    const mediaHtml = media.map((m) => html.slice(m.sourceCodeLocation.startOffset, m.sourceCodeLocation.endOffset)).join('\n');
    for (const m of media) operations.push({ start: m.sourceCodeLocation.startOffset, end: m.sourceCodeLocation.endOffset, text: '' });
    const at = hero?.sourceCodeLocation?.endOffset
      ?? (target ? (['article', 'main'].includes(target.tagName) ? insertionPointInside(target, html) : target.sourceCodeLocation.endOffset) : null);
    if (at !== null) operations.push({ start: at, end: at, text: '\n' + mediaHtml + '\n' });
  }
  return splice(html, operations);
}

function setMeta(html, property, content) {
  const re = new RegExp(`(<meta (?:property|name)="${property}" content=")[^"]*(")`);
  return re.test(html) ? html.replace(re, `$1${content}$2`) : html;
}

function fixSocialImage(html, publicDir) {
  const og = (html.match(/<meta property="og:image" content="([^"]*)"/) || [])[1];
  if (!og) return html;
  let imageSrc;
  try {
    const parsed = new URL(og, SITE);
    if (parsed.origin !== new URL(SITE).origin) return html;
    imageSrc = parsed.pathname;
  } catch {
    return html;
  }
  let out = html;
  if (imageSrc.endsWith('.svg')) {
    const body = html.slice(html.indexOf('<body'));
    const match = body.match(/<img\b[^>]*\ssrc="(\/images\/blog\/[^\"]+\.(?:webp|jpe?g|png))"/);
    if (!match) return html;
    imageSrc = match[1];
    out = setMeta(out, 'og:image', SITE + imageSrc);
    out = setMeta(out, 'twitter:image', SITE + imageSrc);
  }
  const size = imageSize(publicDir, imageSrc);
  if (size) {
    out = setMeta(out, 'og:image:width', size.w);
    out = setMeta(out, 'og:image:height', size.h);
  }
  return out;
}

function plainText(value) {
  return value
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function visualWordCount(value) {
  return plainText(String(value || '')).match(/[\p{L}\p{N}₹%]+(?:[’'][\p{L}\p{N}]+)?/gu)?.length || 0;
}

function compactVisualLabel(value) {
  const source = plainText(String(value || '')).replace(/\([^)]*\)/g, ' ').replace(/\s+/g, ' ').trim();
  const concisePatterns = [
    [/^turnkey platforms like livspace and homelane have created\b/i, 'Turnkey Platforms Create New Jobs'],
    [/^smart-metering rollouts and ai-assisted scada tools have already changed\b/i, 'Smart Metering and SCADA Change Junior Work'],
    [/^at the same time,? india has just over 600 qualified actuaries\b/i, 'India Has a Shortage of Qualified Actuaries'],
    [/^architecture with registration:? a practice has\b/i, 'Registered Architects Can Build a Practice'],
    [/^build or confirm an emergency fund\b/i, 'Emergency fund runway'],
    [/^if you are financing a course\b/i, 'Course cost against realistic income'],
    [/^separate\b.*\bfinancial risk\b/i, 'Career change plus financial risk'],
    [/^confusing a growing sector with a growing role\b/i, 'Sector Growth Is Not Role Growth'],
    [/^ignoring what AI is doing to the entry layer\b/i, 'AI Changes Entry-Level Work'],
    [/^underestimating how long skills take to compound\b/i, 'Skill Building Takes Time'],
  ];
  for (const [pattern, label] of concisePatterns) if (pattern.test(source)) return label;
  const firstSentence = source.match(/^[^.!?]*[.!?](?:\s|$)/)?.[0]?.trim() || '';
  if (firstSentence && visualWordCount(firstSentence) <= 9) return firstSentence;
  const cleaned = source
    .replace(/^(?:if|when)\s+(?:you|you are|you\u2019re|you've|you have)\s+/i, '')
    .replace(/\bI am changing fields\b/gi, 'career change')
    .replace(/\bI am also taking on\b/gi, 'adding');
  const stopWords = new Set(['a', 'an', 'the', 'and', 'or', 'to', 'of', 'for', 'in', 'on', 'with', 'from', 'at', 'by', 'as', 'if', 'when', 'you', 'your', 'they', 'them', 'their', 'this', 'that', 'these', 'those', 'is', 'are', 'was', 'were', 'be', 'been', 'being', 'can', 'could', 'should', 'would', 'will', 'do', 'does', 'did', 'it', 'its', 'who', 'which', 'what', 'how', 'whether', 'also', 'usually', 'just', 'only', 'very', 'more', 'most', 'some', 'any', 'before', 'after', 'while', 'because', 'not', 'then', 'than']);
  const tokens = cleaned.match(/[₹$]?\d[\d,.]*(?:[–-]\d[\d,.]*)?%?|[\p{L}][\p{L}\p{N}'’–-]*/gu) || [];
  const phraseTokens = tokens.slice(0, 7);
  while (phraseTokens.length > 2 && stopWords.has(phraseTokens.at(-1).toLowerCase())) phraseTokens.pop();
  const label = phraseTokens.join(' ').replace(/^\p{L}/u, (letter) => letter.toLocaleUpperCase());
  const sourceOffset = source.toLocaleLowerCase().indexOf(label.toLocaleLowerCase());
  const remainder = sourceOffset >= 0 ? source.slice(sourceOffset + label.length).trim() : '';
  const stopsBeforeUnit = /(?:₹|\$|\b(?:rs\.?|inr)\b)?\s*\d[\d,.]*$/i.test(label)
    && /^(?:lakh|lakhs|crore|crores|lpa|percent|%|per month|a month|per year|a year|years?|months?)\b/i.test(remainder);
  if (label && visualWordCount(label) >= 3 && !isIncompleteTableCell(label) && !stopsBeforeUnit) return label;
  return 'Open the full detail';
}

function escapeAttr(value) {
  return String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function escapeHtml(value) {
  return String(value ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function cleanVisualText(value) {
  return String(value ?? '')
    .replace(/\bBBA career options: what the degree actually leads to\b/gi, 'Careers after a BBA')
    .replace(/\bBest fit if(?:\.\.\.|…)/gi, 'Best fit when')
    .replace(/\bI know I lack experience, but(?:\.\.\.|…)/gi, 'I have no experience in this field.')
    .replace(/,?\s*\bstrongest growth first\b[.!]?/gi, '').trim();
}

function escapeVisualText(value) {
  return escapeHtml(cleanVisualText(value));
}

function generatedBlogRoot(publicDir, category, pageSlug) {
  const key = generatedBlogKey(category, pageSlug);
  for (const version of ['generated-r12', 'generated-r11']) {
    const root = path.join(publicDir, 'images', 'blog', version, key);
    if (fs.existsSync(path.join(root, 'index.json'))) return root;
  }
  return path.join(publicDir, 'images', 'blog', 'generated-r11', key);
}
function generatedBlogFiles(publicDir, category, pageSlug) {
  const root = generatedBlogRoot(publicDir, category, pageSlug);
  if (!fs.existsSync(root)) return [];
  const manifestPath = path.join(root, 'index.json');
  if (fs.existsSync(manifestPath)) {
    try {
      const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
      // Pages with deliberately authored, section-specific figures keep their
      // own semantic <figure> markup and responsive WebP pairs. Do not replace
      // those figures with the generic generated live-visual renderer.
      if (manifest.authoredPageVisuals === true) return [];
      return (manifest.visuals || [])
        .slice(0, 8)
        // Support visuals with structured content render as responsive HTML;
        // their old raster twins are not part of the page and need not exist.
        .filter((visual) => typeof visual.file === 'string'
          && (visual.content || fs.existsSync(path.join(root, visual.file))))
        .map((visual) => '/' + path.relative(publicDir, path.join(root, visual.file)).split(path.sep).join('/'));
    } catch {
      return [];
    }
  }
  const order = { hero: 0, summary: 1, matrix: 2, chain: 3, checklist: 4, proof: 5, detail: 6 };
  return fs.readdirSync(root)
    .filter((name) => new RegExp(`^${pageSlug.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}-(?:hero|summary|matrix|chain|checklist|proof|detail)(?:-\\d{2})?\\.webp$`).test(name))
    .sort((a, b) => {
      const type = (name) => name.match(/-(hero|summary|matrix|chain|checklist|proof|detail)(?:-\d{2})?\.webp$/)?.[1] || 'detail';
      return (order[type(a)] - order[type(b)]) || a.localeCompare(b);
    })
    .slice(0, 5)
    .map((file) => '/' + path.relative(publicDir, path.join(root, file)).split(path.sep).join('/'));
}

function generatedRouteFiles(publicDir, route) {
  const segments = route.split('/').filter(Boolean);
  const pageSlug = segments.at(-1);
  const category = segments.slice(0, -1).join('-');
  return generatedBlogFiles(publicDir, category, pageSlug);
}

function generatedBlogKey(category, pageSlug) {
  let key = 0;
  for (const character of `${category}/${pageSlug}`) key = (key * 31 + character.charCodeAt(0)) >>> 0;
  return String(key).padStart(10, '0');
}

function generatedBlogSocial(publicDir, category, pageSlug) {
  const file = path.join(generatedBlogRoot(publicDir, category, pageSlug), pageSlug + '-social.jpg');
  return fs.existsSync(file) ? '/' + path.relative(publicDir, file).split(path.sep).join('/') : null;
}

function generatedVisualLabel(type, pageTitle = 'this career guide', sectionTitle = '') {
  const cleanLabel = (value) => plainText(value || '').replace(/\b(undefined|tbd|lorem|checkpoint|gate|leverage|cohort|heuristic)\b/gi, '').replace(/\.\.\.|…/g, '').replace(/\s+/g, ' ').trim().split(/\s+/).slice(0, 9).join(' ');
  const subject = cleanLabel(pageTitle) || 'career guide';
  const section = cleanLabel(sectionTitle);
  const labels = { hero: `${subject} career decision overview`, summary: `${subject} career planning key ideas`, matrix: `${subject} options comparison table`, chain: `${subject} step by step planning sequence`, checklist: `${subject} career decision checklist`, proof: `${subject} career figures and evidence`, detail: section ? `${section} section explainer` : `${subject} career section summary` };
  return cleanLabel(labels[type] || `${subject} explainer`);
}

function visualType(src) {
  return src.match(/-(hero|summary|matrix|chain|checklist|proof|detail)(?:-\d{2})?\.webp$/)?.[1] || 'detail';
}

function generatedDetailFiles(publicDir, category, pageSlug) {
  const root = generatedBlogRoot(publicDir, category, pageSlug);
  if (!fs.existsSync(root)) return [];
  return fs.readdirSync(root).filter((name) => new RegExp(`^${pageSlug.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}-detail-\\d{2}\\.webp$`).test(name)).sort()
    .map((name) => '/' + path.relative(publicDir, path.join(root, name)).split(path.sep).join('/'));
}

function generatedVisualMeta(publicDir, src) {
  const manifestPath = path.join(publicDir, path.dirname(src).replace(/^\//, ''), 'index.json');
  if (!fs.existsSync(manifestPath)) return null;
  try {
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    return manifest.visuals?.find((visual) => visual.file === path.basename(src)) || null;
  } catch {
    return null;
  }
}

function headingTargets(html) {
  return [...html.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/gi)].map((match, index) => ({
    index,
    start: match.index,
    end: match.index + match[0].length,
    id: (match[0].match(/\bid="([^"]+)"/i) || [])[1] || '',
    text: plainText(match[1]).trim(),
  }));
}

function sourceTablesForSection(html, sectionTitle) {
  const normalize = (value) => plainText(String(value || '')).toLocaleLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  const target = normalize(sectionTitle);
  if (!target) return [];
  const headings = headingTargets(html);
  const index = headings.findIndex((heading) => normalize(heading.text) === target);
  if (index < 0) return [];
  const sectionHtml = html.slice(headings[index].end, headings[index + 1]?.start ?? html.length);
  const document = parse(sectionHtml);
  const descendants = (node, tagName) => {
    const matches = [];
    const visit = (current) => {
      for (const child of current.childNodes || []) {
        if (child.tagName === tagName) matches.push(child);
        visit(child);
      }
    };
    visit(node);
    return matches;
  };
  const textContent = (node) => node.nodeName === '#text'
    ? node.value || ''
    : (node.childNodes || []).map(textContent).join(' ');
  return descendants(document, 'table').map((table) => {
    const rows = descendants(table, 'tr');
    const cellNodes = (row) => (row.childNodes || []).filter((child) => child.tagName === 'th' || child.tagName === 'td');
    const header = rows.find((row) => cellNodes(row).some((cell) => cell.tagName === 'th'));
    if (!header) return null;
    const columns = cellNodes(header).filter((cell) => cell.tagName === 'th').map((cell) => plainText(textContent(cell)));
    if (!columns.length) return null;
    const dataRows = rows.filter((row) => row !== header && cellNodes(row).some((cell) => cell.tagName === 'td')).map((row) => {
      const cells = cellNodes(row);
      return cells.map((cell) => plainText(textContent(cell)));
    });
    if (!dataRows.length || dataRows.some((row) => row.length !== columns.length || row.some((cell) => !cell))) return null;
    return { columns, rows: dataRows };
  }).filter(Boolean);
}

function restoreSourceTables(visual, html) {
  if (visual.type !== 'matrix' || !visual.content) return visual;
  const restore = (block) => {
    if (block.kind !== 'table' || !block.sourceSectionTitle) return block;
    const sourceTables = sourceTablesForSection(html, block.sourceSectionTitle);
    if (!sourceTables.length) return block;
    return {
      ...block,
      columns: sourceTables[0].columns,
      rows: sourceTables[0].rows,
      tables: sourceTables,
      sourceTables,
    };
  };
  if (visual.content.kind === 'bundle' && Array.isArray(visual.content.blocks)) {
    return { ...visual, content: { ...visual.content, blocks: visual.content.blocks.map(restore) } };
  }
  return { ...visual, content: restore(visual.content) };
}

function insertAfterHeading(html, visual, keywords, used) {
  const headings = headingTargets(html);
  const normalize = (value) => plainText(value).toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').replace(/\s+/g, ' ').trim();
  const stopWords = new Set(['the', 'a', 'an', 'for', 'to', 'of', 'and', 'in', 'on', 'by', 'with', 'you', 'your', 'what', 'how', 'who', 'this', 'from', 'before', 'after', 'around', 'at', 'it', 'is', 'are', 'should', 'why', 'gets', 'get', 'no', 'do', 'use', 'article', 'ideas', 'key', 'details', 'sections']);
  const labels = [
    ...[...visual.matchAll(/<h3\b[^>]*>([\s\S]*?)<\/h3>/gi)].map((match) => match[1]),
    ...[...visual.matchAll(/<summary\b[^>]*>([\s\S]*?)<\/summary>/gi)].map((match) => match[1]),
  ].map(normalize).filter((label) => label && !/^(?:key ideas from this article|section details|explore \d+ sections|open .* details)$/.test(label));
  const contentWords = new Set(
    (normalize(plainText(visual)).split(' '))
      .filter((word) => word.length > 2 && !stopWords.has(word)),
  );
  const sourceSections = (visual.match(/\bdata-source-sections="([^"]*)"/i)?.[1] || '').split(',').filter(Boolean);
  const sourceTarget = sourceSections
    // Source section IDs are authoritative even when another visual already
    // uses the same section. Keep related cards beside their actual source
    // instead of sending later cards to an unrelated unused heading.
    .map((id) => headings.find((heading) => heading.id === id))
    .find(Boolean);
  const scored = headings.filter((heading) => !used.has(heading.index)).map((heading) => {
    const headingText = normalize(heading.text);
    const headingWords = new Set(headingText.split(' ').filter((word) => word.length > 2 && !stopWords.has(word)));
    let score = 0;
    for (const label of labels) {
      if (label === headingText || label.includes(headingText) || headingText.includes(label)) score = Math.max(score, 100 + Math.min(headingText.length, label.length));
      const labelWords = new Set(label.split(' ').filter((word) => word.length > 2 && !stopWords.has(word)));
      const overlap = [...labelWords].filter((word) => headingWords.has(word)).length;
      score = Math.max(score, overlap);
    }
    const contentOverlap = [...contentWords].filter((word) => headingWords.has(word)).length;
    if (contentOverlap >= 2) score = Math.max(score, 10 + contentOverlap);
    return { heading, score };
  }).sort((a, b) => b.score - a.score || a.heading.index - b.heading.index);
  const semantic = scored[0]?.score >= 2 ? scored[0].heading : null;
  const preferred = sourceTarget || semantic || headings.find((heading) => !used.has(heading.index) && keywords.some((keyword) => normalize(heading.text).includes(normalize(keyword))));
  const target = preferred || headings.find((heading) => !used.has(heading.index));
  if (!target) {
    const closing = /<\/(?:main|article|body)>/i.exec(html);
    return closing ? html.slice(0, closing.index) + visual + '\n' + html.slice(closing.index) : html + visual;
  }
  let placedVisual = visual;
  if (target) {
    const headingTag = (visual.match(/<h3\b[^>]*>[\s\S]*?<\/h3>/i) || [])[0] || '';
    const innerHeading = (headingTag.match(/<h3\b[^>]*>([\s\S]*?)<\/h3>/i) || [])[1] || '';
    const visualWords = plainText(innerHeading).toLocaleLowerCase().match(/[\p{L}\p{N}]+/gu) || [];
    const sourceWords = normalize(target.text).split(' ').filter(Boolean);
    const sourceWordSet = new Set(sourceWords);
    const sharedWords = visualWords.filter((word) => sourceWordSet.has(word));
    const genericVisualHeadings = new Set([
      'compare the main options', 'questions worth asking', 'useful figures',
      'key ideas at a glance', 'key ideas to weigh', 'practical next steps', 'supporting evidence',
      'evidence to keep in view',
    ]);
    const normalizedVisualHeading = normalize(plainText(innerHeading));
    const targetIsContextual = target === sourceTarget
      || target === semantic
      || (target === preferred && keywords.some((keyword) => normalize(target.text).includes(normalize(keyword))));
    // Some authored/generated card headings are clipped at the start or end
    // (for example, "Me About Yourself Without a Work History"). When the
    // card's words clearly belong to its selected source section, use that
    // complete section heading so the visual remains understandable.
    const headingStartsLowercase = /^\p{Ll}/u.test(plainText(innerHeading).trim());
    const headingIsIncomplete = isIncompleteVisualHeading(innerHeading);
    if (headingTag && sourceTarget && (headingStartsLowercase || headingIsIncomplete)) {
      // A lowercase or unfinished title is usually clipped or stitched.
      // Use the authored heading for the linked source section instead.
      placedVisual = visual.replace(headingTag, `<h3>${escapeVisualText(target.text)}</h3>`);
    } else if (headingTag && visualWords.length >= 3 && sharedWords.length >= 4 && sharedWords.length / visualWords.length >= 0.65) {
      placedVisual = visual.replace(headingTag, `<h3>${escapeVisualText(target.text)}</h3>`);
    } else if (headingTag && genericVisualHeadings.has(normalizedVisualHeading) && targetIsContextual
      && !genericVisualHeadings.has(normalize(target.text))) {
      // Replace repeated type-only headings with the selected article section;
      // the visual's kicker already identifies whether it is a comparison,
      // checklist, figure set, summary, sequence, or evidence card.
      placedVisual = visual.replace(headingTag, `<h3>${escapeVisualText(target.text)}</h3>`);
    }
    const finalHeadingHtml = (placedVisual.match(/<h3\b[^>]*>([\s\S]*?)<\/h3>/i) || [])[1] || '';
    const finalHeading = plainText(finalHeadingHtml).trim();
    if (finalHeading && /\baria-label="[^"]*"/i.test(placedVisual)) {
      placedVisual = placedVisual.replace(/\baria-label="[^"]*"/i, `aria-label="${escapeAttr(finalHeading)}"`);
    }
  }
  used.add(target.index);
  const following = html.slice(target.end);
  const adjacentVisuals = /^(?:\s*<figure\b[^>]*\barticle-live-visual\b[^>]*>[\s\S]*?<\/figure>)*/i.exec(following)?.[0] || '';
  const at = target.end + adjacentVisuals.length;
  return html.slice(0, at) + '\n' + placedVisual + html.slice(at);
}

function pageHeadings(html) {
  return [...html.matchAll(/<h[23]\b[^>]*>([\s\S]*?)<\/h[23]>/gi)]
    .map((match) => plainText(match[1])).filter((value) => value && !/career counselling|scalability|checkpoint|gate|short answer|what to verify/i.test(value)).slice(0, 6);
}

function replaceBlogVisualsLegacy(html, publicDir, category, pageSlug) {
  const h1 = (html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i) || [])[1];
  const pageTitle = plainText(h1 || 'this career article');
  const headings = pageHeadings(html);
  const generated = generatedBlogFiles(publicDir, category, pageSlug);
  if (generated.length < 5) return html;
  const visuals = generated.slice(0, 5).map((src, index) => {
    const mobile = src.replace(/\.webp$/i, '-mobile.webp');
    return {
      src,
      mobile: fs.existsSync(path.join(publicDir, mobile.slice(1))),
      label: generatedVisualLabel(index, pageTitle, headings),
      width: imageSize(publicDir, src)?.w || 1000,
      height: imageSize(publicDir, src)?.h || 1500,
      type: ['hero', 'summary', 'matrix', 'chain', 'checklist', 'proof'][index],
    };
  });
  const figure = (visual, index) => {
    const alt = visual.label;
    const caption = visual.label;
    const loading = index === 0 ? 'eager' : 'lazy';
    const priority = index === 0 ? ' fetchpriority="high"' : '';
    const image = `<img src="${visual.src}" alt="${escapeAttr(alt)}" width="${visual.width}" height="${visual.height}" loading="${loading}" decoding="async"${priority}>`;
    const picture = visual.mobile ? `<picture><source media="(max-width: 640px)" srcset="${visual.src.replace(/\.webp$/i, '-mobile.webp')}">${image}</picture>` : image;
    return `<figure class="article-visual${index === 0 ? ' article-visual--hero' : ''}" data-visual-type="${visual.type}">${picture}<figcaption>${escapeAttr(caption)}</figcaption></figure>`;
  };
  let out = html.replace(/<figure\b[^>]*class="[^"]*\b(?:article-cover|article-visual)\b[^"]*"[^>]*>[\s\S]*?<\/figure>/gi, '');
  const lead = /<p\b[^>]*class="[^"]*lead-para[^\"]*"[^>]*>[\s\S]*?<\/p>/i.exec(out);
  const h1Tag = /<h1\b[^>]*>[\s\S]*?<\/h1>/i.exec(out);
  const heroAt = lead ? lead.index + lead[0].length : h1Tag ? h1Tag.index + h1Tag[0].length : -1;
  const hero = figure(visuals[0], 0);
  if (heroAt >= 0) out = out.slice(0, heroAt) + '\n' + hero + out.slice(heroAt);
  else out = insertAfterHeading(out, hero, [], new Set());
  const used = new Set();
  const routes = [
    ['summary', ['short answer', 'overview', 'real picture', 'why', 'what this means']],
    ['matrix', ['compare', 'comparison', 'table', 'options', 'paths', 'difference', 'versus', ' vs ']],
    ['chain', ['steps', 'process', 'how to', 'roadmap', 'plan', 'become', 'build']],
    ['checklist', ['checklist', 'questions', 'mistakes', 'avoid', 'before you', 'choose']],
    ['proof', ['salary', 'pay', 'cost', 'fee', 'money', 'budget', 'time', 'years', 'figure']],
  ];
  for (let i = 0; i < routes.length; i += 1) {
    const [, keywords] = routes[i];
    out = insertAfterHeading(out, figure(visuals[i + 1], i + 1), keywords, used);
  }
  const details = generatedDetailFiles(publicDir, category, pageSlug);
  for (let i = 0; i < details.length; i += 1) {
    const src = details[i];
    const mobile = src.replace(/\.webp$/i, '-mobile.webp');
    const label = `${pageTitle} section explainer ${i + 1}`;
    const image = `<figure class="article-visual article-visual--detail" data-visual-type="detail"><picture><source media="(max-width: 640px)" srcset="${mobile}"><img src="${src}" alt="${escapeAttr(label)}" width="${imageSize(publicDir, src)?.w || 1000}" height="${imageSize(publicDir, src)?.h || 667}" loading="lazy" decoding="async"><\/picture><figcaption>${escapeAttr(`Key facts from ${pageTitle} section ${i + 1}`)}</figcaption></figure>`;
    out = insertAfterHeading(out, image, ['background', 'context', 'why', 'what', 'overview'], used);
  }
  return out;
}

function replaceRouteVisualsLegacy(html, publicDir, route) {
  const generated = generatedRouteFiles(publicDir, route);
  if (generated.length < 5) return html;
  const h1 = (html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i) || [])[1];
  const pageTitle = plainText(h1 || 'this career guide');
  const headings = pageHeadings(html);
  const visuals = generated.slice(0, 5).map((src, index) => {
    const mobile = src.replace(/\.webp$/i, '-mobile.webp');
    return {
      src,
      mobile: fs.existsSync(path.join(publicDir, mobile.slice(1))),
      label: generatedVisualLabel(index, pageTitle, headings),
      width: imageSize(publicDir, src)?.w || 1000,
      height: imageSize(publicDir, src)?.h || 1500,
      type: ['hero', 'summary', 'matrix', 'chain', 'checklist', 'proof'][index],
    };
  });
  const figure = (visual, index) => {
    const alt = visual.label;
    const image = `<img src="${visual.src}" alt="${escapeAttr(alt)}" width="${visual.width}" height="${visual.height}" loading="${index === 0 ? 'eager' : 'lazy'}" decoding="async"${index === 0 ? ' fetchpriority="high"' : ''}>`;
    const picture = visual.mobile ? `<picture><source media="(max-width: 640px)" srcset="${visual.src.replace(/\.webp$/i, '-mobile.webp')}">${image}</picture>` : image;
    return `<figure class="resource-visual${index === 0 ? ' resource-visual-hero' : ''}" data-visual-type="${visual.type}">${picture}<figcaption>${escapeAttr(visual.label)}</figcaption></figure>`;
  };
  let out = html.replace(/<figure\b[^>]*class="(?:[^"]*bofu-image[^"]*|[^"]*visual[^"]*)"[^>]*>[\s\S]*?<\/figure>/gi, '');
  const h1Tag = /<h1\b[^>]*>[\s\S]*?<\/h1>/i.exec(out);
  const hero = figure(visuals[0], 0);
  if (h1Tag) { const at = h1Tag.index + h1Tag[0].length; out = out.slice(0, at) + '\n' + hero + out.slice(at); }
  else out = insertAfterHeading(out, hero, [], new Set());
  const used = new Set();
  const keywords = [
    ['what you get', 'included', 'outcome', 'session', 'steps'],
    ['compare', 'options', 'difference', 'path'],
    ['how', 'process', 'plan', 'next'],
    ['who', 'fit', 'for you', 'choose'],
    ['cost', 'price', 'fee', 'budget', 'time'],
  ];
  for (let i = 0; i < keywords.length; i += 1) out = insertAfterHeading(out, figure(visuals[i + 1], i + 1), keywords[i], used);
  return out;
}

// Remove stock advice from visual copy while retaining the source section IDs
// and titles used to locate the original article content.
function cleanEditorialVisual(visual) {
  const filler = [
    /high income opportunities come from finished work in one lane\.?/gi,
    /spend the rest on tools, practice and a reserve\.?/gi,
    /the rest can fund a laptop, practice time and a reserve\.?/gi,
    /this point needs evidence before choosing\.?/gi,
    /proof you can show supports an earlier path to financial freedom\.?/gi,
    /this guide is part of our set of career option guides\.?/gi,
  ];
  // The source sometimes labels a hypothetical family budget as an illustration.
  // Those amounts must never be promoted to factual figures in an explainer.
  const syntheticBudget = (value) => /\b(?:an?\s+)?illustration,?\s+not a real fee\b|\bour strongest suggestion:\s*keep (?:any new degree or course|a course or degree) fee near a tenth\b/i.test(String(value || ''));
  const genericVisualCopy = new Set([
    'The goal is not generic advice.',
    'Good guidance should reduce noise in the right order.',
    'For professionals who need clearer pivots, stronger compensation, and higher-use career moves.',
    'Salary ceilings, random upskilling, weak positioning, and pivots that waste time and money.',
    'Avoid wrong streams, weak degrees, and low-value skill choices.',
    'Choose future-ready skills instead of outdated paths that slow growth.',
    'Avoid random courses, weak applications, and low-signal career moves.',
    'Choose higher-value skills and clearer role direction earlier.',
    'Build a clearer next step through a series of better decisions.',
    'The free assessment gives signals.',
    'The assessment shows use and risk.',
  ]);
  const cleanCopy = (value) => {
    if (genericVisualCopy.has(String(value || '').replace(/\\s+/g, ' ').trim())) return '';
    if (syntheticBudget(value)) return '';
    // Promotional claims add no evidence to a decision card.
    if (/\b(?:earlier financial freedom|faster path to financial freedom|earlier path to financial freedom|decisions that unlock high income)\b/i.test(value)) return '';
    let result = value;
    for (const pattern of filler) result = result.replace(pattern, ' ');
    return result.replace(/\bWho pays you\s+(?=[\p{L}\p{N}])/giu, 'Who pays: ')
      .replace(/\bWhat earns trust\s+(?=[\p{L}\p{N}])/giu, 'What earns trust: ')
      .replace(/\s+/g, ' ').trim();
  };
  const withoutRanking = (value) => String(value || '')
    .replace(/(?:,\s*|\s*[-–—:]\s*)?strongest growth first\s*[.!]?$/i, '').trim();
  const visit = (node, key = '') => {
    if (typeof node === 'string') {
      if (key === 'sourceSectionTitle' || key === 'sectionHref' || key === 'sectionLinkText' || key === 'file') return node;
      if (key === 'heading' || key === 'title' || key === 'caption') return withoutRanking(cleanCopy(node));
      return cleanCopy(node);
    }
    if (Array.isArray(node)) return node.map((item) => visit(item, key)).filter((item) => item !== null && (typeof item !== 'string' || item.length));
    if (!node || typeof node !== 'object') return node;
    if (syntheticBudget(node.source) || syntheticBudget(node.text)) return null;
    const out = Object.fromEntries(Object.entries(node).map(([k, v]) => [k, visit(v, k)]));
    if (typeof node.heading === 'string' && /strongest growth first/i.test(node.heading)) {
      out.heading = withoutRanking(node.sourceSectionTitle) || withoutRanking(node.heading);
    }
    if (Array.isArray(out.items)) out.items = out.items.filter((item) => item && (typeof item === 'string' ? item : item.text || item.heading));
    return out;
  };
  const result = visit(visual);
  result.omittedSyntheticBudget = /\b(?:an?\s+)?illustration,?\s+not a real fee\b/i.test(JSON.stringify(visual.content || ''));
  if (/strongest growth first/i.test(visual.heading || '') && !result.heading)
    result.heading = withoutRanking(visual.content?.sourceSectionTitle || visual.title);
  return result;
}

function visualDescriptor(src, publicDir, pageTitle) {
  const meta = generatedVisualMeta(publicDir, src);
  const mobileFile = typeof meta?.mobile === 'string' && meta.mobile.trim()
    ? `${path.posix.dirname(src)}/${path.basename(meta.mobile)}`
    : src.replace(/\.webp$/i, '-mobile.webp');
  const type = meta?.type || visualType(src);
  const mobileSize = fs.existsSync(path.join(publicDir, mobileFile.slice(1))) ? imageSize(publicDir, mobileFile) : null;
  return {
    src,
    type,
    mobile: fs.existsSync(path.join(publicDir, mobileFile.slice(1))) ? mobileFile : null,
    mobileWidth: mobileSize?.w || null,
    mobileHeight: mobileSize?.h || null,
    label: meta?.alt || generatedVisualLabel(type, pageTitle),
    alt: meta?.alt || generatedVisualLabel(type, pageTitle),
    title: meta?.title || '',
    caption: meta?.caption || meta?.alt || generatedVisualLabel(type, pageTitle),
    heading: meta?.heading || '',
    content: meta?.content || null,
    coverArtReviewed: meta?.coverArtReviewed === true,
    placement: meta?.placement || null,
    sourceSections: Array.isArray(meta?.sourceSections) ? meta.sourceSections : meta?.sourceSectionId ? [meta.sourceSectionId] : [],
    width: imageSize(publicDir, src)?.w || 1000,
    height: imageSize(publicDir, src)?.h || 1500,
  };
}

function liveVisualKicker(type) {
  return ({ summary: 'Key ideas', matrix: 'Compare clearly', chain: 'Try the path', checklist: 'Check first', proof: 'Numbers in context', detail: 'Read the evidence' })[type] || 'Career evidence';
}

function compactTableCell(value, maxWords = 6) {
  const source = cleanVisualText(value)
    .replace(/\bworking knowledge of\b/gi, '')
    .replace(/^(?:its|their|our|your)\s+(?:own\s+)?/i, '')
    .replace(/\s*\([^()]*\)/g, '')
    .replace(/,\s*(?:plus|with|because|while|which|and increasingly)\b[\s\S]*$/i, '')
    .replace(/\s+/g, ' ').trim();
  if (!source || (visualWordCount(source) <= maxWords && !isIncompleteTableCell(source))) return source;
  const badStart = new Set(['a', 'an', 'the', 'and', 'or', 'but', 'with', 'for', 'to', 'of', 'in', 'on', 'by', 'from', 'at', 'as', 'which', 'that', 'who', 'what', 'how']);
  const badEnd = new Set(['a', 'an', 'the', 'and', 'or', 'but', 'with', 'for', 'to', 'of', 'in', 'on', 'by', 'from', 'at', 'as', 'which', 'that', 'who', 'what', 'how', 'whether', 'if', 'unless', 'even', 'while', 'when', 'although', 'since', 'including', 'increasingly', 'regularly', 'usually', 'generally', 'especially', 'mostly']);
  const matches = [...source.matchAll(/\S+/g)];
  const candidates = [];
  for (let start = 0; start < matches.length; start += 1) {
    for (let length = Math.min(maxWords, matches.length - start); length >= 2; length -= 1) {
      const text = source.slice(matches[start].index, matches[start + length - 1].index + matches[start + length - 1][0].length).replace(/^[,;:]+|[,;:]+$/g, '').trim();
      const tokens = text.match(/[\p{L}\p{N}]+(?:[.,][\p{L}\p{N}]+)*/gu) || [];
      if (!tokens.length || tokens.length > maxWords || badStart.has(tokens[0].toLowerCase()) || badEnd.has(tokens.at(-1).toLowerCase()) || isIncompleteTableCell(text)) continue;
      let score = tokens.length * 1.5 - start * 1.2;
      if (/\d/.test(text)) score += 5;
      if (/[.!?]$/.test(text)) score += 0.5;
      if (/^(?:a|an|the|very|widely|roughly|about|approximately)\b/i.test(text)) score -= 2;
      candidates.push({ text, score, start, length });
    }
  }
  candidates.sort((a, b) => b.score - a.score || a.start - b.start || b.length - a.length);
  return candidates[0]?.text || '';
}

function topicMatrixPreview(pageTitle) {
  const title = plainText(String(pageTitle || '')).toLocaleLowerCase();
  const previews = [
    {
      match: /benefits and limits of career guidance/,
      columns: ['Guidance Can', 'Guidance Cannot', 'Next Step'],
      row: ['Explain routes, costs and timelines', 'Cannot replace official notices', 'Verify each current admission rule'],
    },
    {
      match: /emcee script and invitation for a career guidance programme/,
      columns: ['Programme Part', 'What to Say', 'Keep in Mind'],
      row: ['Welcome', 'Explain today’s career focus', 'Keep the purpose brief'],
    },
    {
      match: /how to get a product manager job after engineering/,
      columns: ['Hiring Path', 'Best Fit', 'Reality Check'],
      row: ['Structured APM program', 'Final-year students', 'Campus windows are narrow'],
    },
    {
      match: /starting a business vs job in india/,
      columns: ['Path', 'Income Floor', 'Main Trade-Off'],
      row: ['Salaried job', 'Fixed monthly income', 'Role limits the ceiling'],
    },
    {
      match: /how to support child during career confusion/,
      columns: ['What You See', 'Helpful Response', 'Avoid'],
      row: ['Child avoids the topic', 'Ask small, low-pressure questions', 'Skip forced serious talks'],
    },
    {
      match: /product manager skills roadmap india/,
      columns: ['Preparation', 'What It Shows', 'Reality Check'],
      row: ['Portfolio case study', 'Applied product judgment', 'Often outweighs certificates'],
    },
  ];
  return previews.find((preview) => preview.match.test(title)) || null;
}

function isIncompleteTableCell(value) {
  const text = plainText(String(value || '')).replace(/[.!?;:]+$/, '').trim();
  const tokens = text.match(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu) || [];
  if (!tokens.length) return true;
  const last = tokens.at(-1).toLowerCase();
  if (last === 'you' && /^what\s+(?:energizes|motivates|drives|interests|matters to)\b/i.test(text)) return false;
  return new Set([
    'a', 'an', 'the', 'and', 'or', 'but', 'with', 'for', 'to', 'of', 'in', 'on', 'by', 'from', 'at', 'as',
    'which', 'that', 'who', 'whose', 'what', 'how', 'because', 'than', 'whether', 'if', 'unless', 'even', 'while', 'when', 'although', 'since', 'including', 'can', 'could', 'would', 'should', 'will', 'have', 'has', 'had',
    'do', 'does', 'did', 'is', 'are', 'am', 'was', 'were', 'be', 'been', 'being', 'you', 'your', 'yours',
    'our', 'their', 'its', 'his', 'her', 'more', 'less', 'whole', 'piece', 'point', 'another', 'other', 'same',
    'consider', 'requires', 'require', 'needs', 'need', 'offers', 'offer', 'provides', 'provide', 'includes', 'include',
  ]).has(last);
}

function isIncompleteVisualHeading(value) {
  if (isIncompleteTableCell(value)) return true;
  const tokens = plainText(String(value || '')).match(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu) || [];
  const last = tokens.at(-1)?.toLowerCase();
  return new Set([
    'into', 'onto', 'upon', 'through', 'throughout', 'within', 'without', 'across', 'around', 'between',
    'under', 'over', 'before', 'after', 'during', 'until', 'toward', 'towards', 'against', 'among',
    'for', 'to', 'of', 'by', 'from', 'with', 'as', 'and', 'or', 'but',
    'this', 'that', 'these', 'those', 'one', 'whether', 'only', 'just', 'not', 'because', 'although',
  ]).has(last);
}

function compactSectionHeading(value) {
  const source = plainText(String(value || '')).replace(/[:;]+$/, '').replace(/\s+/g, ' ').trim();
  if (!source) return '';
  const colon = source.lastIndexOf(':');
  const candidates = [];
  if (colon >= 0) candidates.push(source.slice(colon + 1).trim());
  candidates.push(source.replace(/^(?:what|how|why|where|when|the)\s+/i, '')
    .replace(/\b(?:actually|really|realistic|the|a|an)\b/gi, ' ').replace(/\s+/g, ' ').trim());
  candidates.push(source);
  return candidates.find((candidate) => visualWordCount(candidate) <= 8 && !isIncompleteVisualHeading(candidate)) || '';
}
// Read numerical evidence from the article body, excluding existing figures.
// Generated visual metadata can contain a plausible value with the wrong label.
function articleEvidenceSentences(html) {
  const doc = parse(html);
  const result = [];
  const text = (node) => node.nodeName === '#text' ? node.value || ''
    : (node.childNodes || []).map(text).join(' ');
  function visit(node, body = false, excluded = false) {
    body = body || classes(node).includes('post-body');
    excluded = excluded || ['figure', 'script', 'style'].includes(node.tagName);
    if (body && !excluded && (['p', 'li', 'tr'].includes(node.tagName)
      || classes(node).includes('protocol-row'))) {
      const copy = plainText(text(node)).replace(/\s+/g, ' ').trim();
      for (const sentence of copy.split(/(?<=[.!?])\s+(?=[A-Z₹])/u))
        if (/\d/.test(sentence) && sentence.length >= 12 && sentence.length <= 400) result.push(sentence);
    }
    for (const child of node.childNodes || []) visit(child, body, excluded);
  }
  visit(doc);
  return [...new Set(result)];
}

function matchArticleFigure(figure, sentences) {
  if (!sentences) return figure;
  const value = String(figure.value || '');
  const numbers = value.match(/\d+(?:,\d{2,3})*(?:\.\d+)?/g) || [];
  if (!numbers.length) return null;
  const numberPattern = numbers.map((n) => n.replace(/,/g, '').replace(/\./g, '\\.').replace(/(\d)(?=(\d{3})+$)/g, '$1,?')).join('\\s*(?:[-–—]|to)\\s*');
  let pattern;
  try { pattern = new RegExp('(?<![\\d.])' + numberPattern + '(?![\\d.])', 'iu'); }
  catch { return null; }
  const stop = new Set(['this','that','with','from','they','their','about','roughly','years','year','hour','hours','required','estimated','level']);
  const words = (text) => new Set((String(text).toLowerCase().match(/[a-z]{4,}/g) || [])
    .filter((word) => !stop.has(word)).map((word) => word.slice(0, 5)));
  const sourceWords = words(figure.source || figure.text || figure.label);
  const labelWords = [...words(figure.label)];
  if (!labelWords.length) return null;
  const ranked = sentences.filter((sentence) => pattern.test(sentence)).map((sentence) => {
    const terms = words(sentence);
    const overlap = [...sourceWords].filter((word) => terms.has(word)).length;
    const labelMatches = labelWords.filter((word) => terms.has(word)).length;
    return { sentence, overlap, labelMatches };
  }).filter((item) => item.overlap >= 2
    && item.labelMatches >= Math.min(2, labelWords.length))
    .sort((a, b) => b.labelMatches - a.labelMatches || b.overlap - a.overlap || a.sentence.length - b.sentence.length);
  if (!ranked.length) return null;
  return { ...figure, source: ranked[0].sentence };
}

function liveVisualFigure(visual, index, className, pageTitle = '', pagePhraseState = new Set(), pageSourceText = [], articleEvidence = []) {
  const content = visual.content;
  if (!content) return visualFigure(visual, '', index, className);
  const heading = plainText(visual.heading || visual.caption || 'Career evidence').replace(/[:;]+$/, '').trim();
  const maxVisibleWords = Number.POSITIVE_INFINITY;
  const normalizeHeading = (value) => plainText(value).toLocaleLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  const contentBlocks = (content.kind === 'bundle' ? Array.isArray(content.blocks) ? content.blocks : [] : [content])
    .filter(Boolean)
    .map((block) => block.kind === 'figures'
      ? { ...block, figures: (Array.isArray(block.figures) ? block.figures : [])
        .map((figure) => matchArticleFigure(figure, articleEvidence)).filter(Boolean) }
      : block)
    .filter((block) => block.kind !== 'figures' || block.figures.length);
  if (visual.type === 'proof' && visual.omittedSyntheticBudget
    && !contentBlocks.some((block) => Array.isArray(block.figures) && block.figures.length)) {
    // An invented example cannot support a figures card. Keep the omission
    // visible to the build audit without publishing an empty or unrelated card.
    return '<!-- explanatory-budget-omitted -->';
  }
  if (!contentBlocks.length) return '';
  const blocks = visual.type === 'matrix'
    ? [...contentBlocks.filter((block) => block.kind === 'table'), ...contentBlocks.filter((block) => block.kind !== 'table')]
    : contentBlocks;
  const sourceText = [...pageSourceText, ...blocks.flatMap((block) => Array.isArray(block.figures) ? block.figures.map((item) => item.source || '') : [])]
    .map((value) => plainText(String(value || '')).toLocaleLowerCase().replace(/[^\p{L}\p{N}₹%]+/gu, ' ').trim())
    .filter(Boolean);
  const remaining = blocks.slice(1);
  const remainingHeading = remaining.map((block) => plainText(block.heading || block.sourceSectionTitle || '')).find(Boolean);
  const firstAnswer = blocks.map((block) => block.answer).find(Boolean);
  const heroAnswerIsHeading = visual.type === 'hero' && Boolean(firstAnswer);
  const sectionHeading = visual.type !== 'hero' && visual.type !== 'summary'
    ? blocks.map((block) => block.sourceSectionTitle || block.heading || '').find((value) => plainText(value).trim())
    : '';
  const specificHeading = [
    ...blocks.flatMap((block) => [block.sourceSectionTitle, block.heading]),
    heading,
    visual.heading,
  ].map(compactSectionHeading).find(Boolean) || '';
  const initialHeading = specificHeading || (visual.type === 'proof' && articleEvidence
    ? 'Figures in context'
    : heroAnswerIsHeading ? plainText(firstAnswer).replace(/[:;]+$/, '').trim()
      : plainText(sectionHeading || heading).replace(/[:;]+$/, '').trim());
  const panelPhrases = new Set();
  const phraseKeys = (value) => {
    const words = plainText(String(value || '')).toLocaleLowerCase().match(/[\p{L}\p{N}₹%]+/gu) || [];
    const keys = [];
    for (let i = 0; i + 5 <= words.length; i += 1) keys.push(words.slice(i, i + 5).join(' '));
    return keys;
  };
  const collidesWithEarlierPanel = (value) => phraseKeys(value).some((key) => pagePhraseState.has(key) || panelPhrases.has(key));
  const fitHeading = (value, fallback) => {
    const text = plainText(value || '').replace(/(?:,\s*|\s*[-–—:]\s*)?strongest growth first\s*[.!]?$/i, '').trim();
    if (text && !collidesWithEarlierPanel(text) && !isIncompleteVisualHeading(text)) return text;
    return fallback;
  };
  const registerPhrases = (value) => { for (const key of phraseKeys(value)) panelPhrases.add(key); };
  const detailHeadingIsSpecific = visual.type === 'detail'
    && heading
    && !/^(?:supporting evidence|evidence to keep in view|career evidence)$/i.test(heading);
  const headingFallback = detailHeadingIsSpecific
    ? heading
    : ({ hero: 'A Clearer Decision', summary: 'Key Ideas to Weigh', matrix: 'Compare the Main Options', proof: 'Useful Figures', checklist: 'Questions Worth Asking', chain: 'Practical Next Steps', detail: 'Supporting Evidence' })[visual.type] || 'Career Evidence';
  const initialHeadingWords = visualWordCount(initialHeading);
  const headingTooLong = initialHeadingWords > (visual.type === 'hero' ? 14 : 8);
  const headingIsPageTitle = visual.type !== 'hero' && normalizeHeading(initialHeading) === normalizeHeading(pageTitle);
  const headingIsIncomplete = visual.type !== 'hero' && isIncompleteVisualHeading(initialHeading);
  const displayHeading = fitHeading(
    !initialHeadingWords || headingTooLong || headingIsPageTitle || headingIsIncomplete ? '' : initialHeading,
    headingFallback,
  );
  const renderBlock = (block, visible = true) => {
    const omitAnswer = heroAnswerIsHeading && block.answer === firstAnswer;
    const prioritizeTable = visual.type === 'matrix' && block.kind === 'table' && visible;
    const prioritizeFigures = visual.type === 'proof' && block.kind === 'figures' && visible;
    const hasHeroSteps = visual.type === 'hero' && Array.isArray(block.steps) && block.steps.length > 0;
    const answer = block.answer && !omitAnswer && !prioritizeTable && !prioritizeFigures ? renderCopy(block.answer, 'article-live-answer', visible, block) : '';
    const renderSupporting = () => !prioritizeTable && !prioritizeFigures && !hasHeroSteps && Array.isArray(block.supporting) ? block.supporting.map((text) => {
      let copy = plainText(String(text || ''));
      for (const item of Array.isArray(block.items) ? block.items : []) {
        const repeatedLead = plainText(String(item.text || '')).replace(/[.!?]+$/, '');
        if (!repeatedLead || !copy.toLocaleLowerCase().startsWith(repeatedLead.toLocaleLowerCase())) continue;
        const next = copy.slice(repeatedLead.length);
        if (!/^[.!?,;:\s]/u.test(next)) continue;
        copy = next.replace(/^[.!?,;:\s–—-]+/u, '').trim();
      }
      return copy;
    }).filter((text) => {
      const normalized = plainText(String(text)).toLocaleLowerCase().replace(/[^\p{L}\p{N}₹%]+/gu, ' ').trim();
      return normalized && !sourceText.some((source) => source === normalized || source.includes(normalized));
    }).map((text) => renderCopy(text, 'article-live-supporting', visible, block)).join('') : '';
    const steps = Array.isArray(block.steps) ? block.steps.filter(Boolean) : [];
    const stepsHtml = steps.length ? `<ol class="article-live-items article-live-items--chain">${steps.map((step) => { const text = typeof step === 'string' ? step : [step.title, step.body].filter(Boolean).join(': '); const content = block.allowSourceRepeat ? `<p class="article-live-item__text">${escapeVisualText(text)}</p>` : renderCopy(text, 'article-live-item__text', visible, block); return `<li class="article-live-item article-live-item--plain">${content}</li>`; }).join('')}</ol>` : '';
    const renderSectionLink = () => {
      const href = String(block.sectionHref || '');
      const label = cleanVisualText(block.sectionLinkText || '');
      return /^#[A-Za-z][\w:-]*$/u.test(href) && label && !/^Explore\b/i.test(label)
        ? `<p class="article-live-section-link"><a href="${escapeAttr(href)}">${escapeVisualText(label)}</a></p>`
        : '';
    };
    if (block.kind === 'table') {
      // Keep the source comparison intact. Long tables use the responsive
      // layout rather than dropping columns, shortening cells or hiding rows.
      const tables = Array.isArray(block.tables) && block.tables.length ? block.tables : [block];
      const sourceTables = Array.isArray(block.sourceTables) ? block.sourceTables : [];
      const directTables = tables.filter((table) => Array.isArray(table.rows) && table.rows.length);
      const blockTables = Array.isArray(block.rows) && block.rows.length ? [{ columns: block.columns, rows: block.rows }] : [];
      // "sourceTables" contains rows omitted from the compact artwork. Merge all
      // candidate rows; selecting only the largest candidate can still drop
      // useful rows when the compact and source sets complement each other.
      const candidates = [...directTables, ...blockTables, ...sourceTables.filter((table) => Array.isArray(table.rows) && table.rows.length)];
      const mergedTables = [];
      for (const candidate of candidates) {
        const rows = candidate.rows.filter(Array.isArray);
        const columns = Array.isArray(candidate.columns) ? [...candidate.columns] : [];
        const count = Math.max(columns.length, ...rows.map((row) => row.length));
        if (!count || !rows.length || columns.length !== count
          || columns.some((column) => !String(column || '').trim())
          || rows.some((row) => row.length !== count)) continue;
        let merged = mergedTables.find((table) => JSON.stringify(table.columns) === JSON.stringify(columns));
        if (!merged) {
          merged = { columns, rows: [] };
          mergedTables.push(merged);
        }
        const seenRows = new Set(merged.rows.map((row) => JSON.stringify(row)));
        for (const row of rows) {
          const key = JSON.stringify(row);
          if (!seenRows.has(key)) {
            merged.rows.push(row);
            seenRows.add(key);
          }
        }
      }
      const rendered = mergedTables.map((table) => {
        const { rows, columns } = table;
        for (const row of rows) registerPhrases(row.join(' '));
        const head = columns.map((column) => '<th scope="col">' + escapeVisualText(String(column ?? '')) + '</th>').join('');
        const body = rows.map((row) => '<tr>' + columns.map((column, i) => '<td data-label="' + escapeAttr(cleanVisualText(column)) + '">' + escapeVisualText(String(row[i] ?? '')) + '</td>').join('') + '</tr>').join('');
        return '<div class="article-live-table-wrap"><table><thead><tr>' + head + '</tr></thead><tbody>' + body + '</tbody></table></div>';
      }).join('');
      return answer + rendered + renderSectionLink() + stepsHtml + renderSupporting();
    }
    if (block.kind === 'figures') {
      const normalizeFigureIdentity = (value) => plainText(String(value || '')).toLocaleLowerCase()
        .replace(/(?:₹|\b(?:rs\.?|inr)\b|\$)/giu, ' ')
        .replace(/[^\p{L}\p{N}%]+/gu, ' ')
        .replace(/\s+/gu, ' ')
        .trim();
      const figureSourceSimilarity = (left, right) => {
        const stop = new Set(['the', 'and', 'for', 'with', 'from', 'that', 'this', 'not', 'are', 'is', 'was', 'were', 'a', 'an', 'of', 'to', 'on', 'in', 'as', 'it', 'can', 'be']);
        const a = new Set(normalizeFigureIdentity(left).split(' ').filter((word) => word.length > 2 && !stop.has(word)));
        const b = new Set(normalizeFigureIdentity(right).split(' ').filter((word) => word.length > 2 && !stop.has(word)));
        if (!a.size || !b.size) return 0;
        const overlap = [...a].filter((word) => b.has(word)).length;
        return overlap / new Set([...a, ...b]).size;
      };
      const rawFigures = Array.isArray(block.figures) ? block.figures : [];
      const seenFigureIdentity = new Set();
      const figures = rawFigures.filter((figure) => {
        const value = normalizeFigureIdentity(figure.value);
        const source = normalizeFigureIdentity(figure.source || figure.text);
        const label = normalizeFigureIdentity(figure.label);
        if (!value) return true;
        const genericBudget = (candidate) => /^education budget(?: example)?$/.test(normalizeFigureIdentity(candidate.label));
        if (genericBudget(figure) && rawFigures.some((other) => other !== figure
          && normalizeFigureIdentity(other.value) === value
          && !genericBudget(other)
          && figureSourceSimilarity(figure.source || figure.text, other.source || other.text) >= 0.68)) return false;
        const identity = value + '|' + (source || label);
        if (seenFigureIdentity.has(identity)) return false;
        seenFigureIdentity.add(identity);
        return true;
      });
      // The stored source is usually an excerpt from the article, not a citation.
      // Show a complete, relevant sentence when it adds context to the figure.
      const contextForFigure = (figure) => {
        const source = cleanVisualText(plainText(String(figure.source || ''))).trim();
        const value = String(figure.value || '').match(/\d+(?:[.,]\d+)*/g) || [];
        const labelWords = new Set(normalizeFigureIdentity(figure.label).split(' ')
          .filter((word) => word.length > 3 && !['from', 'with', 'that', 'this', 'than'].includes(word)));
        if (!source || !value.length) return '';
        const sentences = source.split(/(?<=[.!?])\s+(?=[A-Z₹])/u);
        return sentences.map((sentence) => {
          const words = new Set(normalizeFigureIdentity(sentence).split(' '));
          const numbers = sentence.match(/\d+(?:[.,]\d+)*/g) || [];
          const numberMatch = value.some((number) => numbers.includes(number));
          const overlap = [...labelWords].filter((word) => words.has(word)).length;
          return { sentence, score: (numberMatch ? 4 : 0) + overlap };
        }).filter(({ sentence, score }) => score >= 4 && sentence.length >= 35 &&
          sentence.length <= 260 && /[.!?]$/.test(sentence) &&
          !/^https?:/i.test(sentence))
          .sort((a, b) => b.score - a.score)[0]?.sentence || '';
      };
      if (articleEvidence) {
        // Display the complete article statement so a value cannot acquire an
        // unrelated label from generated metadata.
        const sentences = [...new Set(figures.map((figure) => figure.source).filter(Boolean))];
        const evidence = sentences.map((sentence) =>
          renderCopy(sentence, 'article-live-supporting', visible, block)).join('');
        return evidence + stepsHtml + renderSupporting();
      }
      const renderFigure = (figure, compact = false, labelOverride = '') => {
        const value = cleanVisualText(figure.value || '');
        let label = labelOverride || cleanVisualText(figure.label || '');
        if (compact) label = compactVisualLabel(label);
        const valueTokens = `<span class="article-live-stat__value${value.length > 12 ? ' article-live-stat__value--compact' : ''}">${escapeVisualText(value)}</span>`;
        return `<div class="article-live-stat${figure.inlineLabel ? ' article-live-stat--inline' : ''}"><strong>${valueTokens}</strong><span${label.length > 80 ? ' class="article-live-stat__context"' : ''}>${escapeVisualText(label)}</span></div>`;
      };
      const shown = [];
      if (!visible) for (const figure of figures) {
        const label = cleanVisualText(figure.label || '');
        const text = `${cleanVisualText(figure.value || '')} ${label}`;
        if (collidesWithEarlierPanel(text)) continue;
        registerPhrases(text);
        shown.push({ figure, label });
      }
      else for (const figure of figures) {
        const value = cleanVisualText(figure.value || '');
        let label = cleanVisualText(figure.label || '');
        if (collidesWithEarlierPanel(`${value} ${label}`)) label = compactVisualLabel(label);
        if (collidesWithEarlierPanel(`${value} ${label}`)) continue;
        const words = visualWordCount(value) + visualWordCount(label);
        shown.push({ figure, label });
        visibleWordCount += words;
        registerPhrases(`${value} ${label}`);
      }
      const stats = shown.length ? `<div class="article-live-stats">${shown.map(({ figure, label }) => renderFigure(figure, false, label)).join('')}</div>` : '';
      const contextNotes = [...new Set(shown.map(({ figure, label }) => label === figure.source ? '' : contextForFigure(figure)).filter(Boolean))]
        .map((sentence) => renderCopy(sentence, 'article-live-supporting', visible)).join('');
      return `${answer}${stats}${contextNotes}${stepsHtml}${renderSupporting()}`;
    }
    const items = Array.isArray(block.items) ? block.items : [];
    const listTag = block.type === 'chain' ? 'ol' : 'ul';
    const listClass = block.type === 'checklist' ? ' article-live-items--checklist' : block.type === 'chain' ? ' article-live-items--chain' : '';
    const visibleItems = items.map((item) => {
      let text = cleanVisualText(item.text || '').replace(/^\p{Ll}/u, (letter) => letter.toLocaleUpperCase());
      if (text && !/[.!?]$/.test(text)) text += '.';
      const itemHeading = cleanVisualText(item.heading || '').replace(/^\p{Ll}/u, (letter) => letter.toLocaleUpperCase());
      const itemCopy = `${itemHeading} ${text}`;
      if (!visible) {
        if (collidesWithEarlierPanel(itemCopy)) return '';
        registerPhrases(itemCopy);
        return `<li class="article-live-item${itemHeading ? '' : ' article-live-item--plain'}">${itemHeading ? `<span class="article-live-item__label">${escapeVisualText(itemHeading)}</span>` : ''}<span class="article-live-item__text">${escapeVisualText(text)}</span></li>`;
      }
      const itemWords = visualWordCount(itemHeading) + visualWordCount(text);
      if (collidesWithEarlierPanel(itemCopy)) return '';
      visibleWordCount += itemWords;
      registerPhrases(itemCopy);
      return `<li class="article-live-item${itemHeading ? '' : ' article-live-item--plain'}">${itemHeading ? `<span class="article-live-item__label">${escapeVisualText(itemHeading)}</span>` : ''}<span class="article-live-item__text">${escapeVisualText(text)}</span></li>`;
    });
    const itemsHtml = visibleItems.some(Boolean) ? `<${listTag} class="article-live-items${listClass}">${visibleItems.join('')}</${listTag}>` : '';
    return `${answer}${itemsHtml}${renderSectionLink()}${stepsHtml}${renderSupporting()}`;
  };
  const sourceSections = content.kind === 'bundle'
    ? [...new Set((content.blocks || []).map((block) => block.sourceSectionId).filter(Boolean))]
    : [content.sourceSectionId].filter(Boolean);
  const sourceAttr = sourceSections.length ? ` data-source-sections="${escapeAttr(sourceSections.join(','))}"` : '';
  const genericCaption = /^(?:career overview for|a short visual summary of|evidence card about|focused evidence about|summary of|career direction at a glance for|based on article content|more context from the article|further context for this section|key points at a glance|compare the listed options|key ideas from the article|compare the options side by side|figures and their source notes|questions to use before deciding|questions to consider before choosing|evidence from the article|steps in the order they happen|context from the article|additional article context|a concise article summary|a side by side options comparison|evidence with its source context|a practical set of decision questions|the next steps in order|further evidence from the article)/i;
  const captionCandidate = plainText(visual.caption || '').replace(/[:;]+$/, '').trim();
  const repeatsTitle = pageTitle && normalizeHeading(captionCandidate) === normalizeHeading(pageTitle);
  const captionIsUseful = captionCandidate
    && !genericCaption.test(captionCandidate)
    && !repeatsTitle
    && visualWordCount(captionCandidate) <= 12
    && !isIncompleteVisualHeading(captionCandidate);
  const uniqueCaption = captionIsUseful ? fitHeading(captionCandidate, '') : '';
  const compactDisclosure = compactVisualLabel(remainingHeading || 'the next section');
  const disclosureWords = compactDisclosure.split(/\s+/).filter(Boolean);
  const shortDisclosure = disclosureWords.length <= 4
    ? compactDisclosure
    : disclosureWords.slice(0, 4).join(' ').replace(/\b(?:a|an|the|and|or|but|with|for|to|of|in|on|by|from|at|as|which|that|who|what|how)$/i, '').trim();
  const moreSummary = '';
  let visibleWordCount = visualWordCount(displayHeading) + visualWordCount(uniqueCaption) + visualWordCount(moreSummary);
  registerPhrases(displayHeading);
  registerPhrases(uniqueCaption);
  registerPhrases(moreSummary);
  const renderCopy = (value, className, visible = true, sourceBlock = null) => {
    let text = cleanVisualText(value || '').trim();
    if (/illustration,? not a real fee|illustrative family education budget|our strongest suggestion\s+keep (?:any new degree or course|a course or degree) fee near a tenth/i.test(text)) return '';
    if (!text || (!/[.!?]$/.test(text) && isIncompleteTableCell(text))) return '';
    text = text.replace(/^\p{Ll}/u, (letter) => letter.toLocaleUpperCase());
    if (!/[.!?]$/.test(text)) text += '.';
    if (!visible) {
      if (collidesWithEarlierPanel(text)) return '';
      registerPhrases(text);
      return `<p class="${className}">${escapeVisualText(text)}</p>`;
    }
    const words = visualWordCount(text);
    if (collidesWithEarlierPanel(text)) return '';
    visibleWordCount += words;
    registerPhrases(text);
    return `<p class="${className}">${escapeVisualText(text)}</p>`;
  };
  const first = blocks[0] ? `<div class="article-live-primary">${renderBlock(blocks[0])}</div>` : '';
  const singleProofFigure = visual.type === 'proof'
    && (first.match(/class="article-live-stat"/g) || []).length === 1
    && !first.includes('article-live-table-wrap');
  for (const key of panelPhrases) pagePhraseState.add(key);
  const more = remaining.map((block) => {
    const sectionHeading = plainText(block.heading || block.sourceSectionTitle || '').trim();
    const genericSectionHeading = /^(?:key ideas from this article|event management career india|video editing career india)$/i.test(sectionHeading);
    // A figures-only block can inherit an unrelated heading from the next
    // article section. Keep the figure labels when the heading adds no context.
    const headingWords = new Set(sectionHeading.toLowerCase().match(/[a-z]{4,}/g) || []);
    const figureWords = (block.figures || []).flatMap((figure) =>
      String(figure.label || '').toLowerCase().match(/[a-z]{4,}/g) || []);
    const unrelatedFigureHeading = block.kind === 'figures' && figureWords.length > 0
      && !figureWords.some((word) => headingWords.has(word));
    const sectionHeadingHtml = sectionHeading && !genericSectionHeading && !unrelatedFigureHeading && !(articleEvidence && block.kind === 'figures') ? '<h4>' + escapeVisualText(sectionHeading) + '</h4>' : '';
    const sectionBody = renderBlock(block, false);
    return sectionBody.trim() ? '<section class="article-live-section">' + sectionHeadingHtml + sectionBody + '</section>' : '';
  }).join('');
  const body = `<div class="article-live-bundle">${first}${more}</div>`;
  // A lone number under an FAQ heading offers no decision context.
  if (singleProofFigure && /^FAQs?$/i.test(displayHeading.trim()) && !/<p\b|<section\b|<ul\b|<ol\b/i.test(first + more)) return '';
  const hasExplanatoryContent = /<table\b|class="article-live-stat"|class="article-live-item(?:\s|")|class="article-live-answer"|class="article-live-supporting"/i.test(body);
  if (!hasExplanatoryContent) return '';
  const genericSummaryHeading = visual.type === 'summary'
    && /^key ideas from this article$/i.test(displayHeading.trim());
  const readerHeading = genericSummaryHeading ? '' : displayHeading;
  const ariaLabel = genericSummaryHeading ? 'Summary' : readerHeading || firstAnswer || caption;
  const headingHtml = readerHeading ? `<h3>${escapeVisualText(readerHeading)}</h3>` : '';
  const structurePattern = /<div class="[^"]*\barticle-live-table-wrap\b[^"]*"[^>]*>[\s\S]*?<\/div>|<(ol|ul)\b[^>]*>[\s\S]*?<\/\1>/g;
  const structures = [...body.matchAll(structurePattern)].map(([markup]) => {
    const tableParts = markup.match(/^(<div class="[^"]*\barticle-live-table-wrap\b[^"]*"[^>]*>\s*<table\b[^>]*>\s*<thead\b[^>]*>[\s\S]*?<\/thead>\s*<tbody\b[^>]*>)([\s\S]*?)(<\/tbody>\s*<\/table>\s*<\/div>)$/);
    if (tableParts) {
      const headers = [...tableParts[1].matchAll(/<th\b[^>]*>([\s\S]*?)<\/th>/g)]
        .map(([, value]) => plainText(value)).filter(Boolean);
      const rows = [...tableParts[2].matchAll(/<tr\b[^>]*>[\s\S]*?<\/tr>/g)].map(([row]) => row);
      const chunks = [];
      for (let i = 0; i < rows.length; i += 2)
        chunks.push(rows.slice(i, i + 2));
      // Keep the last panel from becoming a one-row comparison. When a
      // table has an odd row count, fold its final row into the prior panel.
      if (chunks.length > 1 && chunks.at(-1).length === 1)
        chunks[chunks.length - 2].push(chunks.pop()[0]);
      const tableChunks = chunks.map((chunk) => tableParts[1] + chunk.join('') + tableParts[3]);
      return { kind: 'matrix', chunks: tableChunks.length ? tableChunks : [markup], headers };
    }
    const listParts = markup.match(/^(<(?:ol|ul)\b[^>]*>)([\s\S]*?)(<\/(?:ol|ul)>)$/);
    if (!listParts) return { kind: visual.type, chunks: [markup], headers: [] };
    const items = [...listParts[2].matchAll(/<li\b[\s\S]*?<\/li>/g)].map(([item]) => item);
    const chunks = [];
    for (let i = 0; i < items.length; i += 3)
      chunks.push(listParts[1] + items.slice(i, i + 3).join('') + listParts[3]);
    return { kind: visual.type, chunks: chunks.length ? chunks : [markup], headers: [] };
  });
  const structureFigureCount = structures.reduce((count, structure) => count + structure.chunks.length, 0);
  let structureIndex = 0;
  let panelIndex = 0;
  const makeStructuredFigure = (markup, heading, kind, includeCaption = false) => {
    const tableHeading = heading ? `<h3>${escapeVisualText(heading)}</h3>` : '';
    const caption = includeCaption && uniqueCaption ? `<figcaption>${escapeVisualText(uniqueCaption)}</figcaption>` : '';
    return `<figure class="${className} article-live-visual" data-visual-type="${escapeAttr(kind)}"${sourceAttr} role="group" aria-label="${escapeAttr(cleanVisualText(ariaLabel))}"><div class="article-live-card${kind === 'matrix' ? ' article-live-card--table' : ''}">${tableHeading}${markup}</div>${caption}</figure>`;
  };
  const cardContent = structureFigureCount
    ? body.replace(structurePattern, () => {
      const structure = structures[structureIndex++];
      return structure.chunks.map((markup, chunkIndex) => {
        let panelHeading = readerHeading;
        if (structure.chunks.length > 1 && panelHeading) panelHeading = `${panelHeading} (${chunkIndex + 1} of ${structure.chunks.length})`;
        else if (structure.kind === 'matrix' && structures.length > 1 && structure.headers.length) {
          const columns = structure.headers.slice(0, 2).join(' and ');
          if (columns && !isIncompleteVisualHeading(columns)) panelHeading = `${displayHeading}: ${columns}`;
        }
        return makeStructuredFigure(markup, panelHeading, structure.kind, panelIndex++ === 0);
      }).join('');
    })
    : `<div class="article-live-card${singleProofFigure ? ' article-live-card--narrow' : ''}">${headingHtml}${body}</div>`;
  for (const key of panelPhrases) pagePhraseState.add(key);
  return cardContent || `<figure class="${className} article-live-visual" data-visual-type="${escapeAttr(visual.type)}"${sourceAttr} role="group" aria-label="${escapeAttr(cleanVisualText(ariaLabel))}">${uniqueCaption ? `<figcaption>${escapeVisualText(uniqueCaption)}</figcaption>` : ''}</figure>`;
}
function generatedBlogHeroCopy(visual, pageTitle) {
  const blocks = visual.content?.kind === 'bundle'
    ? (visual.content.blocks || [])
    : [visual.content || {}];
  const answer = blocks.map((block) => cleanVisualText(plainText(block.answer || ''))).find(Boolean) || '';
  const labels = [...new Set(blocks.flatMap((block) => block.figures || [])
    .map((figure) => cleanVisualText(plainText(figure.label || '')).trim())
    .filter(Boolean))];
  const title = cleanVisualText(plainText(pageTitle || visual.title || visual.heading || '')).trim();
  const topic = title.split(/(?::|\?|!)\s+/)[0].trim() || title;
  const topicWords = topic.toLocaleLowerCase().match(/[\p{L}\p{N}]+/gu) || [];
  const stopWords = new Set(['the', 'and', 'for', 'with', 'from', 'after', 'into', 'which', 'what', 'how']);
  const usefulTopicWords = topicWords.filter((word) => word.length > 2 && !stopWords.has(word)).slice(0, 4);
  const answerWords = new Set(answer.toLocaleLowerCase().match(/[\p{L}\p{N}]+/gu) || []);
  const answerHasTopic = usefulTopicWords.filter((word) => answerWords.has(word)).length >= Math.min(2, usefulTopicWords.length);
  const alt = answer
    ? answerHasTopic || !topic
      ? answer
      : `${topic}: ${answer}`
    : labels.length
      ? `${topic}: key figures include ${labels.slice(0, 3).join(', ')}.`
      : `${topic}: ${visual.heading || topic}.`;
  const supporting = blocks.flatMap((block) => block.supporting || [])
    .map((value) => cleanVisualText(plainText(value)).trim())
    .find((value) => value.length >= 25);
  const captionText = labels.length ? answer : supporting || answer || visual.caption || visual.label;
  const caption = captionText.replace(/^\p{Ll}/u, (letter) => letter.toLocaleUpperCase());
  return { alt: alt || visual.alt || visual.label, caption };
}

function visualFigure(visual, pageTitle, index, className) {
  const useSpecificBlogHeroCopy = className === 'article-visual'
    && visual.type === 'hero'
    && /^Career infographic:/i.test(visual.alt || '')
    && visual.content;
  const copy = useSpecificBlogHeroCopy ? generatedBlogHeroCopy(visual, pageTitle) : null;
  const image = `<img src="${visual.src}" alt="${escapeAttr(copy?.alt || visual.alt || visual.label)}" width="${visual.width}" height="${visual.height}" loading="${index === 0 ? 'eager' : 'lazy'}" decoding="async"${index === 0 ? ' fetchpriority="high"' : ''}>`;
  const sourceAttr = visual.sourceSections?.length ? ' data-source-sections="' + escapeAttr(visual.sourceSections.join(',')) + '"' : '';
  const picture = visual.mobile ? `<picture><source media="(max-width: 640px)" srcset="${visual.mobile}" width="${visual.mobileWidth || visual.width}" height="${visual.mobileHeight || visual.height}">${image}</picture>` : image;
  const heroClass = index === 0 && className === 'article-visual' ? ' article-visual--hero' : '';
  if (visual.artOnly && visual.key) return '<figure class="article-visual article-visual--hero" data-cover-art="' + escapeAttr(visual.key) + '">' + image + '</figure>';
  const editorialCover = visual.type === 'hero' && /\/images\/blog\/generated-r11\//.test(visual.src || '')
    && /^Career direction at a glance for /i.test(visual.caption || '');
  const caption = editorialCover ? '' : `<figcaption>${escapeAttr(copy?.caption || visual.caption || visual.label)}</figcaption>`;
  return `<figure class="${className}${heroClass}" data-visual-type="${visual.type}"${sourceAttr}>${picture}${caption}</figure>`;
}
function removeRepeatedDetailCopy(html) {
  const document = parse(html, { sourceCodeLocationInfo: true });
  const figures = [];
  const walkFigures = (node) => {
    if (node.tagName === 'figure' && classes(node).includes('article-live-visual')) figures.push(node);
    for (const child of node.childNodes || []) walkFigures(child);
  };
  walkFigures(document);
  if (!figures.length) return html;

  const textContent = (node) => node.nodeName === '#text'
    ? node.value || ''
    : (node.childNodes || []).map(textContent).join(' ');
  const phraseKeys = (value) => {
    const words = plainText(String(value || '')).toLocaleLowerCase().match(/[\p{L}\p{N}₹%]+/gu) || [];
    const keys = [];
    for (let i = 0; i + 5 <= words.length; i += 1) keys.push(words.slice(i, i + 5).join(' '));
    return keys;
  };
  const visiblePhrases = new Set();
  const detailBlocks = [];
  for (const figure of figures) {
    const visibleText = [];
    const collect = (node, detailDepth = 0) => {
      const isDetail = node.tagName === 'details';
      const depth = detailDepth + (isDetail ? 1 : 0);
      if (node.nodeName === '#text' && detailDepth === 0) visibleText.push(node.value || '');
      const classList = classes(node);
      const isBlock = depth > 0 && (
        node.tagName === 'tr'
        || node.tagName === 'p'
        || node.tagName === 'li'
        || (node.tagName === 'div' && classList.includes('article-live-stat'))
      );
      if (isBlock) {
        detailBlocks.push(node);
        return;
      }
      for (const child of node.childNodes || []) collect(child, depth);
    };
    collect(figure);
    for (const key of phraseKeys(visibleText.join(' '))) visiblePhrases.add(key);
  }

  const removals = [];
  for (const block of detailBlocks) {
    const keys = phraseKeys(textContent(block));
    if (keys.some((key) => visiblePhrases.has(key))) {
      const location = block.sourceCodeLocation;
      if (location?.startOffset != null && location?.endOffset != null) removals.push([location.startOffset, location.endOffset]);
      continue;
    }
    for (const key of keys) visiblePhrases.add(key);
  }
  for (const [start, end] of removals.sort((a, b) => b[0] - a[0])) html = html.slice(0, start) + html.slice(end);

  const cleanedDocument = parse(html, { sourceCodeLocationInfo: true });
  const emptyDisclosureRanges = [];
  const detailBodyText = (node) => {
    if (node.tagName === 'summary') return '';
    return node.nodeName === '#text'
      ? node.value || ''
      : (node.childNodes || []).map(detailBodyText).join(' ');
  };
  const collectEmptyDetails = (node, insideLiveFigure = false) => {
    const liveFigure = node.tagName === 'figure' && classes(node).includes('article-live-visual');
    const inFigure = insideLiveFigure || liveFigure;
    if (inFigure && node.tagName === 'details' && !detailBodyText(node).trim()) {
      const location = node.sourceCodeLocation;
      if (location?.startOffset != null && location?.endOffset != null) emptyDisclosureRanges.push([location.startOffset, location.endOffset]);
      return;
    }
    for (const child of node.childNodes || []) collectEmptyDetails(child, inFigure);
  };
  collectEmptyDetails(cleanedDocument);
  for (const [start, end] of emptyDisclosureRanges.sort((a, b) => b[0] - a[0])) html = html.slice(0, start) + html.slice(end);
  return html;
}

function splitVisualBundlesBySourceSection(visual) {
  const blocks = visual.content?.kind === 'bundle' ? visual.content.blocks || [] : [];
  if (blocks.length < 2 || visual.placement) return [visual];
  const groups = new Map();
  for (const block of blocks) {
    const id = String(block.sourceSectionId || '').trim();
    const key = id ? `section:${id}` : 'unscoped';
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(block);
  }
  if (groups.size < 2) return [visual];
  return [...groups.values()].map((group) => {
    const sourceBlock = group.find((block) => block.sourceSectionId);
    return {
      ...visual,
      heading: sourceBlock?.sourceSectionTitle || sourceBlock?.heading || visual.heading,
      sourceSections: sourceBlock ? [sourceBlock.sourceSectionId] : [],
      content: { ...visual.content, blocks: group },
    };
  });
}
function sectionHasFigure(html, sectionId) {
  const headings = headingTargets(html);
  const index = headings.findIndex((heading) => heading.id === sectionId);
  if (index < 0) return false;
  const section = html.slice(headings[index].end, headings[index + 1]?.start ?? html.length);
  return /<figure\b/i.test(section);
}
function sectionHasAuthoredVisual(html, sectionId) {
  const headings = headingTargets(html);
  const index = headings.findIndex((heading) => heading.id === sectionId);
  if (index < 0) return false;
  const section = html.slice(headings[index].end, headings[index + 1]?.start ?? html.length);
  return /<[^>]*\bdata-authored-visual-section=(?:"[^"]+"|\x27[^\x27]+\x27)/i.test(section);
}
function placeGeneratedVisuals(html, publicDir, generated, pageTitle, className, keywords, coverContext = null) {
  if (!generated.length) return html;
  // Route-level boilerplate heroes add a repeated title, empty wheel and filler caption.
  // Keep the page's own cover; only add route visuals that explain route-specific content.
  const hasAuthoredServiceCover = className === 'resource-visual' && /<figure\b[^>]*class="[^"]*\bbofu-image\b[^"]*"/i.test(html);
  let visuals = generated.map((src) => cleanEditorialVisual(restoreSourceTables(visualDescriptor(src, publicDir, pageTitle), html)));
  if (className === 'article-visual') visuals = visuals.flatMap(splitVisualBundlesBySourceSection);
  if (className === 'article-visual') {
    const headings = headingTargets(html);
    const sectionsWithLiveTables = new Set(headings.flatMap((heading, index) => {
      if (!heading.id) return [];
      const section = html.slice(heading.end, headings[index + 1]?.start ?? html.length)
        .replace(/<(figure|details|nav)\b[^>]*>[\s\S]*?<\/\1>/gi, '');
      return /<table\b/i.test(section) ? [heading.id] : [];
    }));
    // Native section tables are rendered as selectable, responsive HTML below.
    // Do not add a second generated matrix for the same section.
    visuals = visuals.filter((visual) => !(visual.type === 'matrix'
      && visual.sourceSections?.some((sectionId) => sectionsWithLiveTables.has(sectionId))));
  }
  const preserveReviewedArticleVisuals = className === 'article-visual'
    && /<figure\b(?=[^>]*\bclass="[^"]*\b(?:article-cover|article-cover-visual|article-visual)(?:\s|")[^"]*")(?=[^>]*\bdata-visual-set="authored")[^>]*>[\s\S]*?<\/figure>/i.test(html);
  // Keep the authored service cover as the only cover; add route visuals that explain the page.
  if (hasAuthoredServiceCover) visuals = visuals.filter((visual) => visual.type !== 'hero');
  if (className === 'resource-visual') {
    const normalizeVisualText = (value) => plainText(String(value || '')).toLocaleLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
    const pageTitleKey = normalizeVisualText(pageTitle);
    visuals = visuals.filter((visual) => {
      if (visual.type !== 'hero') return true;
      const alt = String(visual.alt || '').trim();
      const title = String(visual.title || '').trim();
      const caption = String(visual.caption || '').trim();
      const altWithoutInfographicLabel = normalizeVisualText(alt.replace(/^Career infographic:\s*/i, ''));
      const repeatsPageTitle = pageTitleKey && altWithoutInfographicLabel === pageTitleKey;
      const repeatsPageTitleInArtwork = pageTitleKey && normalizeVisualText(visual.heading) === pageTitleKey;
      const generatedOverviewTitle = /^Career direction overview for\s+/i.test(title);
      const boilerplateDecisionCaption = /^The central decision shown for\s+/i.test(caption);
      return !(repeatsPageTitle || repeatsPageTitleInArtwork || (generatedOverviewTitle && boilerplateDecisionCaption));
    });
    if (!visuals.length) return html;
  }
  const articleEvidence = /class="[^"]*\bpost-body\b/.test(html) ? articleEvidenceSentences(html) : null;
  const pageSourceText = visuals.flatMap((visual) => {
    const blocks = visual.content?.kind === 'bundle' ? (visual.content.blocks || []) : [visual.content].filter(Boolean);
    return blocks.flatMap((block) => Array.isArray(block.figures) ? block.figures.map((item) => item.source || '') : []);
  });
  const preserveBofuHero = className === 'resource-visual' && /<figure\b[^>]*class="[^"]*\bbofu-image\b[^"]*"/i.test(html);
  const preserveBofuContext = className === 'resource-visual' && /<figure\b[^>]*class="[^"]*\bbofu-context-visual\b[^"]*"/i.test(html);
  const coverPattern = /<figure\b[^>]*class="[^"]*\b(?:article-cover|article-cover-visual|compass-cover-visual)\b[^"]*"[^>]*>[\s\S]*?<\/figure>/i;
  const hasEditorialCover = coverPattern.test(html);
  // An authored cover already occupies the page's hero slot. Keep the generated
  // supporting visuals, but do not place the pack's fallback hero a second time.
  if (hasEditorialCover) visuals = visuals.filter((visual) => visual.type !== 'hero');
  let out = html.replace(/<figure\b[^>]*class="([^"]*)"[^>]*>[\s\S]*?<\/figure>/gi, (figure, classNames) => {
    if (preserveReviewedArticleVisuals && /(?:^|\s)(?:article-cover|article-cover-visual|article-visual)(?:\s|$)/i.test(classNames)) return figure;
    if (!/(?:^|\s)(?:article-cover|article-visual|resource-visual|bofu-image|bofu-context-visual|compass-visual|locations-hub-visual)(?:\s|$)/i.test(classNames)) return figure;
    if (preserveBofuHero && /(?:^|\s)bofu-image(?:\s|$)/i.test(classNames)) return figure;
    if (preserveBofuContext && /(?:^|\s)bofu-context-visual(?:\s|$)/i.test(classNames)) return figure;
    if (hasEditorialCover && /(?:^|\s)(?:article-cover|article-cover-visual|compass-cover-visual)(?:\s|$)/i.test(classNames)) return figure;
    return '';
  });
  const hasExistingCover = hasEditorialCover || preserveBofuHero;
  const hero = hasExistingCover ? null : (visuals.find((visual) => visual.type === 'hero') || (className === 'resource-visual' ? null : visuals[0]));
  if (coverContext && hero && !hasExistingCover && !hero.coverArtReviewed && /\/generated-r11\//.test(hero.src)) {
    const cover = editorialBlogCover(coverContext.category, coverContext.slug);
    if (cover) Object.assign(hero, cover, { artOnly: true, mobile: null, title: '', caption: '', label: cover.alt });
  }
  const placedVisuals = visuals.filter((visual) => visual !== hero);
  const pagePhraseState = new Set();
  if (hero?.content && !hero.artOnly) {
    const heroBlocks = hero.content.kind === 'bundle' ? hero.content.blocks || [] : [hero.content];
    const heroCopy = heroBlocks.flatMap((block) => [
      block.answer,
      ...(block.figures || []).map((figure) => `${figure.value || ''} ${figure.label || ''}`),
      ...(block.items || []).flatMap((item) => [item.heading, item.text]),
      ...(block.steps || []).flatMap((step) => typeof step === 'string' ? [step] : [step.title, step.body]),
      ...(block.supporting || []),
    ]).filter(Boolean);
    for (const text of heroCopy) {
      const words = plainText(String(text)).toLocaleLowerCase().match(/[\p{L}\p{N}₹%]+/gu) || [];
      for (let i = 0; i + 5 <= words.length; i += 1) pagePhraseState.add(words.slice(i, i + 5).join(' '));
    }
  }
  const lead = /<p\b[^>]*class="[^"]*lead-para[^"]*"[^>]*>[\s\S]*?<\/p>/i.exec(out);
  const h1 = /<h1\b[^>]*>[\s\S]*?<\/h1>/i.exec(out);
  const at = lead ? lead.index + lead[0].length : h1 ? h1.index + h1[0].length : -1;
  const heroHtml = hero ? visualFigure(hero, pageTitle, 0, className) : '';
  if (!hasExistingCover) {
    if (at >= 0) out = out.slice(0, at) + '\n' + heroHtml + out.slice(at);
    else out = insertAfterHeading(out, heroHtml, [], new Set());
  }
  const used = new Set(); let index = 1;
  for (const visual of placedVisuals) {
    if ((preserveReviewedArticleVisuals && (!visual.sourceSections?.length || visual.sourceSections.some((id) => sectionHasFigure(out, id)))) || visual.sourceSections?.some((id) => sectionHasAuthoredVisual(out, id))) {
      index += 1;
      continue;
    }
    const figure = visual.content
      ? liveVisualFigure(visual, index, className, pageTitle, pagePhraseState, pageSourceText, articleEvidence)
      : visualFigure(visual, pageTitle, index, className);
    const targetSection = typeof visual.placement === 'string' ? /^before-section:([A-Za-z][\w-]*)$/u.exec(visual.placement) : null;
    const afterTargetSection = typeof visual.placement === 'string' ? /^after-section:([A-Za-z][\w-]*)$/u.exec(visual.placement) : null;
    if (visual.placement === 'before-first-h2') {
      const firstH2 = /<h2\b/i.exec(out);
      if (firstH2) out = out.slice(0, firstH2.index) + figure + '\n' + out.slice(firstH2.index);
      else out = insertAfterHeading(out, figure, [], used);
    } else if (targetSection) {
      const sectionId = targetSection[1];
      const targetHeading = new RegExp('<h2\\b(?=[^>]*\\bid=(?:"|\\x27)' + sectionId + '(?:"|\\x27))[^>]*>', 'i').exec(out);
      if (targetHeading) out = out.slice(0, targetHeading.index) + figure + '\n' + out.slice(targetHeading.index);
      else out = insertAfterHeading(out, figure, keywords[visual.type] || keywords.detail || [], used);
    } else if (afterTargetSection) {
      const targetHeading = headingTargets(out).find((heading) => heading.id === afterTargetSection[1]);
      if (targetHeading) out = out.slice(0, targetHeading.end) + '\n' + figure + out.slice(targetHeading.end);
      else out = insertAfterHeading(out, figure, keywords[visual.type] || keywords.detail || [], used);
    } else {
      out = insertAfterHeading(out, figure, keywords[visual.type] || keywords.detail || [], used);
    }
    index += 1;
  }
  return removeRepeatedDetailCopy(out);
}

// When a generated detail card contains only a fragment, use its exact
// continuation from the article if one exists. Never invent supporting copy.
function enrichThinBlogVisuals(html) {
  const doc = parse(html, { sourceCodeLocationInfo: true });
  const source = [], figures = [];
  const text = (n) => n.nodeName === '#text' ? n.value || '' : (n.childNodes || []).map(text).join(' ');
  const tidy = (s) => plainText(s).replace(/\s+/g, ' ').trim();
  function visit(n, inBody = false, inFigure = false) {
    inBody = inBody || classes(n).includes('post-body');
    inFigure = inFigure || n.tagName === 'figure';
    if (n.tagName === 'figure' && classes(n).includes('article-live-visual')) figures.push(n);
    if (inBody && !inFigure && ['h2', 'h3', 'p', 'li'].includes(n.tagName))
      source.push({ tag: n.tagName, text: tidy(text(n)), at: n.sourceCodeLocation?.startOffset ?? 0 });
    for (const c of n.childNodes || []) visit(c, inBody, inFigure);
  }
  visit(doc);
  const used = figures.map((n) => tidy(text(n)).toLowerCase());
  const edits = [];
  for (let i = 0; i < figures.length; i++) {
    const n = figures[i], loc = n.sourceCodeLocation;
    if (!loc || used[i].length >= 100 || attr(n, 'data-visual-type') === 'proof') continue;
    let fragment = '';
    const find = (c) => {
      if (!fragment && (classes(c).includes('article-live-item__text') || classes(c).includes('article-live-answer'))) fragment = tidy(text(c));
      for (const child of c.childNodes || []) find(child);
    };
    find(n);
    if (fragment.length < 20) continue;
    const prefix = fragment.replace(/[.!?]+$/, '').toLowerCase();
    const match = source.find((s) => {
      if (!['p', 'li'].includes(s.tag)) return false;
      const at = s.text.toLowerCase().indexOf(prefix);
      return at >= 0 && (at === 0 || /[.!?]\s*$/u.test(s.text.slice(0, at))) && s.text.length > at + prefix.length + 35;
    });
    if (!match) continue;
    const offset = match.text.toLowerCase().indexOf(prefix);
    const tail = match.text.slice(offset + prefix.length).replace(/^[.!?\s]+/, '');
    const sentence = tail.match(/^.{35,220}?[.!?](?:\s|$)/u)?.[0]?.trim();
    if (!sentence || /[\d₹%]/u.test(sentence) || used.some((v, j) => j !== i && v.includes(sentence.toLowerCase()))) continue;
    let figure = html.slice(loc.startOffset, loc.endOffset);
    const end = figure.lastIndexOf('</div></figure>');
    if (end < 0) continue;
    figure = figure.slice(0, end) + '<p class="article-live-supporting">' + escapeVisualText(sentence) + '</p>' + figure.slice(end);
    const currentHeading = (figure.match(/<h3>([\s\S]*?)<\/h3>/i) || [])[1] || '';
    if (/^(?:Evidence About|Career Guidance Overview|FAQs on)/i.test(currentHeading)) {
      const heading = source.filter((s) => s.tag === 'h2' && s.at <= match.at).at(-1);
      if (heading && heading.text.length <= 90)
        figure = figure.replace(/<h3>[\s\S]*?<\/h3>/i, '<h3>' + escapeVisualText(heading.text) + '</h3>');
    }
    edits.push([loc.startOffset, loc.endOffset, figure]);
    used[i] += ' ' + sentence.toLowerCase();
  }
  for (const [start, end, replacement] of edits.sort((a, b) => b[0] - a[0]))
    html = html.slice(0, start) + replacement + html.slice(end);
  return html;
}

const reviewedVisualHeadings = {
  'Which role lines to aim your objective at': 'Which role fits your objective?',
  "India Now Has One of the Largest": "India’s online learning options",
  "Research Says the Picture Is More": "The cost of switching between tasks",
  "There Is One Honest Correction Most": "Cybersecurity tracks and entry routes",
  "This Route Is Institute-Specific Rather Than": "Lateral MBA entry depends on the institute",
  "There Is No Universal Winner, and Most": "Banking and IT career trade-offs",
  "Goal Is Genuinely Exam-Gated, Medicine Through": "When exam coaching is necessary",
  "Sequence Matters More Than": "The order for building these skills",
  "Run Any Specific Course Through": "How to evaluate a course",
  "Reporting-Only Analyst Work Is the Layer Most": "Limits of reporting-only analyst work",
  "Learning the Signals Above Solves Most": "Placement report reading mistakes",
  "Processing and Direct Sales Capture More": "Processing and direct sales in farming",
  "PCM Opens Far More Than the Few": "PCM career options beyond familiar routes"
};

// Restore cut-off visual headings from complete sentences in the same article.
function restoreBlogVisualHeadings(html) {
  const doc = parse(html, { sourceCodeLocationInfo: true });
  const text = (n) => n.nodeName === '#text' ? n.value || '' : (n.childNodes || []).map(text).join(' ');
  const tidy = (s) => plainText(s).replace(/\s+/g, ' ').trim();
  const source = [], headings = [];
  function visit(n, body = false, figure = false, live = false) {
    body = body || classes(n).includes('post-body');
    figure = figure || n.tagName === 'figure';
    live = live || n.tagName === 'figure' && classes(n).includes('article-live-visual');
    if (body && !figure && ['p', 'li'].includes(n.tagName)) source.push(...tidy(text(n)).split(/(?<=[.!?])\s+/u));
    if (live && /^h[34]$/.test(n.tagName || '')) headings.push(n);
    for (const c of n.childNodes || []) visit(c, body, figure, live);
  }
  visit(doc);
  const edits = [];
  for (const n of headings) {
    const title = tidy(text(n));
    const replacement = reviewedVisualHeadings[title];
    if (replacement && n.sourceCodeLocation) {
      const { startOffset, endOffset } = n.sourceCodeLocation;
      edits.push([startOffset, endOffset, '<' + n.tagName + '>' + escapeVisualText(replacement) + '</' + n.tagName + '>']);
      continue;
    }
    const words = title.toLowerCase().split(/\s+/);
    if (words.length < 3 || words.length > 12 ||
      !/(?:\b(?:a|an|the|and|or|of|for|to|with|in|by|from|through|once|whether|complex|late|noisy|second|another))$/i.test(title)) continue;
    const phrase = title.toLowerCase();
    const matches = source.filter((s) => s.length <= 100 && s.length > title.length + 8 && s.toLowerCase().includes(phrase));
    if (!matches.length) continue;
    const full = matches.sort((a,b) => a.length - b.length)[0].replace(/[.]$/, '');
    const loc = n.sourceCodeLocation;
    if (!loc || !full || /[\d₹%]/u.test(full)) continue;
    edits.push([loc.startOffset, loc.endOffset, '<' + n.tagName + '>' + escapeVisualText(full) + '</' + n.tagName + '>']);
  }
  for (const [start,end,replacement] of edits.sort((a,b) => b[0]-a[0]))
    html = html.slice(0,start) + replacement + html.slice(end);
  return html;
}

function replaceBlogVisuals(html, publicDir, category, pageSlug) {
  const h1 = (html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i) || [])[1];
  const pageTitle = plainText(h1 || 'this career article');
  // Older page files can contain generated raster diagrams as bare <img> tags
  // between authored figures. The new responsive HTML figures replace those
  // diagrams; leaving the old tags behind creates uncaptained duplicate visuals.
  const withoutLegacyGeneratedImages = html
    .replace(/<picture\b[^>]*>[\s\S]*?<\/picture>/gi, (picture) =>
      /\/images\/blog\/generated\//i.test(picture) ? '' : picture,
    )
    .replace(/<img\b(?=[^>]*(?:src|srcset)="[^"]*\/images\/blog\/generated\/)[^>]*>/gi, '')
    .replace(/<picture\b[^>]*>\s*<\/picture>/gi, '');
  // Page-specific art is reviewed as a set. Keep it intact instead of replacing it
  // with the generated fallback pack; the marker is added only after page review.
  const hasReviewedArtworkSet = /<figure\b(?=[^>]*\bclass="[^"]*\b(?:article-cover|article-cover-visual|article-visual)(?:\s|")[^"]*")(?=[^>]*\bdata-visual-set="authored")[^>]*>[\s\S]*?<\/figure>/i.test(withoutLegacyGeneratedImages);

  const placed = placeGeneratedVisuals(withoutLegacyGeneratedImages, publicDir, generatedBlogFiles(publicDir, category, pageSlug), pageTitle, 'article-visual', {
    summary: ['overview', 'why', 'what', 'meaning'], matrix: ['compare', 'comparison', 'options', 'paths', 'difference'], chain: ['steps', 'process', 'roadmap', 'plan', 'become', 'build'], checklist: ['checklist', 'questions', 'mistakes', 'avoid', 'choose'], proof: ['salary', 'pay', 'cost', 'fee', 'money', 'budget', 'time', 'years'], detail: ['background', 'context', 'why', 'what', 'overview'],
  }, { category, slug: pageSlug });
  const restored = restoreBlogVisualHeadings(enrichThinBlogVisuals(placed));
  return hasReviewedArtworkSet ? restored.replace(/\sdata-visual-set="authored"/i, "") : restored;
}

function replaceRouteVisuals(html, publicDir, route) {
  const isNoindexRedirect = /<meta\b(?=[^>]*\bname=["\']robots["\'])(?=[^>]*\bcontent=["\'][^"\']*noindex)[^>]*>/i.test(html)
    && /<meta\b(?=[^>]*\bhttp-equiv=["\']refresh["\'])[^>]*>/i.test(html);
  if (isNoindexRedirect) return html;
  const h1 = (html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i) || [])[1];
  const pageTitle = plainText(h1 || 'this career guide');
  const hasReviewedArtworkSet = /<figure\b(?=[^>]*\bclass="[^"]*\b(?:resource-visual-hero|resources-hub-hero-visual)\b[^"]*")(?=[^>]*\bdata-visual-set="authored")[^>]*>[\s\S]*?<\/figure>/i.test(html);
  const hasAuthoredServiceContext = route.startsWith('/services/')
    && /<figure\b(?=[^>]*\bclass="[^"]*\bbofu-context-visual\b[^"]*")[^>]*>/i.test(html);
  if (hasReviewedArtworkSet || hasAuthoredServiceContext || SUPPRESSED_ROUTE_VISUAL_SETS.has(route)) return html.replace(/\sdata-visual-set="authored"/i, '');
  const generated = generatedRouteFiles(publicDir, route);
  const routeVisuals = route.startsWith('/services/')
    ? generated.filter((src) => {
      const meta = generatedVisualMeta(publicDir, src);
      const heading = plainText(meta?.heading || meta?.title || '')
        .toLocaleLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
      return !GENERIC_SERVICE_VISUAL_HEADINGS.has(heading) && !hasGenericServiceVisualCopy(meta) && !hasGenericServiceSummaryItems(meta);
    })
    : generated;
  return placeGeneratedVisuals(html, publicDir, routeVisuals, pageTitle, 'resource-visual', {
    summary: ['included', 'outcome', 'session', 'steps'], matrix: ['compare', 'options', 'difference', 'path'], chain: ['how', 'process', 'plan', 'next'], checklist: ['who', 'fit', 'choose'], proof: ['cost', 'price', 'fee', 'budget', 'time'], detail: ['background', 'context', 'overview'],
  });
}

function wrapNativeArticleStructures(html) {
  const document = parse(html, { sourceCodeLocationInfo: true });
  const headings = [];
  const readText = (node) => node.nodeName === '#text'
    ? node.value || ''
    : (node.childNodes || []).map(readText).join(' ');
  const visitHeadings = (node) => {
    if (node.tagName === 'h2' && node.sourceCodeLocation) {
      headings.push({
        title: plainText(readText(node)).trim(),
        start: node.sourceCodeLocation.startOffset,
        end: node.sourceCodeLocation.endOffset,
      });
    }
    for (const child of node.childNodes || []) visitHeadings(child);
  };
  visitHeadings(document);
  const operations = [];
  const hasPromotionalFiller = (value) => /this guide is part of our set of career option guides|earlier financial freedom|faster path to financial freedom|earlier path to financial freedom|decisions that unlock high income|high income opportunities come from finished work in one lane|spend the rest on tools practice and a reserve|the rest can fund a laptop practice time and a reserve|this point needs evidence before choosing|proof you can show supports an earlier path to financial freedom|strongest growth first/i.test(plainText(value));
  const makeFigure = (content, type, label) =>
    '<figure class="article-live-visual article-live-visual--source" data-visual-type="' + type
    + '" role="group" aria-label="' + escapeAttr(label) + '"><div class="article-live-card'
    + (type === 'matrix' ? ' article-live-card--table' : '') + '"><h3>' + escapeVisualText(label)
    + '</h3>' + content + '</div></figure>';
  const labelForPart = (title, index, total) => total > 1 ? title + ' (part ' + index + ' of ' + total + ')' : title;
  const tableFigures = (tableHtml, title) => {
    const open = tableHtml.match(/^<table\b[^>]*>/i)?.[0];
    const head = tableHtml.match(/<thead\b[^>]*>[\s\S]*?<\/thead>/i)?.[0] || '';
    const body = tableHtml.match(/<tbody\b([^>]*)>([\s\S]*?)<\/tbody>/i);
    if (!open || !head || !body || /<tfoot\b/i.test(tableHtml)) return null;
    const rows = [...body[2].matchAll(/<tr\b[\s\S]*?<\/tr>/gi)].map((match) => match[0]);
    if (rows.length < 2) return null;
    const headers = [...head.matchAll(/<th\b[^>]*>([\s\S]*?)<\/th>/gi)].map((match) => plainText(match[1]));
    if (headers.length < 2 || headers.length > 7) return null;
    const labelledRows = rows.map((row) => {
      let column = 0, valid = true;
      const next = row.replace(/<td\b([^>]*)>/gi, (tag, attributes) => {
        const label = headers[column++];
        if (!label) valid = false;
        if (/\bdata-label\s*=/.test(attributes)) return tag;
        return '<td' + attributes + ' data-label="' + escapeAttr(label || '') + '">';
      });
      return valid && column === headers.length ? next : null;
    });
    if (labelledRows.some((row) => !row)) return null;
    const prefix = tableHtml.slice(open.length, tableHtml.indexOf(head));
    const bodyOpen = '<tbody' + body[1] + '>';
    const suffix = '</tbody></table>';
    const perCard = 2;
    const groups = [];
    for (let i = 0; i < labelledRows.length; i += perCard) groups.push(labelledRows.slice(i, i + perCard));
    return groups.map((group, index) => {
      const table = open + prefix + head + bodyOpen + group.join('') + suffix;
      const type = group.length > 1 ? 'matrix' : 'detail';
      return makeFigure('<div class="article-live-table-wrap">' + table + '</div>', type, labelForPart(title, index + 1, groups.length));
    }).join('\n');
  };
  const listFigures = (listHtml, items, title, type, index, total) => {
    const originalOpen = listHtml.match(/^<(ol|ul)\b[^>]*>/i)?.[0];
    const close = listHtml.match(/<\/(ol|ul)\s*>$/i)?.[0];
    if (!originalOpen || !close) return null;
    const addClass = (tag, name) => /\bclass="/i.test(tag)
      ? tag.replace(/\bclass="([^"]*)"/i, (match, value) => 'class="' + (value.split(/\s+/).includes(name) ? value : value + ' ' + name) + '"')
      : tag.replace(/^(<(?:ol|ul|li)\b)/i, '$1 class="' + name + '"');
    let open = addClass(originalOpen, 'article-live-items');
    if (type === 'chain' || type === 'checklist') {
      open = addClass(open, type === 'chain' ? 'article-live-items--chain' : 'article-live-items--checklist');
    }
    const markedItems = items.map((item) => item.replace(/<li\b[^>]*>/i, (tag) =>
      addClass(addClass(tag, 'article-live-item'), 'article-live-item--plain')));
    return makeFigure(open + markedItems.join('') + close, type, labelForPart(title, index, total));
  };
  const cardCollectionFigures = (sectionHtml, collectionLocation, items, title, type, index, total) => {
    const collectionHtml = sectionHtml.slice(collectionLocation.startOffset, collectionLocation.endOffset);
    const originalOpen = collectionHtml.match(/^<(div|section)\b[^>]*>/i)?.[0];
    const close = collectionHtml.match(/<\/(div|section)\s*>$/i)?.[0];
    if (!originalOpen || !close) return null;
    const addClass = (tag, name) => /\bclass="/i.test(tag)
      ? tag.replace(/\bclass="([^"]*)"/i, (match, value) => 'class="' + (value.split(/\s+/).includes(name) ? value : value + ' ' + name) + '"')
      : tag.replace(/^(<[\w:-]+\b)/i, '$1 class="' + name + '"');
    let open = addClass(originalOpen, 'article-live-items');
    if (type === 'chain' || type === 'checklist') {
      open = addClass(open, type === 'chain' ? 'article-live-items--chain' : 'article-live-items--checklist');
    }
    const markedItems = items.map((item) => {
      const location = item.sourceCodeLocation;
      if (!location || location.startOffset == null || location.endOffset == null) return null;
      const fragment = sectionHtml.slice(location.startOffset, location.endOffset);
      const itemOpen = fragment.match(/^<[^>]+>/)?.[0];
      if (!itemOpen) return null;
      const markedOpen = addClass(addClass(itemOpen, 'article-live-item'), 'article-live-item--plain');
      return markedOpen + fragment.slice(itemOpen.length);
    });
    if (markedItems.some((item) => item == null)) return null;
    return makeFigure(open + markedItems.join('') + close, type, labelForPart(title, index, total));
  };

  for (let i = 0; i < headings.length; i += 1) {
    const heading = headings[i];
    const title = heading.title;
    if (!title) continue;
    // Keep the family-budget guidance in its original article copy. Turning
    // these two sections into generated panels makes the rough tenth-share
    // suggestion look like a factual budget benchmark.
    if (/^(?:college spend vs skill budget: where the money should actually go|how much of your budget a degree should actually eat)$/i.test(title)) continue;
    const sectionEnd = headings[i + 1]?.start ?? html.length;
    const sectionHtml = html.slice(heading.end, sectionEnd);
    // Existing visuals can coexist with an unwrapped table or list in this section. `collect` skips content already inside figures.
    if (/never take on a larger loan or rent because of a bonus or one good year/i.test(sectionHtml)) continue;
    const sectionDoc = parse(sectionHtml, { sourceCodeLocationInfo: true });
    const candidates = [];
    const collect = (node, inFigure = false, inDetails = false, inNav = false, inList = false) => {
      const nextFigure = inFigure || node.tagName === 'figure';
      const nextDetails = inDetails || node.tagName === 'details';
      const nextNav = inNav || node.tagName === 'nav';
      if (!nextFigure && !nextDetails && !nextNav && node.tagName === 'table' && node.sourceCodeLocation) {
        let target = node;
        const parent = node.parentNode;
        let tableTitle = title;
        if (parent?.tagName === 'div' && classes(parent).some((name) => /^(?:table-wrap|table-scroll|table-responsive)$/i.test(name))
          && elementChildren(parent).length === 1 && parent.sourceCodeLocation) target = parent;
        for (let ancestor = parent; ancestor && ancestor.tagName; ancestor = ancestor.parentNode) {
          if (!classes(ancestor).includes('track-card')) continue;
          const trackHeading = findFirst(ancestor, (child) => child.tagName === 'h3');
          const trackBadge = findFirst(ancestor, (child) => classes(child).includes('track-badge'));
          const context = [trackBadge && plainText(readText(trackBadge)), trackHeading && plainText(readText(trackHeading))]
            .filter(Boolean).join(': ');
          if (context) tableTitle = context;
          break;
        }
        candidates.push({ type: 'table', node, target, title: tableTitle });
      }
      const isList = node.tagName === 'ol' || node.tagName === 'ul';
      if (!nextFigure && !nextDetails && !nextNav && isList && !inList && node.sourceCodeLocation) {
        const items = elementChildren(node).filter((child) => child.tagName === 'li');
        const cls = classes(node).join(' ').toLowerCase();
        const titleKey = title.toLowerCase();
        const navigation = /next|related|read more|contents|jump|sources|references/.test(titleKey)
          || /related|next-step|jump-nav|toc|breadcrumb/.test(cls)
          || items.length > 0 && items.every((item) => findFirst(item, (child) => child.tagName === 'a'));
        if (!navigation && items.length >= 2 && items.length <= 10) candidates.push({ type: 'list', node, target: node, items });
      }
      const containerClasses = classes(node);
      const isCardCollection = node.tagName === 'div'
        && containerClasses.some((name) => /^(?:mistake-list|mistakes-list|checkpoint-list|ladder|strand-grid|switcher-grid|step-stack|step-grid|steps|protocol-stack|stage-stack|ceiling-stack|decision-stack|scorecard-grid|comparison-grid|tracks-grid|source-grid|stage-grid|scheme-grid|streams-grid|feature-grid|work-style-grid|lane-grid|track-grid|path-grid|proof-grid|route-grid|non-coding-grid|ai-stage-list)$/i.test(name));
      if (!nextFigure && !nextDetails && !nextNav && isCardCollection && node.sourceCodeLocation) {
        const items = elementChildren(node).filter((child) => child.tagName === 'article' || child.tagName === 'div');
        const collectionText = plainText(sectionHtml.slice(node.sourceCodeLocation.startOffset, node.sourceCodeLocation.endOffset));
        const hasPromotionalFillerInCollection = hasPromotionalFiller(collectionText);
        const detailCollection = containerClasses.some((name) => /^(?:scorecard-grid|comparison-grid|tracks-grid|source-grid|stage-grid|scheme-grid|streams-grid|feature-grid|work-style-grid|lane-grid|track-grid|path-grid|proof-grid|route-grid|non-coding-grid|ai-stage-list)$/i.test(name));
        const stepCollection = containerClasses.some((name) => /^(?:protocol-stack|stage-stack|ceiling-stack|decision-stack)$/i.test(name));
        const singleCardVisual = detailCollection || stepCollection;
        const maxItems = singleCardVisual ? 20 : 10;
        if (!hasPromotionalFillerInCollection && items.length >= 2 && items.length <= maxItems) {
          const isChainCollection = stepCollection || containerClasses.some((name) => /^(?:ladder|switcher-grid|step-stack|step-grid|steps)$/i.test(name))
            || items.some((item) => classes(item).some((name) => /(?:^|-)step$/i.test(name)));
          candidates.push({ type: 'cards', node, target: node, items, visualType: isChainCollection ? 'chain' : detailCollection ? 'detail' : 'checklist' });
        }
      }
      for (const child of node.childNodes || []) collect(child, nextFigure, nextDetails, nextNav, inList || isList);
    };
    collect(sectionDoc);
    const unique = [];
    const ranges = [];
    for (const candidate of candidates.sort((a, b) => Number(b.type === 'table') - Number(a.type === 'table')
      || (a.target.sourceCodeLocation?.startOffset ?? 0) - (b.target.sourceCodeLocation?.startOffset ?? 0))) {
      const location = candidate.target.sourceCodeLocation;
      if (!location || location.startOffset == null || location.endOffset == null) continue;
      const repeatsVisibleTable = candidate.type === 'cards'
        && /<figure\b(?=[^>]*\bclass="[^"]*\barticle-live-visual\b)(?=[^>]*\bdata-visual-type="matrix")[^>]*>/i.test(sectionHtml)
        && candidate.items.some((item) => findFirst(item, (node) => node.tagName === 'table'));
      if (repeatsVisibleTable) continue;
      if (ranges.some(([start, end]) => location.startOffset < end && location.endOffset > start)) continue;
      ranges.push([location.startOffset, location.endOffset]);
      if (candidate.type === 'table') {
        const tableLocation = candidate.node.sourceCodeLocation;
        if (!tableLocation || tableLocation.startOffset == null || tableLocation.endOffset == null) continue;
        const tableHtml = sectionHtml.slice(tableLocation.startOffset, tableLocation.endOffset);
        const figures = tableFigures(tableHtml, candidate.title || title);
        if (figures && !hasPromotionalFiller(figures)) unique.push({ start: location.startOffset, end: location.endOffset, text: figures });
      } else if (candidate.type === 'list') {
        const listLocation = candidate.node.sourceCodeLocation;
        const listHtml = sectionHtml.slice(listLocation.startOffset, listLocation.endOffset);
        const itemRanges = candidate.items.map((item) => item.sourceCodeLocation).filter((range) => range?.startOffset != null && range?.endOffset != null);
        const itemHtml = itemRanges.map((range) => sectionHtml.slice(range.startOffset, range.endOffset));
        const parentClasses = classes(candidate.node.parentNode);
        const maxItems = classes(candidate.node).includes('strand-grid') || parentClasses.some((name) => /^compare-card(?:--|$)/.test(name)) ? 1 : 2;
        const chunks = [];
        let chunk = [], chunkTextLength = 0;
        for (const item of itemHtml) {
          const itemTextLength = plainText(item).length;
          if (chunk.length && (chunk.length >= maxItems || chunkTextLength + itemTextLength > 280)) {
            chunks.push(chunk);
            chunk = [];
            chunkTextLength = 0;
          }
          chunk.push(item);
          chunkTextLength += itemTextLength;
        }
        if (chunk.length) chunks.push(chunk);
        const type = candidate.visualType || (candidate.node.tagName === 'ol' ? 'chain' : 'checklist');
        const figures = chunks.map((chunk, index) => listFigures(listHtml, chunk, title, type, index + 1, chunks.length));
        if (figures.every(Boolean) && !hasPromotionalFiller(figures.join('\n'))) unique.push({ start: location.startOffset, end: location.endOffset, text: figures.join('\n') });
      } else {
        const collectionLocation = candidate.node.sourceCodeLocation;
        const collectionHtml = sectionHtml.slice(collectionLocation.startOffset, collectionLocation.endOffset);
        const collectionClasses = classes(candidate.node);
        const perCard = collectionClasses.includes('mistakes-list') || candidate.visualType === 'detail'
          || collectionClasses.some((name) => /^(?:protocol-stack|stage-stack|ceiling-stack|decision-stack)$/i.test(name)) ? 1 : 2;
        const chunks = [];
        for (let item = 0; item < candidate.items.length; item += perCard) chunks.push(candidate.items.slice(item, item + perCard));
        const figures = chunks.map((chunk, index) => cardCollectionFigures(sectionHtml, collectionLocation, chunk, title, candidate.visualType, index + 1, chunks.length));
        if (figures.every(Boolean) && !hasPromotionalFiller(figures.join('\n'))) unique.push({ start: location.startOffset, end: location.endOffset, text: figures.join('\n') });
      }
    }
    for (const item of unique) operations.push({
      start: heading.end + item.start,
      end: heading.end + item.end,
      text: '\n' + item.text + '\n',
    });
  }
  return splice(html, operations);
}
function enhanceMobileComparisonTables(html) {
  return html.replace(/<div class="([^"]*\barticle-live-table-wrap\b[^"]*)"([^>]*)>/gi, (opening, classes, attributes, offset, source) => {
    if (classes.includes('article-live-table-wrap--mobile-scroll')) return opening;
    const rest = source.slice(offset + opening.length, offset + opening.length + 30000);
    const head = rest.match(/<thead\b[^>]*>[\s\S]*?<tr\b[^>]*>([\s\S]*?)<\/tr>/i)?.[1] || '';
    const columns = (head.match(/<th\b[^>]*>/gi) || []).length;
    if (columns < 2) return opening;
    const widthClass = columns >= 7 ? ' article-live-table-wrap--columns-7plus'
      : columns >= 4 ? ' article-live-table-wrap--columns-4to6'
      : columns === 3 ? ' article-live-table-wrap--columns-3'
      : ' article-live-table-wrap--columns-2';
    const previous = source.slice(Math.max(0, offset - 800), offset);
    const headingMarkup = [...previous.matchAll(/<h[2-4]\b[^>]*>([\s\S]*?)<\/h[2-4]>/gi)].at(-1)?.[1] || '';
    const heading = plainText(headingMarkup).trim();
    const label = heading ? `${heading}. Scroll horizontally to compare all columns.`
      : 'Comparison table. Scroll horizontally to compare all columns.';
    const safeAttributes = attributes.replace(/\s(?:tabindex|role|aria-label)="[^"]*"/gi, '');
    return `<div class="${classes} article-live-table-wrap--mobile-scroll${widthClass}"${safeAttributes} tabindex="0" role="region" aria-label="${escapeVisualText(label)}"><span class="article-live-table-scroll-hint">Swipe to compare all columns</span>`;
  });
}

export default function placePageMedia() {
  return {
    name: 'place-page-media',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        const distDir = fileURLToPath(dir);
        const publicDir = path.resolve('public');
        const stats = { service: 0, attrs: 0, social: 0, blogVisualPages: 0 };
        const sequencePages = [];
        const walk = (d) => {
          for (const entry of fs.readdirSync(d, { withFileTypes: true })) {
            const full = path.join(d, entry.name);
            if (entry.isDirectory()) walk(full);
            else if (entry.name === 'index.html') handle(full);
          }
        };
        // Tool pages that moved from /blog/<category>/<slug>/ to /tools/<slug>/ keep their article artwork,
        // which is stored under the old category and slug (see src/config/toolPages.ts).
        const movedTools = (() => {
          try {
            const src = fs.readFileSync(path.resolve('src/config/toolPages.ts'), 'utf8');
            const block = src.split('export const MOVED_TOOL_PAGES')[1].split('\n];')[0];
            return new Map([...block.matchAll(/categorySlug: '([^']+)',\s*slug: '([^']+)'/g)].map((m) => [m[2], m[1]]));
          } catch {
            return new Map();
          }
        })();
        const handle = (file) => {
          let html = fs.readFileSync(file, 'utf8');
          if (html.startsWith('<!doctype html><title>Redirecting')) return;
          if (/http-equiv="refresh"/i.test(html.slice(0, 2000))) return;
          const route = '/' + path.relative(distDir, path.dirname(file)).split(path.sep).join('/') + '/';
          const original = html;
          const movedSlug = route.match(/^\/tools\/([^/]+)\/$/)?.[1];
          const movedCategory = movedSlug ? movedTools.get(movedSlug) : undefined;
          // Route used for artwork lookups: the original blog address for moved tool pages.
          const mediaRoute = movedCategory ? `/blog/${movedCategory}/${movedSlug}/` : route;
          const isBlogPost = /^\/blog\/[^/]+\/[^/]+\/$/.test(mediaRoute);
          const isService = route.startsWith('/services/');
          const hasServiceMedia = isService && /class="[^"]*bofu-(image|context-visual|diagrams)/.test(html);
          if (isService && hasServiceMedia) {
            const doc = parse(html, { sourceCodeLocationInfo: true });
            const next = processService(html, doc);
            if (next !== null) {
              html = next;
              stats.service += 1;
            }
          }
          if (isBlogPost && !mediaRoute.startsWith('/blog/assessments/')) {
            const hasArticleImages = /<img\b[^>]*\ssrc="(?:https?:\/\/futurecareerschool\.com)?\/images\/blog\//i.test(html);
            const category = mediaRoute.split('/')[2];
            const pageSlug = mediaRoute.split('/')[3];
            const hasReviewedArtworkSet = /data-visual-set="authored"/i.test(html);
            const hasAuthoredCover = /<figure\b[^>]*class="[^"]*\barticle-cover\b[^"]*"[^>]*>[\s\S]*?<\/figure>/i.test(html);
            let hasValidAuthoredSocial = false;
            if (hasAuthoredCover) {
              const authoredOg = (html.match(/<meta property="og:image" content="([^"]*)"/) || [])[1];
              try {
                const parsedOg = new URL(authoredOg || "", SITE);
                const authoredSize = parsedOg.origin === new URL(SITE).origin ? imageSize(publicDir, parsedOg.pathname) : null;
                hasValidAuthoredSocial = authoredSize?.w === 1200 && authoredSize?.h === 630;
              } catch {}
            }
            const hasGeneratedPack = generatedBlogFiles(publicDir, category, pageSlug).length > 0;
            if (hasGeneratedPack) {
              html = replaceBlogVisuals(html, publicDir, category, pageSlug);
              const social = generatedBlogSocial(publicDir, category, pageSlug);
              if (social && !hasReviewedArtworkSet && !hasValidAuthoredSocial) {
                html = setMeta(html, 'og:image', SITE + social);
                html = setMeta(html, 'twitter:image', SITE + social);
              }
              stats.blogVisualPages += 1;
            } else if (!hasArticleImages) {
              // Keep pages without useful artwork text-first; share metadata remains separate.
              const social = generatedBlogSocial(publicDir, category, pageSlug)
                || (CATEGORY_HEROES.has(category)
                ? `/images/blog/category-heroes/${category}-social.jpg`
                : '/images/blog/system/career-visual-system-social.jpg');
              html = setMeta(html, 'og:image', SITE + social);
              html = setMeta(html, 'twitter:image', SITE + social);
            }
            const portrait = applyArticlePortrait(html, route);
            if (portrait) {
              html = portrait.html;
              html = setMeta(html, 'og:image', SITE + portrait.social);
              html = setMeta(html, 'twitter:image', SITE + portrait.social);
            }
            const coverKey = html.match(/data-cover-art="([a-z-]+)"/)?.[1];
            if (coverKey) {
              const coverSocial = SITE + '/images/blog/editorial-covers/' + coverKey + '-social.jpg';
              html = setMeta(html, 'og:image', coverSocial);
              html = setMeta(html, 'twitter:image', coverSocial);
            }
            const social = fixSocialImage(html, publicDir);
            if (social !== html) stats.social += 1;
            html = social;
          }
          if ((route.startsWith('/career-resources/') || route.startsWith('/career-skills-compass/') || route.startsWith('/services/')) && generatedRouteFiles(publicDir, route).length > 0) {
            html = replaceRouteVisuals(html, publicDir, route);
          }
          if (isBlogPost) html = wrapNativeArticleStructures(html);
          const fixed = fixImageTags(html, publicDir);
          if (fixed !== html) stats.attrs += 1;
          html = enhanceMobileComparisonTables(fixed);
          if (html !== original) fs.writeFileSync(file, html);
          if (isBlogPost && !mediaRoute.startsWith('/blog/assessments/') && (html.includes('data-cover-art=') || /<figure[^>]*class="[^"]*article-live-visual/.test(html))) sequencePages.push({ file, route: mediaRoute });
        };
        walk(distDir);
        let sequences = 0;
        for (let i = 0; i < sequencePages.length; i += 4) {
          await Promise.all(sequencePages.slice(i, i + 4).map(async ({ file, route }) => {
            const html = fs.readFileSync(file, 'utf8');
            const withSequence = await addArticleSequence(html, route, distDir);
            // Sequence artwork is added after the first media pass, so correct
            // intrinsic image dimensions and social metadata after it is rendered.
            const finalized = fixSocialImage(fixImageTags(withSequence, publicDir), publicDir);
            if (finalized !== html) {
              fs.writeFileSync(file, finalized);
              sequences += 1;
            }
          }));
        }
        console.log('[article-sequence-art] ' + sequences + ' source sequences rendered');
        console.log(`[place-page-media] service pages placed ${stats.service}, blog visual pages processed ${stats.blogVisualPages}, pages with fixed image attributes ${stats.attrs}, social images set ${stats.social}`);
      },
    },
  };
}

