import { parse } from 'parse5';

// These articles previously used wide cover artwork. The original files remain
// available in the repository while the portrait covers lead the articles.
const covers = new Map([
  ['/blog/ai-future/machine-learning-vs-data-science-career-path-india/', ['ml-data-science', 'A notebook of plotted data sits beside a small model made from interlocking blocks']],
  ['/blog/career-guidance/what-career-should-i-choose/', ['career-choice', 'A learner tests a small wooden prototype while an adviser watches']],
  ['/blog/career-options/actuarial-science-careers/', ['actuarial', 'A house key and closed umbrella lie beside risk ledgers and a curved plot']],
  ['/blog/skill-roadmaps/full-stack-developer-roadmap-india/', ['full-stack', 'A laptop sits beneath translucent layers showing an interface, a server and a database']],
  ['/blog/stream-selection/career-chart-after-10th/', ['after-class-10', 'A student draws a geometric construction beside a pressed leaf in an exercise book']],
  ['/blog/study-abroad/canada-vs-germany-for-masters-india/', ['canada-germany', 'Two travel notebooks and a globe sit on a desk by a window']]
]);

export function applyArticlePortrait(html, route) {
  const entry = covers.get(route);
  if (!entry) return null;
  const doc = parse(html, { sourceCodeLocationInfo: true });
  let hero;
  const visit = (node) => {
    const classes = (node.attrs || []).find((a) => a.name === 'class')?.value.split(/\s+/) || [];
    if (!hero && node.tagName === 'figure' && classes.some((c) =>
      ['article-cover', 'article-cover-visual', 'article-visual--hero'].includes(c))) hero = node;
    for (const child of node.childNodes || []) visit(child);
  };
  visit(doc);
  if (!hero?.sourceCodeLocation) throw new Error('Missing article cover for ' + route);
  const [key, alt] = entry;
  const base = '/images/blog/individual-portraits/' + key;
  const figure = '<figure class="article-visual article-visual--hero article-portrait-cover" data-portrait-cover="' + key + '">' +
    '<img src="' + base + '.webp" alt="' + alt + '" width="720" height="1080" loading="eager" fetchpriority="high" decoding="async"></figure>';
  const { startOffset, endOffset } = hero.sourceCodeLocation;
  return { html: html.slice(0, startOffset) + figure + html.slice(endOffset), social: base + '-social.jpg' };
}
