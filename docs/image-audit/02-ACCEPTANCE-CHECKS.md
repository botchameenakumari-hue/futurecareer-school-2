# Acceptance checks

Run after every batch:

```
pnpm build
node scripts/audit-images.mjs --scope=blog       # blog pages
node scripts/audit-images.mjs --scope=services   # service/assessment pages
git diff --check
```

`node scripts/audit-images.mjs --strict` exits 1 when any rule below fails.

| Rule | Current result (2026-10-07) | Goal |
|---|---|---|
| Component code printed on a page | 0 (fixed) | 0 |
| Generic category image used | 2,415 tags (all blog + service pages) | 0 |
| Auto-generated page-card image used | 1,035 tags | 0 |
| Page-context image used (blog) | see report | 0 |
| Generic blog image on a service page | 0 (fixed 2026-10-08) | 0 |
| og:image is the generic SVG or missing (blog) | 342 pages | 0 |
| Image file missing | 0 (fixed 2026-10-08) | 0 |
| Alt missing or too short | see script output | 0 |
| Title attribute missing | 205+ | 0 |
| width/height missing or ratio differs from file | 400 | 0 |
| Image over 250 KB | 297 tags | 0 |
| Non-meaningful filename `visual-N` | 15 tags | 0 |
| Explanatory image without caption | see script output | 0 |
| Blog page with fewer than hero + 5 images | all but about 55 | 0 |
| All blog images clustered after the article | 0 (fixed 2026-10-08) | 0 |

Manual checks (the script cannot do these): open one page from each category at 390 px and 1280 px; confirm no horizontal overflow, text inside images readable without zoom, captions wrap, one eager hero only; read every statistic on an infographic against the article text and its cited source.

## Current visual-count rule


## Editorial quality checks added after the later visual review

Automated pass results do not establish that a visual is useful or well designed. Review the rendered image itself and its location in the article.

- A cover must be distinctive, feed-worthy editorial artwork that fits the article. Avoid generic staged portraits and fake documentary photography. Use visible text only when it strengthens the composition.
- Every supporting visual must explain a specific idea in the nearby section. It should show the relationship, evidence, choice, sequence, trade-off, or action the reader needs; a heading repeated in decorative cards is not enough.
- Use enough accurate, readable words and page-specific detail to teach the idea. Do not create empty diagrams, shallow label collections, filler sentences, generic buttons, clipped phrases, or repeated copy.
- Choose a format for the information: for example, a source-scoped chart for figures, a real comparison table for alternatives, a process chain for ordered steps, or a decision framework for choices. Vary composition when the underlying ideas differ; a shared palette may provide continuity, but do not stamp the same card template across unrelated pages.
- Keep claims and numbers traceable to the article and cited source. Label each sample and its limits. Do not imply that unrelated measures prove one another.
- Keep visible headings and captions useful to readers. Alt text describes the image's meaningful content; title attributes are concise and specific, not keyword strings or generic scene narration.
- Preserve an existing image when it is more relevant, readable, and well composed than its proposed replacement. Compare both before replacing it.
- Confirm the text is readable at the actual rendered width on a 390 px viewport, all useful content is visible without a disclosure, and the image keeps its correct aspect ratio at 390 px and 1280 px. Confirm captions and nearby copy do not repeat the image verbatim.
- A supporting visual must teach enough to stand on its own: include the relevant choices, steps, evidence, trade-offs, or examples from its section, plus the relationship between them. A title and a handful of generic labels do not count as an explanation.
- Keep cover art visually distinct from explanatory graphics. Covers should work as an editorial feed image and can use a designed human scene when it fits; do not force a diagram onto the cover or use fake-documentary portraits. Text on a cover is optional and must improve the image if present.
- Do not show a caption, title, or alt that narrates an obvious scene without giving the reader useful context. Do not add SEO-flavoured filler. Metadata should identify the real subject or communicate the concept for assistive technology.
- Page-specific visuals should not be reused across unrelated topics just to meet a count. Prefer fewer visuals when the page is too short, and preserve any existing visual that already explains the material better.
- No comparison row, key figure, checklist point, money amount, or step may be hidden behind “More rows,” “More points,” a collapsed disclosure, or another interaction. Render the complete useful content in the image or in the surrounding responsive layout.
- Before replacing visuals, inspect the old and proposed versions side by side. Reject a replacement if it is less informative, less legible, less relevant, or more generic, even when it passes automated checks.
