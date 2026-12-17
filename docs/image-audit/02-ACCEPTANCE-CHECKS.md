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
| Redundant or missing-value title attribute | title is optional; omit when it adds no distinct reader value | 0 redundant titles |
| width/height missing or ratio differs from file | 400 | 0 |
| Image over 250 KB | 297 tags | 0 |
| Non-meaningful filename `visual-N` | 15 tags | 0 |
| Explanatory image without caption | see script output | 0 |
| Visual count | Legacy cover + 5 minimum (superseded) | No fixed count; judge each visual by reader value |
| All blog images clustered after the article | 0 (fixed 2026-10-08) | 0 |

Manual checks (the script cannot do these): open one page from each category at 390 px and 1280 px; confirm no horizontal overflow, text inside images readable without zoom, captions wrap, one eager hero only; read every statistic on an infographic against the article text and its cited source.

## Current visual-count rule

Image count is not a quality target. Do not inject generic fallback packs, require a minimum, or cap a page solely by figure count. Preserve authored and page-specific visuals, and audit each one for usefulness. If a page has no visual that helps its readers, keep its body text-first; handle social-preview metadata separately.


## Editorial quality checks added after the later visual review

Automated pass results do not establish that a visual is useful or well designed. Review the rendered image itself and its location in the article.

- A cover must be distinctive, feed-worthy editorial artwork that fits the article. Avoid generic staged portraits and fake documentary photography. Use visible text only when it strengthens the composition.
- Every supporting visual must explain a specific idea in the nearby section. It should show the relationship, evidence, choice, sequence, trade-off, or action the reader needs; a heading repeated in decorative cards is not enough.
- Use enough accurate, readable words and page-specific detail to teach the idea. Do not create empty diagrams, shallow label collections, filler sentences, generic buttons, clipped phrases, or repeated copy.
- Choose a format for the information: for example, a source-scoped chart for figures, a real comparison table for alternatives, a process chain for ordered steps, or a decision framework for choices. Vary composition when the underlying ideas differ; a shared palette may provide continuity, but do not stamp the same card template across unrelated pages.
- Keep claims and numbers traceable to the article and cited source. Label each sample and its limits. Do not imply that unrelated measures prove one another.
- Keep visible headings and captions useful to readers. Alt text describes the image's meaningful content; title attributes are concise and specific, not keyword strings or generic scene narration.
- Preserve an existing image when it is more relevant, readable, and well composed than its proposed replacement. Compare both before replacing it.
- Confirm text is at least 14px and all useful content is visible without a disclosure at 360, 390, 768 and 1366 px; check the image aspect ratio at each width. Confirm captions and nearby copy do not repeat the image verbatim.
- A supporting visual must teach enough to stand on its own: include the relevant choices, steps, evidence, trade-offs, or examples from its section, plus the relationship between them. A title and a handful of generic labels do not count as an explanation.
- Keep cover art visually distinct from explanatory graphics. Covers should work as an editorial feed image and can use a designed human scene when it fits; do not force a diagram onto the cover or use fake-documentary portraits. Text on a cover is optional and must improve the image if present.
- Do not show a caption, title, or alt that narrates an obvious scene without giving the reader useful context. Do not add SEO-flavoured filler. Metadata should identify the real subject or communicate the concept for assistive technology.
- Page-specific visuals should not be reused across unrelated topics just to meet a count. Prefer fewer visuals when the page is too short, and preserve any existing visual that already explains the material better.
- No comparison row, key figure, checklist point, money amount, or step may be hidden behind “More rows,” “More points,” a collapsed disclosure, or another interaction. Render the complete useful content in the image or in the surrounding responsive layout.
- Before replacing visuals, inspect the old and proposed versions side by side. Reject a replacement if it is less informative, less legible, less relevant, or more generic, even when it passes automated checks.
### Specific anti-template rules from the latest review

- Do not default to a cream backdrop with decorative circles, identical rounded cards, colored dots, uppercase labels, and a repeated title / cards / takeaway composition. Use those elements only when they clarify the data; choose the composition from the actual subject and vary it when the ideas differ.
- Reject fake documentary scenes with synthetic-looking hands or props, unreadable pseudo-text, and staged AI posing. For covers, use purposeful editorial illustration, print or cut-paper collage, an object-led scene, or a real supplied photograph. If a new cover is not convincingly specific and feed-worthy, retain the better existing art and report the gap.
- A support visual must add more than a shortened copy of the article’s takeaway. Include the concrete role, evidence, example, mechanism, trade-off, or sequence and show how the parts connect. If it only repeats headings or categories, omit or redesign it.
- Use current, article-backed evidence for any “India signal.” Put the source period and method beside a figure when they affect interpretation. Recheck the article text and linked source before drawing a number into an image.
- Keep every reader-facing line complete and useful. No ellipses, truncated headings, placeholder text, generic scene narration, or SEO filler inside the image.
## Current go/no-go standard

Apply these checks to every existing and new page in the goal, including pages outside the audit batches:

- Do not replace an existing visual unless the proposed version is clearly more relevant, informative, legible, and well composed when viewed side by side. If the improvement is uncertain, keep the existing visual.
- A support image must make the nearby section faster to understand by showing real, page-specific content: a sourced figure, a worked example, a complete comparison, a causal relationship, a decision path, or a usable sequence. Generic labels inside decorative boxes do not qualify.
- Give each support visual enough detail to teach its idea without relying on the article paragraph to explain the diagram. Include all meaningful rows, steps, evidence, caveats, and connections; never hide useful content behind expansion controls.
- Give covers their own editorial art direction. Make them recognizable, specific to the article, and interesting in a feed. Text is optional; if included, it must add a clear hook or context. Avoid stock-like staged people and template-like AI illustration.
- Keep blog cover artwork at the established 2:3 portrait ratio for the page and provide a separate 1200 × 630 social-preview crop. Protect the important subject in both compositions; do not stretch one crop to fit the other.
- Reader-facing titles, captions, and alt text must serve a real purpose. Do not narrate obvious scenes, repeat the headline, or add keyword filler. Keep descriptive image metadata concise and accurate.
- Before integration, inspect the old and proposed images together, inspect every new image at its actual rendered widths at 360, 390, 768 and 1366 px, verify every visible claim against the page and primary source, and reject any image with clipped, cramped, decorative-only, or unsupported content.
- If no replacement passes these checks, retain the better existing image and report the gap instead of shipping a weaker design.
- Do not carry one palette, grid, icon set, or composition across unrelated articles. Choose the visual language from the subject and the evidence; a batch of individually legible panels can still fail when they look like one repeated generator template.
- Use human imagery only when a person's presence adds meaning. Avoid fake-photo scenes and stock-like posing; prefer object, environment, data, or process visuals when those explain the article more directly.
- Explanatory visuals need a clear point, not just text. Show the relationships, sequence, comparison, worked example, or evidence that lets a reader understand why the labels matter.
- Inspect every full visual at the actual rendered desktop and phone sizes. Check all headings, labels, values, annotations, and line breaks for overlap, orphaned marks, weak hierarchy, and missing counterpart data before wiring it into the page.
- **Meaning test before design polish:** state in one sentence what a reader will understand faster after seeing this visual. Then point to the exact page facts and show how they connect. If the design is mainly a row of colored boxes, title plus labels, or a text summary the article already provides, it is not an explanatory visual; redesign it as a real comparison, decision path, annotated example, evidence diagram, timeline, or another format that fits the facts. Do not add illustration or decoration to disguise missing substance.
- **Common-sense before/after review:** inspect the existing visual and proposed replacement together at their actual page sizes. Compare usefulness, specificity, completeness, legibility, and composition. Keep the existing visual when it teaches more or the improvement is uncertain. A technically valid image, polished typography, SEO metadata, or passing automated audit does not make a weak replacement acceptable.
- **Page-wide variety and restraint:** do not give every page the same count or template by default. Each image must add a different useful idea from its nearby section; remove or redesign any image that repeats another visual or the adjacent prose without adding a concrete example, evidence, relationship, or reader action. A page with fewer strong visuals is better than a page padded with shallow ones.
- **Reader-first wording:** every visible phrase must clarify the concept, qualify evidence, identify a real choice, or help the reader act. Remove labels and copy that only describe the image, repeat the article heading, fill a card, or exist for search engines. Keep SEO context in metadata when it is not useful on the image itself.


## Latest user direction — apply to every page and all prior image work

This scope supersedes route exclusions recorded in earlier audit notes: review and improve every existing blog and service page in the active goal unless the owner’s latest instruction explicitly excludes a route. Historical exclusions do not remain active by default.

This section is the controlling editorial direction for all pages, including work already shipped earlier in this goal.

- Re-audit every image change made during this goal against the version that existed before that change. Do not assume that a previously shipped replacement is an improvement. For each page, compare the actual old and current visuals and decide: keep, restore the stronger original, or redesign. Restore only when the original is demonstrably more useful or the current image introduced a flaw; do not bulk-revert without page-level evidence.
- Do not treat a successful build, SEO metadata, image count, or visual polish as evidence that an image is good. The deciding standard is whether it helps a real reader understand or choose something better.
- Supporting visuals should be substantive and explanatory. Use accurate, page-specific wording and enough detail to explain the actual choices, sequence, evidence, trade-offs, examples, figures, or mechanism. Show how the parts relate. Zero-text abstract shapes, decorative icon collections, lists of labels, repeated prose, vague cards, and filler are not explanations. If the page has no useful visual material, omit the extra visual rather than invent content.
- Before drawing, write down the one concrete reader takeaway and the exact article facts that support it. Choose a format suited to those facts. Check that the visual communicates the relationship clearly without requiring the reader to infer what the boxes mean. Preserve caveats and distinguish figures that measure different things.
- Cover art has a separate job: create a specific, visually arresting, editorial image suitable for a search/feed preview. It may contain a short useful hook, but text is not mandatory. Do not turn covers into diagrams or put repetitive title tags above a second copy of the headline. Avoid generic staged AI-looking photography and formulaic illustration. Use people only when their presence adds real subject meaning.
- Separate reader-facing copy from accessibility/SEO metadata. Do not expose obvious scene narration as a caption or title. The visible caption must add context or a useful takeaway. Alt text should accurately describe meaningful visual content for screen-reader users; the title attribute should be concise and specific, not a keyword string. Neither should repeat the headline for crawler benefit.
- Inspect before and after at the actual rendered sizes. Check every word, number, relationship, and claim; no rows or facts may be hidden behind “More” controls, clipped, truncated, or omitted. Verify numbers against the article and its cited source. Check the design at 360, 390, 768, and 1366px, including phone legibility and page placement.
- Do not continue a weak visual merely to satisfy an image-count target or avoid admitting earlier work was weak. Ship a replacement only when the side-by-side evidence shows a clear improvement. Otherwise retain the better image and record the specific remaining issue in the user-facing update; do not create a new markdown report.
- Work page by page with a brief internal decision record: current visual and purpose; relevant article section and evidence; proposed visual's distinct teaching point; before/after result; responsive/source check. Never claim a page was individually inspected unless it was.

### Visual depth and reader value

- Do not confuse a lot of words with a deep explanation. The visual must make a real relationship understandable: what changes, why it changes, what follows, and where the limits are. A stack of labels or facts without a visible connection is still shallow.
- Use exact page material. Preserve the article's examples, numbers, qualifications, and disagreements. If an example is newly invented to make a mechanism concrete, label it clearly as an illustration and never present it as research or evidence.
- Give the visual one clear reader question to answer. For example: “What work does the tool assist with, what judgment stays with the person, and how do those parts meet in a real role?” Include enough specific detail to answer that question, but do not force paragraphs of text into a bitmap when a clear chart, table, or nearby accessible HTML is better.
- Use visible text when it teaches: name the actors, actions, comparisons, sequence, and result. Purely pictorial visuals are acceptable only when the image itself carries the explanation and the neighboring copy does not already do the job. Avoid decorative art presented as an infographic.
- Make each visual's composition specific to its content. Do not reuse the same generated panel, row of rounded cards, background ornaments, label hierarchy, or headline treatment across unrelated pages. A matching brand palette is not a reason to repeat a layout.
- Make a cover work at feed size: one unmistakable subject, a strong focal point, and a composition with energy and specificity. Avoid headline duplication, a title tag that restates the headline, generic student-at-laptop scenes, and decorative props that do not belong to the story.
- Write titles, captions, and alt text for the reader who encounters them. Keep visible copy useful and inviting; keep alt text concise and factual; omit a title attribute when it adds no distinct reader value. Never expose keyword strings or obvious scene narration as if they were editorial copy.
- Compare the original and proposed images at the size readers see. Do not ship a new asset when its content is less meaningful, more generic, or harder to understand, even if the old image also needs work. Retain the stronger original until a clearly better replacement is ready.

## Owner direction: review earlier work with the same standard

This applies retroactively to every page and asset already changed in this goal, including pages not named in the latest audit round. The audit files identify issues to check; they do not authorize adding visuals mechanically or treating an automated flag as proof that a design is bad.

- Inspect the current page and its existing visuals in context, then compare any proposed replacement with the original at the sizes readers see. Keep whichever version is more useful, specific, legible, and well composed. Do not roll back everything by default; revert an earlier change only when the comparison shows the original was better or the change introduced a real problem.
- Keep cover art editorial and feed-worthy, with a clear subject and a reason to click. A short hook is welcome when it adds context; never add a title strip that merely repeats the article headline. Avoid stock-like staged people and generic symbolism. Use people only when they help explain the topic.
- Make supporting visuals deep enough to teach the actual idea. Use specific text, examples, evidence, steps, trade-offs, figures, or decisions and show how they connect. An abstract picture with no explanatory text is insufficient when the idea needs labels or explanation; a visual-only treatment is acceptable only when its meaning is unmistakable without invented interpretation.
- Apply these rules to all already-updated and untouched pages, not only the pages listed in V12 or a later audit. Work page by page and report what was actually inspected; do not infer full-site coverage from automated checks or commit history.
- Prefer useful reader-facing headings and captions. Keep alt text factual and concise for screen readers; use a title attribute only when it adds distinct value. Do not expose generic scene descriptions or keyword-heavy SEO filler as editorial copy.
- Do not create temporary Markdown progress files. Report review findings and completed batches in the conversation unless the project explicitly requires a durable document.

## Owner direction — use judgment and protect good work

Apply this rule throughout the goal, including every page already changed:

- Use the brief and audit as evidence and constraints, not as a script to follow mechanically. Apply design judgment to the page's actual content, reader, and existing layout. Do not invent requirements, claims, or visual formats that the page does not support.
- Before editing a page, inspect its current source and every current image. Compare the current and proposed result side by side in page context. Preserve parts that already work; do not replace or rewrite them just because the audit mentions them.
- Do not roll back all earlier work by default. Review changes from the beginning of the goal page by page. Restore an earlier version only when evidence shows it was better, or when the newer change introduced a specific defect. Make the smallest correction that fixes the demonstrated problem.
- Stop and reconsider a proposed visual if it feels generic, decorative, vague, repetitive, or less useful than the current one. A page with fewer strong visuals is preferable to a page padded with weak ones. If the evidence does not support a good replacement, retain the current version and report the gap honestly.
- Do not claim an audit, visual comparison, responsive check, build, or page coverage unless it was actually performed. Separate verified findings from open questions and technical limitations.
