// Audits the rendered site (dist/) against the visual-system rules.
// Usage: pnpm build && node scripts/audit-images.mjs [--strict] [--scope=blog|services|all]
// Without --strict it only reports. With --strict it exits 1 when any rule fails.
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const strict = process.argv.includes('--strict');
const scope = (process.argv.find((a) => a.startsWith('--scope=')) || '--scope=all').split('=')[1];
const dist = 'dist';
const pub = 'public';

const walk = (dir) =>
  readdirSync(dir).flatMap((n) => {
    const f = join(dir, n);
    return statSync(f).isDirectory() ? walk(f) : n === 'index.html' ? [f] : [];
  });

const sizeCache = new Map();
function imageSize(src) {
  if (sizeCache.has(src)) return sizeCache.get(src);
  const publicFile = join(pub, src);
  const file = existsSync(publicFile) ? publicFile : join(dist, src);
  let out = null;
  if (existsSync(file)) {
    const b = readFileSync(file);
    try {
      if (src.endsWith('.webp') && b.toString('ascii', 0, 4) === 'RIFF') {
        const t = b.toString('ascii', 12, 16);
        if (t === 'VP8 ') out = { w: b.readUInt16LE(26) & 0x3fff, h: b.readUInt16LE(28) & 0x3fff };
        else if (t === 'VP8L') { const v = b.readUInt32LE(21); out = { w: (v & 0x3fff) + 1, h: ((v >> 14) & 0x3fff) + 1 }; }
        else if (t === 'VP8X') out = { w: (b.readUIntLE(24, 3)) + 1, h: (b.readUIntLE(27, 3)) + 1 };
      } else if (src.endsWith('.png')) out = { w: b.readUInt32BE(16), h: b.readUInt32BE(20) };
      else if (/\.jpe?g$/.test(src)) {
        let i = 2;
        while (i < b.length) {
          if (b[i] !== 0xff) { i++; continue; }
          const m = b[i + 1];
          if (m >= 0xc0 && m <= 0xc3) { out = { h: b.readUInt16BE(i + 5), w: b.readUInt16BE(i + 7) }; break; }
          i += 2 + b.readUInt16BE(i + 2);
        }
      } else if (src.endsWith('.svg')) {
        const m = b.toString('utf8', 0, 600).match(/viewBox="[\d.\s-]*?([\d.]+)\s+([\d.]+)"/);
        if (m) out = { w: +m[1], h: +m[2] };
      }
    } catch { /* ignore */ }
    out = out ? { ...out, bytes: b.length, exists: true } : { exists: true, bytes: b.length };
  } else out = { exists: false };
  sizeCache.set(src, out);
  return out;
}

const attr = (tag, name) => (tag.match(new RegExp(`\\s${name}="([^"]*)"`)) || [])[1];
const normalizeVisibleText = (value) => String(value || '')
  .replace(/<[^>]*>/g, ' ')
  .replace(/&amp;/gi, '&').replace(/&quot;/gi, '"').replace(/&#39;|&apos;/gi, "'")
  .toLocaleLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').replace(/\s+/g, ' ').trim();
const rules = new Map();
const fail = (rule, route, msg) => {
  if (!rules.has(rule)) rules.set(rule, []);
  rules.get(rule).push(`${route} ${msg}`);
};

let pages = 0;
for (const file of walk(dist)) {
  // Build output uses Windows separators on local audits; normalize before
  // applying the route patterns so the checker never reports a false 0 pages.
  const route = '/' + file.slice(dist.length + 1).replaceAll('\\', '/').replace(/index\.html$/, '');
  const isBlog = /^\/blog\/[^/]+\/[^/]+\/$/.test(route);
  const isInScopeBlog = isBlog && !route.startsWith('/blog/assessments/');
  const isService = route.startsWith('/services/');
  if (scope === 'blog' && !isBlog) continue;
  if (scope === 'services' && !isService) continue;
  const html = readFileSync(file, 'utf8');
  if (html.startsWith('<!doctype html><title>Redirecting')) continue;
  pages += 1;
  const body = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '');
  const sourceSectionHeadings = [...body.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/gi)].map((match) => normalizeVisibleText(match[1]));
  if (isInScopeBlog) {
    if (/<h4\b[^>]*>\s*(?:Key ideas from this article|Event Management Career India|Video Editing Career India)\s*<\/h4>/i.test(body)) {
      fail('generic explanatory visual heading', route, 'generic section label');
    }
    const heroFigures = [...body.matchAll(/<figure\b[^>]*\barticle-visual--hero\b[^>]*>[\s\S]*?<\/figure>/gi)].map((match) => match[0]);
    for (const figure of heroFigures) {
      if (!/\/images\/blog\/generated-r(?:11|12)\/[^\"]*-(?:hero|editorial-cover)(?:-mobile)?\.(?:webp|jpe?g|png)/i.test(figure)) continue;
      const imageTag = (figure.match(/<img\b[^>]*>/i) || [])[0] || '';
      const alt = attr(imageTag, 'alt') || '';
      if (/^(?:Career infographic:|[^:]+:\s*graphic covering\b)/i.test(alt)) fail('generic generated hero alt', route, alt);
      const caption = (figure.match(/<figcaption[^>]*>([\s\S]*?)<\/figcaption>/i) || [])[1] || '';
      if (/^Career direction at a glance for /i.test(caption.replace(/<[^>]*>/g, '').trim())) fail('generic generated hero caption', route, caption);
    }
  }
  if (/const path = Astro\.|Astro\.url|\{`\/images|\$\{[a-z]+\[0\]\}/.test(body)) fail('component code printed on the page', route, '');
  const imgs = [...body.matchAll(/<img\b[^>]*>/g)].map((m) => m[0]).filter((t) => /src="\/images\//.test(t) && !/\/images\/authors\//.test(t));
  const og = (html.match(/property="og:image" content="([^"]*)"/) || [])[1] || '';
  if (isBlog && (og.endsWith('.svg') || !og)) fail('og:image is the generic SVG or missing', route, og);
  if (isBlog && og && !og.endsWith('.svg')) {
    let ogPath = '';
    try {
      const parsed = new URL(og, 'https://futurecareerschool.com');
      if (parsed.origin === 'https://futurecareerschool.com') ogPath = decodeURIComponent(parsed.pathname);
    } catch { /* malformed metadata is reported as a missing local image below */ }
    if (ogPath.startsWith('/images/')) {
      const info = imageSize(ogPath);
      if (!info.exists) fail('og:image file missing', route, ogPath);
      else {
        if (info.w !== 1200 || info.h !== 630) fail('og:image is not 1200x630', route, `${ogPath} is ${info.w || '?'}x${info.h || '?'}`);
        const width = Number((html.match(/property="og:image:width" content="(\d+)"/) || [])[1]);
        const height = Number((html.match(/property="og:image:height" content="(\d+)"/) || [])[1]);
        if (width !== info.w || height !== info.h) fail('og:image dimensions metadata mismatch', route, `${ogPath} file ${info.w || '?'}x${info.h || '?'} metadata ${width || '?'}x${height || '?'}`);
      }
    } else fail('og:image is not a local project image', route, og);
  }
  let articleVisuals = 0;
  for (const tag of imgs) {
    const src = attr(tag, 'src');
    const info = imageSize(src);
    if (!info.exists) fail('image file missing', route, src);
    if (/\/images\/blog\/category\//.test(src)) fail('generic category image used', route, src);
    if (/\/images\/blog\/page-cards\//.test(src)) fail('auto-generated page-card image used', route, src);
    if (/\/images\/blog\/page-context\//.test(src)) fail('page-context image used', route, src);
    if (isService && /career-guidance-editorial|at-a-glance/.test(src)) fail('generic blog image on a service page', route, src);
    if (!attr(tag, 'alt') || attr(tag, 'alt').length < 25) fail('alt missing or too short', route, src);
    const imageTitle = attr(tag, 'title');
    if (/\/images\/blog\/generated-r(?:11|12)\//i.test(src) && imageTitle
      && normalizeVisibleText(imageTitle) === normalizeVisibleText(attr(tag, 'alt'))) {
      fail('generated image title repeats alt text', route, src);
    }
    // A title attribute is optional: require one only when it adds reader value, not as SEO filler.
    const w = Number(attr(tag, 'width')); const h = Number(attr(tag, 'height'));
    if (!w || !h) fail('width/height missing', route, src);
    else if (info.w && Math.abs(w / h - info.w / info.h) > 0.05) fail('width/height ratio differs from file', route, `${src} attr ${w}x${h} file ${info.w}x${info.h}`);
    if (info.bytes > 250000) fail('image over 250 KB', route, `${src} ${Math.round(info.bytes / 1024)} KB`);
    if (/\/visual-\d/.test(src)) fail('non-meaningful filename (visual-N)', route, src);
    const after = body.slice(body.indexOf(tag) + tag.length, body.indexOf(tag) + tag.length + 600);
    const isFigure = /^\s*<figcaption/.test(after) || /^[^<]*<\/picture>\s*<figcaption/.test(after);
    if (isBlog && /\/images\/blog\/generated\//.test(src)) {
      const imageAt = body.indexOf(tag);
      const figureAt = body.lastIndexOf('<figure', imageAt);
      const figureEndAt = body.lastIndexOf('</figure>', imageAt);
      if (figureAt < 0 || figureEndAt > figureAt) fail('legacy generated image is outside a captioned figure', route, src);
    }
    if (/article-visual|article-cover/.test(body.slice(Math.max(0, body.indexOf(tag) - 300), body.indexOf(tag)))) {
      articleVisuals += 1;
      const captionFreeEditorialCover = /\/images\/blog\/generated-r11\/[^\"]*-hero\.webp$/i.test(src)
        && attr(tag, 'alt').length >= 25;
      const coverKey = body.match(/<figure\b[^>]*\bdata-cover-art="([a-z-]+)"[^>]*>/)?.[1];
      const illustratedCover = Boolean(coverKey && src === '/images/blog/editorial-covers/' + coverKey + '.webp' && info.w >= 480 && info.w * 3 === info.h * 2 && attr(tag, 'alt').length >= 25);
      const portraitKey = body.match(/<figure\b[^>]*\bdata-portrait-cover="([a-z0-9-]+)"[^>]*>/)?.[1];
      const portraitCover = Boolean(portraitKey && src === '/images/blog/individual-portraits/' + portraitKey + '.webp'
        && info.w * 3 === info.h * 2 && attr(tag, 'alt').length >= 25);
      const comparisonArt = /^\/images\/blog\/section-comparisons\//.test(src) &&
        /<div class="article-comparison-art" data-source-comparison="[\w-]+"><picture>[^]*$/i.test(body.slice(Math.max(0, body.indexOf(tag) - 300), body.indexOf(tag)));
      if (!isFigure && !captionFreeEditorialCover && !illustratedCover && !portraitCover && !comparisonArt) fail('explanatory image has no caption', route, src);
    }
  }
  if (isBlog) {
    // Authored image covers count toward the per-page visual limit just like
    // generated live cards; their class does not contain `article-visual`.
    const visualFigures = [...body.matchAll(/<figure\b[^>]*class="[^"]*(?:article-visual|article-live-visual|article-cover|article-cover-visual|compass-cover-visual|subject-explainer)[^"]*"[^>]*>[\s\S]*?<\/figure>/gi)];
    const liveFigures = visualFigures.filter((match) => /\barticle-live-visual\b/.test(match[0]));
    if (!route.startsWith('/blog/assessments/')) {
      // These article briefs explicitly require one cover plus seven section explainers.
      // Count that eight-figure set as intended while preserving the seven-figure cap elsewhere.
      const eightFigureBrief = [
        '/blog/career-options/is-forensic-science-a-good-career/',
        '/blog/career-options/life-sciences-and-biological-sciences-career-options/',
        '/blog/career-options/actuarial-science-careers/',
      ].includes(route);
      const maximumVisuals = eightFigureBrief ? 8 : 7;
      if (visualFigures.length > maximumVisuals) fail('blog page has more than ' + maximumVisuals + ' generated/editorial visuals', route, visualFigures.length + ' figures');
      // The AI careers page intentionally keeps a cover and two distinct explainers;
      // its comparison and decision questions are also available in accessible HTML.
      const minimumVisuals = eightFigureBrief ? 8 : route === '/blog/ai-future/careers-that-will-survive-ai-india/' || body.includes('<!-- explanatory-budget-omitted -->') ? 3 : 4;
      if (visualFigures.length < minimumVisuals) fail(`blog page has fewer than ${minimumVisuals} generated/editorial visuals`, route, `${visualFigures.length} figures`);
      for (const match of liveFigures) {
        if (/<details\b/i.test(match[0])) fail('explanatory card hides content', route, 'Disclosure inside live visual');
        const visualText = normalizeVisibleText(match[0]);
        if (/this guide is part of our set of career option guides|earlier financial freedom|faster path to financial freedom|earlier path to financial freedom|decisions that unlock high income/i.test(visualText))
          fail('promotional filler in explanatory visual', route, visualText.slice(0, 150));
        if (/illustration\s+not a real fee|our strongest suggestion\s+keep (?:any new degree or course|a course or degree) fee near a tenth/i.test(visualText))
          fail('hypothetical budget presented in visual', route, visualText.slice(0, 150));
        if (/\b(?:high income opportunities come from finished work in one lane|spend the rest on tools practice and a reserve|the rest can fund a laptop practice time and a reserve|this point needs evidence before choosing|proof you can show supports an earlier path to financial freedom|strongest growth first)\b/i.test(visualText))
          fail('stock filler or unsupported ranking in visual', route, visualText.slice(0, 150));
        if (/<th\b[^>]*>\s*Column [2-9]\s*<\/th>|data-label="Column [2-9]"/i.test(match[0]))
          fail('invented table column label', route, 'Column number fallback');
        if (!/<h3\b/.test(match[0])) fail('live infographic heading missing', route, '');
        const liveHeading = (match[0].match(/<h3\b[^>]*>([\s\S]*?)<\/h3>/i) || [])[1]?.replace(/<[^>]*>/g, '').trim() || '';
        const isVerbatimSectionHeading = sourceSectionHeadings.includes(normalizeVisibleText(liveHeading));
        if (!isVerbatimSectionHeading && /\b(?:too|because|although|unless|whether|than|but|and|or|with|for|from|into|to|of|in|on|by|at|as|which|that|who|what|how)$/i.test(liveHeading)) fail('live infographic heading is cut off', route, liveHeading);
        if (!/\baria-label="[^"\s][^"]*"/.test(match[0])) fail('live infographic accessible label missing', route, '');
        const liveCaption = (match[0].match(/<figcaption\b[^>]*>([\s\S]*?)<\/figcaption>/i) || [])[1] || '';
        if (/^(?:key ideas from the article|compare the options side by side|figures and their source notes|questions to use before deciding|questions to consider before choosing|evidence from the article|steps in the order they happen|context from the article|additional article context|a concise article summary|a side by side options comparison|evidence with its source context|a practical set of decision questions|the next steps in order|further evidence from the article)\.?$/i.test(liveCaption.replace(/<[^>]*>/g, '').trim())) fail('generic live infographic caption', route, liveCaption);
        if (/data-visual-type="matrix"/i.test(match[0])) {
          const rowCount = [...match[0].matchAll(/<tbody\b[^>]*>([\s\S]*?)<\/tbody>/gi)]
            .reduce((count, table) => count + (table[1].match(/<tr\b/gi) || []).length, 0);
          if (rowCount < 2) fail('comparison visual has fewer than two rows in its HTML', route, `${rowCount} rows`);
        }
        const visualDisclosureLabels = [...match[0].matchAll(/<(?:button|summary)\b[^>]*>([\s\S]*?)<\/(?:button|summary)>/gi)]
          .map((control) => control[1].replace(/<[^>]*>/g, ' ').replace(/&nbsp;|&#160;/gi, ' ').replace(/\s+/g, ' ').trim());
        const foldedVisualLabel = visualDisclosureLabels.find((label) => /^More\s+(?:rows|points|checks|steps|figures)\b/i.test(label));
        if (foldedVisualLabel || /<details\b[^>]*>\s*<summary\b[^>]*>\s*More\s+(?:rows|points|checks|steps|figures)\b/i.test(match[0])) {
          fail('essential visual content is folded', route, foldedVisualLabel || 'More … disclosure');
        }
        if (/<(?:a|button)\b[^>]*>\s*Explore\b/i.test(match[0]) || /Explore Strongest Growth First/i.test(match[0])) fail('generic explore action inside infographic', route, 'Explore …');
        if (!/<details\b|<table\b|article-live-stat|article-live-item|class="[^"]*article-live-answer[^"]*"[^>]*>\s*[^<\s]|class="[^"]*article-live-supporting[^"]*"[^>]*>\s*[^<\s]/.test(match[0])) fail('live infographic has no explanatory content', route, '');
      }
      // A sentence repeated across separate cards adds no new explanation.
      // Compare full normalized sentences from explanatory copy only, and count
      // distinct figures so repetition inside one card cannot trigger a warning.
      const repeatedExplanatorySentences = new Map();
      liveFigures.forEach((figure, figureIndex) => {
        const copyElements = [...figure[0].matchAll(/<(?:p|span)\b(?=[^>]*\bclass="[^"]*\barticle-live-(?:answer|supporting|item__text)\b[^"]*")[^>]*>([\s\S]*?)<\/(?:p|span)>/gi)];
        for (const element of copyElements) {
          const copyText = element[1]
            .replace(/<[^>]*>/g, ' ')
            .replace(/&nbsp;|&#160;/gi, ' ')
            .replace(/&amp;/gi, '&')
            .replace(/&quot;/gi, '"')
            .replace(/&#39;|&apos;/gi, "'");
          for (const fragment of copyText.split(/(?<=[.!?])\s+/u)) {
            const sentence = normalizeVisibleText(fragment);
            if (sentence.split(' ').filter(Boolean).length < 8) continue;
            if (!repeatedExplanatorySentences.has(sentence)) repeatedExplanatorySentences.set(sentence, new Set());
            repeatedExplanatorySentences.get(sentence).add(figureIndex);
          }
        }
      });
      for (const [sentence, figureIndexes] of repeatedExplanatorySentences) {
        if (figureIndexes.size >= 2) {
          fail('explanatory sentence repeated across cards', route, figureIndexes.size + ' cards: ' + sentence);
        }
      }
    }
    for (const match of body.matchAll(/<figure\b[^>]*class="[^"]*subject-explainer[^"]*"[^>]*>[\s\S]*?<\/figure>/gi)) {
      const figure = match[0];
      const mobile = figure.match(/<source\b[^>]*srcset="([^"]+)"[^>]*>/i)?.[1];
      const image = figure.match(/<img\b[^>]*>/i)?.[0];
      if (!mobile || !image || !/<figcaption\b[^>]*>\s*[^<\s]/i.test(figure)) {
        fail('subject explainer missing responsive image or caption', route, '');
        continue;
      }
      const info = imageSize(mobile);
      if (!info.exists || info.bytes > 250000) fail('subject explainer mobile asset missing or too large', route, mobile);
    }
    const spread = [...body.matchAll(/<img\b[^>]*src="\/images\/blog\/[^"]*"/g)].map((m) => m.index / body.length);
    if (spread.length >= 3 && Math.min(...spread) > 0.8) fail('all images clustered after the article', route, '');
  }
}
console.log(`Image audit (${scope}): ${pages} pages checked`);
let total = 0;
for (const [rule, list] of [...rules].sort((a, b) => b[1].length - a[1].length)) {
  total += list.length;
  console.log(`\n${rule}: ${list.length}`);
  for (const l of list.slice(0, 4)) console.log('  ' + l);
}
console.log(`\n${total} issue(s)`);
if (strict && total) process.exit(1);
