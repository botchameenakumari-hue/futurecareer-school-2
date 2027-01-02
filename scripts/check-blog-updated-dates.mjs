// Checks that every blog article's "updated" date keeps up with real edits to its text.
//
// Why: the article page, its BlogPosting schema (dateModified), the sitemap <lastmod> and the
// blog listing cards all read the article's dates from BLOG_PUBLISHED_POSTS in src/config/blog.ts.
// When an older article is rewritten but nobody records an `updatedAtISO` there, readers and
// search engines keep seeing the original publish date as the latest change.
//
// How an edit is judged: the article file is reduced to its reader-facing words (markup, attributes,
// imports, URLs, file paths and the date fields themselves are dropped), and two versions are compared
// as bags of words. If at least MIN_CHANGED_WORDS words were added or removed, the edit counts as a real
// content edit. Typo fixes, image swaps, class-name changes, alt-text tweaks and whitespace do not.
// Uncommitted changes in the working tree count as an edit made today. Edits within GRACE_DAYS of the
// publish date are treated as part of publishing and do not create an update date.
//
// Usage:
//   node scripts/check-blog-updated-dates.mjs          # fail if any article's updated date is behind its last real edit
//   node scripts/check-blog-updated-dates.mjs --fix    # write the missing updatedAtISO values into src/config/blog.ts
//   node scripts/check-blog-updated-dates.mjs --report # print every article with a real edit after publishing
//
// Needs the git history of the repository. Without git it prints a notice and exits 0.

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync, spawn } from 'node:child_process';

export const MIN_CHANGED_WORDS = 25;
// Edits in the first week after publishing are part of publishing the article, not an update.
export const GRACE_DAYS = 7;

const ROOT = process.cwd();
const BLOG_CONFIG = path.join(ROOT, 'src/config/blog.ts');
const BLOG_DIR = 'src/pages/blog';
const args = new Set(process.argv.slice(2));
const FIX = args.has('--fix');
const REPORT = args.has('--report');

function git(argv, opts = {}) {
  return execFileSync('git', argv, { cwd: ROOT, maxBuffer: 1024 * 1024 * 1024, encoding: 'utf8', ...opts });
}

function todayIST() {
  // The site and its writers work in India time.
  const now = new Date(Date.now() + 5.5 * 60 * 60 * 1000);
  return now.toISOString().slice(0, 10);
}

function addDays(iso, days) {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

// ---------- registry ----------

function readRegistry() {
  const src = fs.readFileSync(BLOG_CONFIG, 'utf8');
  const start = src.indexOf('export const BLOG_PUBLISHED_POSTS');
  if (start < 0) throw new Error('BLOG_PUBLISHED_POSTS not found in src/config/blog.ts');
  const posts = [];
  const entryRe = /\{\s*categorySlug:\s*'([^']+)',\s*slug:\s*'([^']+)',[\s\S]*?publishedAtISO:\s*'(\d{4}-\d{2}-\d{2})',(?:\s*updatedAtISO:\s*'(\d{4}-\d{2}-\d{2})',)?/g;
  entryRe.lastIndex = start;
  let m;
  while ((m = entryRe.exec(src))) {
    posts.push({
      categorySlug: m[1],
      slug: m[2],
      publishedAtISO: m[3],
      updatedAtISO: m[4],
      file: `${BLOG_DIR}/${m[1]}/${m[2]}/index.astro`,
    });
  }
  return { src, posts };
}

// ---------- reader-facing words ----------

export function readerWords(text) {
  let t = text;
  t = t.replace(/^\s*import\s.+$/gm, ' ');
  // the date fields are what this script writes; never count them as content
  t = t.replace(/^.*(publishedDate|modifiedDate|publishedAt|modifiedAt|datePublished|dateModified|publishedLabel|updatedAt).*$/gm, ' ');
  t = t.replace(/<script[\s\S]*?<\/script>/g, ' ');
  t = t.replace(/<style[\s\S]*?<\/style>/g, ' ');
  t = t.replace(/<!--[\s\S]*?-->/g, ' ');
  t = t.replace(/<\/?[A-Za-z][^>]*>/g, ' ');
  t = t.replace(/https?:\/\/\S+/g, ' ');
  t = t.replace(/['"`]\/[^'"`\s]*['"`]/g, ' ');
  t = t.replace(/\b[\w.-]+\.(svg|png|jpe?g|webp|avif|gif|pdf)\b/gi, ' ');
  t = t.replace(/&[a-z]+;|&#\d+;/gi, ' ');
  const words = t.toLowerCase().match(/[a-z0-9\u20b9][a-z0-9'\u20b9.,%-]*[a-z0-9%]|[a-z0-9]/g) || [];
  return words;
}

function bag(words) {
  const m = new Map();
  for (const w of words) m.set(w, (m.get(w) || 0) + 1);
  return m;
}

export function changedWords(a, b) {
  const A = bag(readerWords(a));
  const B = bag(readerWords(b));
  let n = 0;
  for (const [w, c] of A) n += Math.abs(c - (B.get(w) || 0));
  for (const [w, c] of B) if (!A.has(w)) n += c;
  return n;
}

// The publish date on the page and in the registry (listings, sitemap) must agree.
function publishDateMismatches(posts) {
  const out = [];
  for (const post of posts) {
    const abs = path.join(ROOT, post.file);
    if (!fs.existsSync(abs)) continue;
    const text = fs.readFileSync(abs, 'utf8');
    const pageDate = (text.match(/publishedDateISO\s*=\s*["'](\d{4}-\d{2}-\d{2})/) || text.match(/publishedAt=["'](\d{4}-\d{2}-\d{2})/) || [])[1];
    if (pageDate && pageDate !== post.publishedAtISO) out.push(`${post.categorySlug}/${post.slug}: page ${pageDate}, src/config/blog.ts ${post.publishedAtISO}`);
  }
  return out;
}

function failMismatches(list) {
  console.error(`check-blog-updated-dates: ${list.length} articles show a different publish date on the page than in src/config/blog.ts:`);
  for (const m of list) console.error(`  ${m}`);
  process.exit(1);
}

// ---------- git history ----------

function readHistory() {
  const out = git([
    'log', '--first-parent', '--reverse', '--no-renames', '--raw', '--no-abbrev',
    '--format=C\t%H\t%ad', '--date=short', '--', BLOG_DIR,
  ]);
  const byFile = new Map();
  let date = null;
  for (const line of out.split('\n')) {
    if (line.startsWith('C\t')) { date = line.split('\t')[2]; continue; }
    if (!line.startsWith(':')) continue;
    const [meta, file] = line.split('\t');
    if (!file || !file.endsWith('/index.astro')) continue;
    const parts = meta.split(' ');
    const newBlob = /^0+$/.test(parts[3]) ? null : parts[3];
    if (!byFile.has(file)) byFile.set(file, []);
    byFile.get(file).push({ date, blob: newBlob });
  }
  return byFile;
}

class BlobReader {
  constructor() {
    this.proc = spawn('git', ['cat-file', '--batch'], { cwd: ROOT });
    this.buf = Buffer.alloc(0);
    this.queue = [];
    this.proc.stdout.on('data', (d) => { this.buf = Buffer.concat([this.buf, d]); this.drain(); });
  }
  drain() {
    while (this.queue.length) {
      const nl = this.buf.indexOf(10);
      if (nl < 0) return;
      const header = this.buf.slice(0, nl).toString();
      const size = Number(header.split(' ')[2]);
      if (this.buf.length < nl + 1 + size + 1) return;
      const body = this.buf.slice(nl + 1, nl + 1 + size).toString('utf8');
      this.buf = this.buf.slice(nl + 1 + size + 1);
      this.queue.shift()(body);
    }
  }
  read(sha) {
    return new Promise((resolve) => { this.queue.push(resolve); this.proc.stdin.write(sha + '\n'); });
  }
  close() { this.proc.stdin.end(); }
}

// Most recent date on which the file's reader-facing text really changed, or null.
async function lastRealEdit(file, events, reader, workingTreeText) {
  // collapse deletes and restores of identical content
  const versions = [];
  for (const e of events) {
    if (!e.blob) continue;
    if (versions.length && versions.at(-1).blob === e.blob) continue;
    versions.push(e);
  }
  const texts = new Map();
  const textOf = async (v) => {
    if (v.text !== undefined) return v.text;
    if (!texts.has(v.blob)) texts.set(v.blob, await reader.read(v.blob));
    return texts.get(v.blob);
  };
  if (workingTreeText !== null) versions.push({ date: todayIST(), blob: 'WORKTREE', text: workingTreeText });
  let firstDate = versions[0]?.date ?? null;
  for (let i = versions.length - 1; i > 0; i--) {
    const n = changedWords(await textOf(versions[i - 1]), await textOf(versions[i]));
    if (n >= MIN_CHANGED_WORDS) return { date: versions[i].date, words: n, firstDate };
  }
  return { date: null, words: 0, firstDate };
}

// ---------- main ----------

async function main() {
  try { git(['rev-parse', '--is-inside-work-tree']); } catch {
    console.log('check-blog-updated-dates: no git history here, skipping.');
    return;
  }
  const { src, posts } = readRegistry();
  if (git(['rev-parse', '--is-shallow-repository']).trim() === 'true') {
    // CI checks out one commit, so only the publish-date agreement can be checked there.
    const mismatches = publishDateMismatches(posts);
    if (mismatches.length) failMismatches(mismatches);
    console.log('check-blog-updated-dates: shallow clone, publish dates agree; edit history not available, update dates not checked.');
    return;
  }
  const history = readHistory();
  const reader = new BlobReader();
  const headBlobs = new Map(
    git(['ls-tree', '-r', 'HEAD', '--', BLOG_DIR]).split('\n').filter(Boolean).map((l) => {
      const [meta, file] = l.split('\t');
      return [file, meta.split(' ')[2]];
    })
  );

  const stale = [];
  const edited = [];
  const dateMismatches = publishDateMismatches(posts);
  for (const post of posts) {
    const abs = path.join(ROOT, post.file);
    if (!fs.existsSync(abs)) continue;
    const text = fs.readFileSync(abs, 'utf8');
    const headBlob = headBlobs.get(post.file);
    let wt = null;
    if (!headBlob) wt = text;
    else {
      const headText = await reader.read(headBlob);
      if (headText !== text) wt = text;
    }
    const res = await lastRealEdit(post.file, history.get(post.file) || [], reader, wt);
    if (!res.date) continue;
    const recorded = post.updatedAtISO && post.updatedAtISO > post.publishedAtISO ? post.updatedAtISO : post.publishedAtISO;
    // an edit in the first week after publishing is part of publishing, not an update
    if (res.date <= addDays(post.publishedAtISO, GRACE_DAYS)) continue;
    edited.push({ ...post, lastEdit: res.date, words: res.words });
    if (res.date > recorded) stale.push({ ...post, lastEdit: res.date, words: res.words, recorded });
  }
  reader.close();

  if (REPORT) {
    for (const e of edited.sort((a, b) => b.lastEdit.localeCompare(a.lastEdit))) {
      console.log(`${e.lastEdit}\tpublished ${e.publishedAtISO}\tupdated ${e.updatedAtISO ?? '-'}\t${e.words} words\t${e.categorySlug}/${e.slug}`);
    }
    console.log(`\n${edited.length} articles have a real edit after their publish date; ${stale.length} have no matching updated date.`);
  }

  if (dateMismatches.length) failMismatches(dateMismatches);

  if (!stale.length) {
    console.log(`check-blog-updated-dates: ok (${posts.length} articles, ${edited.length} updated after publishing).`);
    return;
  }

  if (FIX) {
    let out = src;
    for (const s of stale) {
      const re = new RegExp(
        `(categorySlug:\\s*'${s.categorySlug}',\\s*slug:\\s*'${s.slug}',[\\s\\S]*?publishedAtISO:\\s*'\\d{4}-\\d{2}-\\d{2}',)(\\s*updatedAtISO:\\s*'\\d{4}-\\d{2}-\\d{2}',)?`
      );
      out = out.replace(re, (_all, head, _old) => `${head}\n    updatedAtISO: '${s.lastEdit}',`);
    }
    fs.writeFileSync(BLOG_CONFIG, out);
    console.log(`check-blog-updated-dates: wrote updatedAtISO for ${stale.length} articles in src/config/blog.ts.`);
    return;
  }

  console.error(`check-blog-updated-dates: ${stale.length} articles were edited after their recorded date:`);
  for (const s of stale.slice(0, 40)) {
    console.error(`  ${s.categorySlug}/${s.slug}: edited ${s.lastEdit} (${s.words} words), recorded ${s.recorded}`);
  }
  if (stale.length > 40) console.error(`  ...and ${stale.length - 40} more`);
  console.error('Run: node scripts/check-blog-updated-dates.mjs --fix');
  process.exit(1);
}

main().catch((e) => { console.error(e); process.exit(1); });
